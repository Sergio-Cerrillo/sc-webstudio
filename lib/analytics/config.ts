import "server-only";
import { findLanding, landingPaths } from "@/lib/landings";
import { projects } from "@/lib/projects";
import { services, site } from "@/lib/studio";
import { landingIntents } from "@/lib/landing-context";
import { sectors } from "@/lib/commercial";
import type { AnalyticsConfig, AnalyticsPage } from "./model";

function policyPath(value?: string) {
  return value && /^\/[a-z0-9][a-z0-9/-]*$/i.test(value) ? value : undefined;
}

export function analyticsConfig(): AnalyticsConfig | null {
  const measurement = process.env.SC_GA_MEASUREMENT_ID;
  const container = process.env.SC_GTM_CONTAINER_ID || "GTM-PPFZRW9M";
  const version = process.env.SC_CONSENT_VERSION;
  const privacy = policyPath(process.env.SC_ANALYTICS_PRIVACY_URL);
  const cookies = policyPath(process.env.SC_COOKIE_POLICY_URL);
  if (process.env.SC_ANALYTICS_ENABLED !== "true" || !measurement || !/^G-[A-Z0-9]+$/.test(measurement) ||
      !/^GTM-[A-Z0-9]+$/.test(container) || !version?.trim() || !privacy || !cookies) return null;
  return { container, measurement, version, privacy, cookies, origin: site.url };
}

export function analyticsPages(): AnalyticsPage[] {
  return [
    { path: "/", type: "home" },
    ...landingPaths.map((path): AnalyticsPage => {
      const intent = landingIntents[path];
      return {
        path, type: path.startsWith("/soluciones/") ? "industry" : "service",
        service: findLanding(path)?.navTitle,
        industry: "sector" in intent ? sectors[intent.sector] : undefined,
      };
    }),
    ...services.map(({ slug, title }): AnalyticsPage => ({ path: `/${slug}`, type: "service", service: title })),
    ...projects.map(({ slug, title, industry }): AnalyticsPage => ({ path: `/proyectos/${slug}`, type: "project", project: title, industry })),
  ];
}
