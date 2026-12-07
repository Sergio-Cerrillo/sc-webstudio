"use client";

import Reveal from "./reveal";
import RotatingCard from "./rotating-card";

const reasons = [
  [
    "Hablamos tu idioma",
    "Sin palabras complicadas. Te explicamos qué proponemos y por qué, para que puedas tomar decisiones con claridad.",
  ],
  [
    "Hecho para tu negocio",
    "Partimos de lo que necesitas hacer, no de una lista de tecnologías. La herramienta tiene que encajar contigo.",
  ],
  [
    "A tu lado",
    "Damos forma al proyecto contigo y revisamos las necesidades que aparecen durante el desarrollo.",
  ],
  [
    "Pensado para continuar",
    "Si necesitas mantenimiento o nuevas funciones, estudiamos una planificación adaptada a tu proyecto.",
  ],
];

export default function WhyUsSection() {
  return (
    <section
      id="porque-nosotros"
      className="studio-section"
      aria-labelledby="why-title"
    >
      <div className="studio-container why-layout">
        <Reveal>
          <p className="eyebrow">03 — La forma de entendernos</p>
          <h2 id="why-title" className="section-title">
            Tu idea.
            <br />
            Nuestro compromiso.
          </h2>
          <p className="section-lead">
            No necesitas saber de tecnología. Solo tener claro qué quieres
            mejorar.
          </p>
        </Reveal>
        <div className="reason-list">
          {reasons.map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.05}>
              <RotatingCard>
                <article>
                  <span className="service-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </RotatingCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
