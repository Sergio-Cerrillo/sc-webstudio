export const consentKeys = ["analytics_storage", "ad_storage", "ad_user_data", "ad_personalization"] as const;
export type Consent = Record<typeof consentKeys[number], boolean>;
export const deniedConsent: Consent = {
  analytics_storage: false, ad_storage: false, ad_user_data: false, ad_personalization: false,
};
export const grantedConsent: Consent = {
  analytics_storage: true, ad_storage: true, ad_user_data: true, ad_personalization: true,
};
export const consentStorage = "sc_cookie_preferences";
export const consentDuration = 180 * 24 * 60 * 60 * 1000;

export function readConsent(raw: string | null, version: string, now = Date.now()): Consent | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (value?.version !== version || !Number.isFinite(value.savedAt) || value.savedAt > now ||
        now - value.savedAt >= consentDuration ||
        !consentKeys.every((key) => typeof value.choices?.[key] === "boolean")) return null;
    return Object.fromEntries(consentKeys.map((key) => [key, value.choices[key]])) as Consent;
  } catch {
    return null;
  }
}

export type AnalyticsPage = {
  path: string;
  type: "home" | "service" | "industry" | "project";
  service?: string;
  project?: string;
  industry?: string;
};

export type AnalyticsConfig = {
  container: string;
  measurement: string;
  version: string;
  privacy: string;
  cookies: string;
  origin: string;
};

type FormContext = { landing?: string; cta?: string };

export type AnalyticsEvent =
  | { name: "page_view" | "view_service" }
  | { name: "view_project"; project?: { title: string; industry: string }; location?: "portfolio" }
  | { name: "whatsapp_click" | "phone_click" | "email_click"; location: "footer" | "diagnostico" | "landing" | "borrador" }
  | { name: "form_start"; form: "diagnostico" | "diagnostico_borrador"; context?: FormContext }
  | { name: "generate_lead"; submission: string; context?: FormContext }
  | { name: "book_meeting"; confirmation: string };
