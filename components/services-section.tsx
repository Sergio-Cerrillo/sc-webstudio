import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { commercialServices } from "@/lib/landings";

const services = [
  ["diseno-web-mallorca", "Diseño web"],
  ["desarrollo-apps-mallorca", "Aplicaciones"],
  ["software-a-medida-mallorca", "Software a medida"],
  ["marketing-digital-mallorca", "Marketing digital"],
] as const;
const featured = new Set<string>(services.map(([slug]) => slug));

export default function ServicesSection() {
  return (
    <section id="servicios" className="studio-section creative-services" aria-labelledby="services-title">
      <div className="studio-container">
        <div className="creative-service-heading">
          <p className="creative-kicker">02 / Servicios</p>
          <h2 id="services-title" className="section-title">Qué hacemos.</h2>
        </div>
        <ul className="creative-service-index">
          {services.map(([slug, title], index) => (
            <li key={slug} data-home-entrance="right">
              <Link href={`/${slug}`} className="editorial-link">
                <span aria-hidden="true">0{index + 1}</span><strong>{title}</strong><ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="creative-extra-services">
          {commercialServices.filter(({ slug }) => !featured.has(slug)).map(({ slug, title }) => (
            <li key={slug}><Link href={`/${slug}`} className="text-link">{title}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
