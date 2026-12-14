import "server-only";
import { sign } from "node:crypto";
import { unstable_cache } from "next/cache";

const tokenEndpoint = "https://oauth2.googleapis.com/token";
const scope = "https://www.googleapis.com/auth/analytics.readonly";
const metrics = ["activeUsers", "sessions", "screenPageViews"] as const;

type ReportRow = {
  dimensionValues?: { value: string }[];
  metricValues?: { value: string }[];
};

function count(value: string | undefined) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 0) throw new Error("Invalid GA4 metric");
  return number;
}

const readReport = unstable_cache(async (property: string) => {
  const email = process.env.BUSINESS_SUITE_GA4_CLIENT_EMAIL!.trim();
  const key = process.env.BUSINESS_SUITE_GA4_PRIVATE_KEY!.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const assertion = [
    encode({ alg: "RS256", typ: "JWT" }),
    encode({ iss: email, scope, aud: tokenEndpoint, iat: now, exp: now + 300 }),
  ].join(".");
  const signature = sign("RSA-SHA256", Buffer.from(assertion), key).toString("base64url");
  const signal = AbortSignal.timeout(6000);

  const auth = await fetch(tokenEndpoint, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${assertion}.${signature}`,
    }),
    cache: "no-store",
    redirect: "error",
    signal,
  });
  if (!auth.ok) throw new Error("GA4 authentication failed");
  const { access_token: token } = await auth.json();
  if (typeof token !== "string" || !token) throw new Error("Missing GA4 access token");

  const dateRanges = [{ startDate: "30daysAgo", endDate: "yesterday" }];
  const reports = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${property}:batchRunReports`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      requests: [
        { dateRanges, metrics: metrics.map((name) => ({ name })) },
        {
          dateRanges,
          dimensions: [{ name: "pagePath" }],
          metrics: [{ name: "screenPageViews" }],
          orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
          limit: "5",
        },
      ],
    }),
    cache: "no-store",
    redirect: "error",
    signal,
  });
  if (!reports.ok) throw new Error("GA4 report unavailable");
  const result = await reports.json() as { reports?: { rows?: ReportRow[] }[] };
  const [totals, ranking] = result.reports ?? [];
  if (!totals || !ranking) throw new Error("Missing GA4 reports");
  const row = totals.rows?.[0];

  return {
    totals: metrics.map((_, index) => row ? count(row.metricValues?.[index]?.value) : 0),
    pages: (ranking.rows ?? []).map((page) => ({
      path: page.dimensionValues?.[0]?.value || "(sin ruta)",
      views: count(page.metricValues?.[0]?.value),
    })),
  };
}, ["business-suite-ga4-traffic"], { revalidate: 900 });

export async function businessTraffic() {
  const property = process.env.BUSINESS_SUITE_GA4_PROPERTY_ID?.trim();
  if (!property || !/^\d+$/.test(property) || !process.env.BUSINESS_SUITE_GA4_CLIENT_EMAIL?.trim() ||
      !process.env.BUSINESS_SUITE_GA4_PRIVATE_KEY?.trim()) {
    return { status: "configuration" } as const;
  }

  try {
    return { status: "ready", report: await readReport(property) } as const;
  } catch {
    return { status: "unavailable" } as const;
  }
}
