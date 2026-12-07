import { homeFaq } from "@/lib/studio";
import Reveal from "./reveal";
import EditorialBackdrop from "./editorial-backdrop";
import StudioCraft from "./studio-craft";

export function Introduction() {
  return (
    <section id="estudio" className="studio-section intro-section">
      <EditorialBackdrop word="Estudio." />
      <div className="studio-container intro-editorial-grid">
        <p className="intro-side-note">
          <span aria-hidden="true">SC /</span> Ideas digitales.
          <br />
          Negocios reales.
        </p>
        <Reveal className="intro-foreground">
          <p className="eyebrow">SC WebStudio · Mallorca</p>
          <h1>Diseño web en Mallorca para hacer crecer tu negocio.</h1>
          <div className="intro-bottom">
            <p>
              Creamos páginas web, tiendas online, aplicaciones y herramientas
              que hacen más fácil tu día a día. Tú nos cuentas tu idea. Nosotros
              la hacemos realidad.
            </p>
            <a className="studio-cta" href="#contacto">
              Cuéntanos tu proyecto <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LocalSection() {
  return (
    <section
      className="studio-section local-section"
      aria-labelledby="local-title"
    >
      <EditorialBackdrop word="Mallorca." />
      <div className="studio-container local-editorial-grid">
        <Reveal>
          <p className="eyebrow">Desde Palma de Mallorca</p>
          <h2 id="local-title" className="section-title">
            Cerca de tu negocio.
            <br />
            <span className="muted-text">Desde la primera idea.</span>
          </h2>
        </Reveal>
        <Reveal className="local-foreground" delay={0.1}>
          <p className="section-lead">
            Una cafetería que necesita darse a conocer. Un comercio que quiere
            vender online. Una empresa que busca organizar mejor su trabajo.
            Ayudamos a negocios de Mallorca a dar ese siguiente paso con una
            solución pensada para cada caso.
          </p>
          <a className="text-link" href="#contacto">
            Hablemos de lo que necesitas <span aria-hidden="true">↗</span>
          </a>
          <StudioCraft />
        </Reveal>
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
    <section className="studio-section" aria-labelledby="faq-title">
      <div className="studio-container faq-layout">
        <Reveal>
          <p className="eyebrow">Antes de empezar</p>
          <h2 id="faq-title" className="section-title">
            Puede que
            <br />
            te preguntes.
          </h2>
        </Reveal>
        <div className="faq-list">
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
