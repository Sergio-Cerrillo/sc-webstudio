"use client";

import { ctaOrigins, landingIntents, type LandingPath } from "@/lib/landing-context";
import { sectors } from "@/lib/commercial";
import { consentKeys, deniedConsent, type AnalyticsConfig, type AnalyticsEvent, type AnalyticsPage, type Consent } from "./model";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

let scopedPage: AnalyticsPage | undefined;
let configuration: AnalyticsConfig | undefined;
let landing: string | undefined;
let choices = deniedConsent;
let started = false;
let defaultSet = false;
let pageEvents = new Set<string>();
let contactEvents = new Map<string, number>();
const confirmations = new Set<string>();

function browser() { return window as AnalyticsWindow; }
function dataLayer() { return browser().dataLayer ??= []; }

const googleCommand: (...args: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params -- GTM consumes the documented gtag arguments object.
  dataLayer().push(arguments);
};

function googleConsent(consent: Consent) {
  return Object.fromEntries(consentKeys.map((key) => [key, consent[key] ? "granted" : "denied"]));
}

function forgetGoogleCookies() {
  const domain = window.location.hostname;
  const domains = [undefined, domain, domain.replace(/^www\./, "")];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!/^(_ga(?:_|$)|_gid$|_gat(?:_|$)|_gac_|_gcl_)/.test(name)) continue;
    for (const host of new Set(domains)) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${host ? `; Domain=${host}` : ""}`;
    }
  }
}

export function scopeAnalytics(config: AnalyticsConfig, page: AnalyticsPage | undefined, consent: Consent) {
  configuration = config;
  if (scopedPage?.path !== page?.path) {
    pageEvents = new Set();
    contactEvents = new Map();
  }
  scopedPage = page;
  if (!page && !defaultSet) return;
  if (!defaultSet) {
    browser().gtag = googleCommand;
    googleCommand("consent", "default", googleConsent(deniedConsent));
    googleCommand("set", "ads_data_redaction", true);
    googleCommand("set", "url_passthrough", false);
    defaultSet = true;
    if (!consent.analytics_storage && !consent.ad_storage) forgetGoogleCookies();
  }
  const next = page ? consent : deniedConsent;
  const reduced = consentKeys.some((key) => choices[key] && !next[key]);
  const changed = consentKeys.some((key) => choices[key] !== next[key]);
  choices = next;
  Object.assign(browser(), { [`ga-disable-${config.measurement}`]: !next.analytics_storage });
  if (changed) googleCommand("consent", "update", googleConsent(next));
  if (reduced) {
    forgetGoogleCookies();
    // Tags already executed cannot be unloaded safely. The new document starts denied.
    if (started) {
      window.location.reload();
      return;
    }
  }
  if (!page || !next.analytics_storage) return;
  landing ??= page.path;
  googleCommand("set", {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: config.origin + page.path,
    page_referrer: "",
  });
  if (!started) {
    started = true;
    dataLayer().push({ "gtm.start": Date.now(), event: "gtm.js", page_location: config.origin + page.path, page_referrer: "" });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = `https://www.googletagmanager.com/gtm.js?id=${config.container}`;
    document.head.append(script);
  }
  trackAnalytics({ name: "page_view" });
  if (page.service) trackAnalytics({ name: "view_service" });
  if (page.project) trackAnalytics({ name: "view_project" });
}

export function trackAnalytics(event: AnalyticsEvent) {
  if (typeof window === "undefined" || !started || !choices.analytics_storage || !scopedPage ||
      window.location.pathname !== scopedPage.path || !configuration) return;

  if (event.name === "generate_lead" || event.name === "book_meeting") {
    const key = event.name === "generate_lead" ? event.submission : event.confirmation;
    if (confirmations.has(`${event.name}:${key}`)) return;
    confirmations.add(`${event.name}:${key}`);
  } else if (event.name === "page_view" || event.name === "view_service" ||
             event.name === "view_project" || event.name === "form_start") {
    const key = `${event.name}:${event.name === "view_project" ? event.project?.title ?? scopedPage.project : ""}`;
    if (pageEvents.has(key)) return;
    pageEvents.add(key);
  } else if ("location" in event) {
    const key = `${event.name}:${event.location}`;
    const now = performance.now();
    const previous = contactEvents.get(key);
    if (previous !== undefined && now - previous < 800) return;
    contactEvents.set(key, now);
  }

  const contactMethod = event.name === "phone_click" ? "telefono"
    : event.name === "email_click" ? "correo" : event.name === "whatsapp_click" ? "whatsapp" : null;
  const project = event.name === "view_project" ? event.project : undefined;
  const context = "context" in event ? event.context : undefined;
  const source = context?.landing && Object.hasOwn(landingIntents, context.landing) ? context.landing as LandingPath : undefined;
  const intent = source ? landingIntents[source] : undefined;
  const contextualCta = intent && ctaOrigins.find((origin) => origin === context?.cta);
  const contextualIndustry = intent && "sector" in intent ? sectors[intent.sector] : undefined;

  // Explicit payload. Never pass query strings, link URLs, form values, consent records or IDs.
  const entryPage = landing === "/" && source ? source : landing ?? scopedPage.path;
  dataLayer().push({
    event: event.name,
    page_type: scopedPage.type,
    page_location: configuration.origin + scopedPage.path,
    page_referrer: "",
    service_name: intent?.service ?? scopedPage.service ?? null,
    project_name: project?.title ?? scopedPage.project ?? null,
    industry: contextualIndustry ?? project?.industry ?? scopedPage.industry ?? null,
    cta_location: contextualCta ?? ("location" in event ? event.location ?? null : null),
    contact_method: contactMethod,
    landing_page: entryPage,
    form_type: event.name === "form_start" ? event.form : event.name === "generate_lead" ? "diagnostico" : null,
  });
}
