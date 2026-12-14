import type { MetadataRoute } from "next";
import { landingPaths } from "@/lib/landings";
import { projects } from "@/lib/projects";
import { site, services } from "@/lib/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    ...landingPaths.map((path) => ({ url: `${site.url}${path}` })),
    ...services.map((service) => ({ url: `${site.url}/${service.slug}` })),
    ...projects.map(({ slug }) => ({ url: `${site.url}/proyectos/${slug}` })),
  ];
}
