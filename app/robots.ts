import type { MetadataRoute } from "next";
import { site } from "@/lib/studio";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Personal pages remain crawlable so their noindex can be read.
      disallow: ["/propuestas", "/api/"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
