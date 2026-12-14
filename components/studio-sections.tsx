import { homeFaq } from "@/lib/studio";
import Reveal from "./reveal";
import EditorialDisclosure from "./editorial-disclosure";
import { studioType } from "./studio-type";
export function Introduction() {
  return (
    <section id="estudio" className="studio-section creative-statement" tabIndex={-1} aria-labelledby="studio-title">
      <div className="studio-container">
        <h1 id="studio-title" className="creative-kicker">Estudio de diseño web y digitalización · Mallorca</h1>
        <h2 className="statement-type"><span data-home-entrance="left">Diseño.</span><span data-home-entrance="lift">Tecnología.</span><span data-home-entrance="right">Impacto.</span></h2>
        <div className="statement-footer">
          <p>Webs, apps y software a medida.</p>
          <a href="#proyectos" className="creative-action">Ver proyectos <span aria-hidden="true">↘</span></a>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({
  items = homeFaq,
}: {
  items?: readonly (readonly [string, string])[];
}) {
  return (
    <section className={`studio-section creative-faq ${studioType.className}`} aria-labelledby="faq-title">
      <div className="studio-container faq-layout">
        <Reveal>
          <p className="eyebrow">Antes de empezar</p>
          <h2 id="faq-title" className="section-title">
            Puede que
            <br />
            te preguntes.
          </h2>
        </Reveal>
        <div className="editorial-disclosure-list">
          {items.map(([question, answer]) => (
            <EditorialDisclosure key={question} group="studio-faq" title={question}>
              <p>{answer}</p>
            </EditorialDisclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
