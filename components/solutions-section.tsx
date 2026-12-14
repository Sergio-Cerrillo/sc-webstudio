"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { diagnosisHref, offerings, type Offering } from "@/lib/commercial";
import OfferingPreview from "./offering-preview";
import { useStudioRail } from "./use-studio-rail";

const solutions: Record<Offering, string> = {
  "digital-presence": "Una web a la altura de tu marca.",
  "digital-growth": "Tu canal de reservas, pedidos y ventas.",
  "digital-business": "Tu operativa en una sola plataforma.",
};
const ids = Object.keys(solutions) as Offering[];

export default function SolutionsSection() {
  const { track, active, goTo, onKeyDown } = useStudioRail(ids.length);
  return (
    <section id="soluciones" className="studio-section creative-solutions" aria-labelledby="solutions-title">
      <div className="studio-container">
        <p className="creative-kicker">03 / Soluciones</p>
        <h2 id="solutions-title" className="section-title">Tres formas de avanzar.</h2>
        <div className="solutions-navigation" aria-label="Elegir solución">
          {ids.map((id, index) => (
            <a key={id} className="editorial-link" href={`#${id}`} aria-current={index === active ? "true" : undefined}
              onClick={(event) => { event.preventDefault(); goTo(index); }}>
              {offerings[id].name}
            </a>
          ))}
        </div>
        <div id="solutions-track" className="solutions-track" ref={track} onKeyDown={onKeyDown} tabIndex={0}
          role="region" aria-roledescription="carrusel" aria-label="Soluciones digitales">
          {ids.map((id) => (
            <article id={id} key={id} className="solution-slide">
              <OfferingPreview offering={id} />
              <div className="solution-copy">
                <h3>{offerings[id].name}</h3>
                <p>{solutions[id]}</p>
                <Link className="studio-cta" href={diagnosisHref(offerings[id])}>
                  {offerings[id].action} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="solutions-controls">
          <span aria-live="polite">0{active + 1} / 0{ids.length}</span>
          <div className="portfolio-arrows">
            <button type="button" aria-controls="solutions-track" aria-label="Solución anterior" disabled={active === 0} onClick={() => goTo(active - 1)}><ArrowLeft size={18} aria-hidden="true" /></button>
            <button type="button" aria-controls="solutions-track" aria-label="Solución siguiente" disabled={active === ids.length - 1} onClick={() => goTo(active + 1)}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
