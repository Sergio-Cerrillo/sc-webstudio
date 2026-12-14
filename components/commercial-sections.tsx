import Link from "next/link";
import { sectorPaths } from "@/lib/landing-context";
import { diagnosisHref, industries, offerings, sectors, type Sector } from "@/lib/commercial";
import { RestaurantExperience, SportsExperience, WellnessExperience } from "./sector-experiences";

const industryFeatures = {
  hosteleria: { Experience: RestaurantExperience, message: "Carta, reservas y pedidos directos." },
  bienestar: { Experience: WellnessExperience, message: "Servicios y citas en tu propia agenda." },
  deporte: { Experience: SportsExperience, message: "Horarios, socios y reservas en un solo lugar." },
} satisfies Record<Sector, { Experience: React.ComponentType; message: string }>;

export function IndustriesSection() {
  return (
    <section className="studio-section creative-industries" aria-labelledby="industries-title">
      <div className="studio-container">
        <p className="creative-kicker">04 / Sectores</p>
        <h2 id="industries-title" className="section-title">Cada negocio es distinto.</h2>
        <div className="creative-industry-list">
          {(Object.keys(sectors) as Sector[]).map((sector) => {
            const { Experience, message } = industryFeatures[sector];
            return (
              <article id={sector} key={sector} data-home-entrance="split">
                <div className="sector-copy">
                  <h3>{sectors[sector]}</h3>
                  <p>{message}</p>
                  <div className="sector-actions">
                    <Link className="text-link" href={sectorPaths[sector]}>Ver soluciones <span aria-hidden="true">↗</span><span className="sr-only"> para {sectors[sector]}</span></Link>
                    <Link className="text-link" href={diagnosisHref({ sector, objective: offerings[industries[sector].offering].objective })}>
                      {industries[sector].action}
                    </Link>
                  </div>
                </div>
                <Experience />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function MarketingSection() {
  return (
    <section className="studio-section creative-marketing" aria-labelledby="marketing-title">
      <div className="studio-container">
        <p className="creative-kicker">05 / Marketing digital</p>
        <h2 id="marketing-title" className="section-title">En el radar.</h2>
        <ul className="marketing-type" aria-label="Disciplinas de marketing">
          <li data-home-entrance="left">Contenido</li>
          <li data-home-entrance="right">Redes sociales</li>
          <li data-home-entrance="left">Campañas</li>
        </ul>
        <Link className="creative-action" href="/marketing-digital-mallorca">Explorar marketing digital <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
