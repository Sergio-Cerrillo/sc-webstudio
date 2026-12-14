"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { landingDiagnosisHref, withCampaign, type CtaOrigin, type LandingPath } from "@/lib/landing-context";

function useCampaign(source: LandingPath) {
  const [search, setSearch] = useState("");
  useEffect(() => setSearch(window.location.search), [source]);
  return search;
}

export function LandingCta({ path, origin, children }: { path: LandingPath; origin: CtaOrigin; children: ReactNode }) {
  const search = useCampaign(path);
  return (
    <Link className="studio-cta" href={landingDiagnosisHref(path, origin, search)} prefetch={false}>
      {children} <span aria-hidden="true">↗</span>
    </Link>
  );
}


export function LandingRelatedLink({ path, href, children }: { path: LandingPath; href: string; children: ReactNode }) {
  const search = useCampaign(path);
  return <Link className="text-link editorial-link" href={withCampaign(href, search)} prefetch={false}>{children}</Link>;
}
