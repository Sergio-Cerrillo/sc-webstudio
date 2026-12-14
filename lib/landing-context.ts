import type { DiagnosisContext, Offering } from "./commercial";

type LandingIntent = DiagnosisContext & { offering: Offering; service: string };

export const landingIntents = {
  "/diseno-web-mallorca": { service: "Diseño web", offering: "digital-presence", objective: "presencia" },
  "/software-a-medida-mallorca": { service: "Software a medida", offering: "digital-business", objective: "procesos" },
  "/desarrollo-apps-mallorca": { service: "Desarrollo de aplicaciones", offering: "digital-business", objective: "personalizado" },
  "/marketing-digital-mallorca": { service: "Marketing digital", offering: "digital-presence", objective: "captacion" },
  "/soluciones/restaurantes": { service: "Soluciones para restaurantes", offering: "digital-growth", objective: "ventas", sector: "hosteleria" },
  "/soluciones/bienestar": { service: "Soluciones para bienestar", offering: "digital-growth", objective: "ventas", sector: "bienestar" },
  "/soluciones/deporte": { service: "Soluciones para deporte", offering: "digital-business", objective: "procesos", sector: "deporte" },
  "/tiendas-online-mallorca": { service: "Tiendas online", offering: "digital-growth", objective: "ventas" },
  "/digitalizacion-empresas-mallorca": { service: "Digitalización de empresas", offering: "digital-business", objective: "procesos" },
  "/seo-mallorca": { service: "SEO local", offering: "digital-presence", objective: "captacion" },
} as const satisfies Record<string, LandingIntent>;

export const enrichedServicePaths = [
  "/diseno-web-mallorca", "/software-a-medida-mallorca", "/desarrollo-apps-mallorca", "/marketing-digital-mallorca",
] as const satisfies readonly (keyof typeof landingIntents)[];

export const sectorPaths = {
  hosteleria: "/soluciones/restaurantes", bienestar: "/soluciones/bienestar", deporte: "/soluciones/deporte",
} as const;

export type LandingPath = keyof typeof landingIntents;
export const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export const contextKeys = ["landing", "service", "offering", "landing_sector", "cta"] as const;
export const attributionKeys = [...contextKeys, ...campaignKeys] as const;
export const ctaOrigins = ["cabecera", "cierre", "demostracion"] as const;
export type CtaOrigin = typeof ctaOrigins[number];
export type Attribution = Partial<Record<typeof attributionKeys[number], string>>;

export function landingDiagnosisHref(path: LandingPath, cta: CtaOrigin, search = "") {
  const intent: LandingIntent = landingIntents[path];
  const query = new URLSearchParams({ objetivo: intent.objective ?? "", landing: path, cta });
  if (intent.sector) query.set("sector", intent.sector);
  return withCampaign(`/?${query}#diagnostico`, search);
}

export function withCampaign(href: string, search: string) {
  const campaign = new URLSearchParams(search);
  const target = new URL(href, "https://studio.invalid");
  for (const key of campaignKeys) {
    const value = cleanCampaign(campaign.get(key));
    if (value) target.searchParams.set(key, value);
  }
  return target.pathname + target.search + target.hash;
}

function cleanCampaign(value: string | null | undefined) {
  return value?.replace(/[\x00-\x1f\x7f"\\]/g, "").trim().slice(0, 100);
}

export function normalizeAttribution(input: Attribution): Attribution {
  const result: Attribution = {};
  for (const key of campaignKeys) {
    const value = cleanCampaign(input[key]);
    if (value) result[key] = value;
  }
  if (input.landing && Object.hasOwn(landingIntents, input.landing)) {
    const landing: LandingIntent = landingIntents[input.landing as LandingPath];
    result.landing = input.landing;
    result.service = landing.service;
    result.offering = landing.offering;
    if (landing.sector) result.landing_sector = landing.sector;
    if (ctaOrigins.some((cta) => cta === input.cta)) result.cta = input.cta;
  }
  return result;
}

export function readAttribution(query: Pick<URLSearchParams, "get">) {
  return normalizeAttribution(Object.fromEntries(
    [...campaignKeys, "landing", "cta"].map((key) => [key, query.get(key) ?? undefined]),
  ));
}
