import EditorialDisclosure from "./editorial-disclosure";
import { methodology } from "@/lib/commercial";

export default function WhyUsSection() {
  return (
    <section id="porque-nosotros" className="studio-section creative-method" aria-labelledby="why-title">
      <div className="studio-container">
        <p className="creative-kicker">06 / Estudio</p>
        <h2 id="why-title" className="section-title">De la idea al lanzamiento.</h2>
        <p className="creative-method-location">Desde Palma de Mallorca.</p>
        <ol className="editorial-disclosure-list">
          {methodology.map(([title, text], index) => (
            <li key={title}>
              <EditorialDisclosure group="studio-method" number={`0${index + 1}`} title={title} open={index === 0 || undefined}>
                <p>{text}</p>
              </EditorialDisclosure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
