import type { MetadataRoute } from "next";
import { site, services } from "@/lib/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    ...services.map((service) => ({ url: `${site.url}/${service.slug}` })),
  ];
}
