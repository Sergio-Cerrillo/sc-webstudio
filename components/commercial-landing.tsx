import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { FaqSection } from "@/components/studio-sections";
import { LandingCta, LandingRelatedLink } from "@/components/landing-cta";
import { MenuDemo, AppointmentDemo } from "@/components/landing-demos";
import { methodology, offerings } from "@/lib/commercial";
import { intakeConfig } from "@/lib/business-suite/server";
import { type findLanding, landings } from "@/lib/landings";
import { landingIntents, type LandingPath } from "@/lib/landing-context";
import { projects, projectStatus } from "@/lib/projects";
import { services, site } from "@/lib/studio";
import { studioType } from "./studio-type";
import LandingVisual, { creativeLandings } from "./landing-visual";
import "./commercial-landing.css";
import "./studio-details.css";

type Landing = NonNullable<ReturnType<typeof findLanding>>;

function linkLabel(path: LandingPath) {
  return Object.hasOwn(landings, path)
    ? landings[path as keyof typeof landings].navTitle
    : services.find(({ slug }) => `/${slug}` === path)?.title;
}

export function CommercialLanding({ landing }: { landing: Landing }) {
  const { path } = landing;
  const creative = Object.hasOwn(creativeLandings, path) ? creativeLandings[path as keyof typeof creativeLandings] : undefined;
  const web = path === "/diseno-web-mallorca";
  const intent = landingIntents[path];
  const offer = offerings[intent.offering];
  const privacyUrl = intakeConfig()?.privacyUrl;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site.url}${path}#service`,
        name: intent.service,
        description: landing.metadata[1],
        url: `${site.url}${path}`,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "Place", name: "Mallorca" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: landing.navTitle, item: `${site.url}${path}` },
        ],
      },
    ],
  };

  return (
    <div className={`studio-public studio-palette site-bg local-landing ${web ? "local-landing-priority" : ""} ${landing.demo ? "local-landing-demo" : ""} ${creative ? `creative-landing creative-landing-${creative} ${studioType.variable}` : ""}`}>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header homePath="/" />
      <main id="contenido" tabIndex={-1}>
        <section className="local-landing-hero">
          <div className="studio-container">
            <nav className="breadcrumbs" aria-label="Ruta de navegación">
              <Link href="/">Inicio</Link><span aria-hidden="true"> / </span><span aria-current="page">{landing.navTitle}</span>
            </nav>
            <div className={creative ? "creative-landing-opener" : "landing-unchanged-wrapper"}>
              <div className={creative ? "creative-landing-copy" : "landing-unchanged-wrapper"}>
                <p className="eyebrow">{landing.eyebrow}</p>
                <h1>{landing.h1}</h1>
                <div className="local-landing-hero-detail">
                  {landing.headline && <p className="local-landing-statement">{landing.headline}</p>}
                  <div>
                    <p className="section-lead">{landing.intro}</p>
                    <div className="commercial-actions">
                      <LandingCta path={path} origin="cabecera">{landing.cta}</LandingCta>
                      <a className="text-link" href={landing.demo ? "#demostracion" : "#casos"}>
                        {landing.demo === "menu" ? "Explorar la carta" : landing.demo ? "Probar la agenda" : "Descubre nuestros proyectos"}
                      </a>
                    </div>
                    <p className="local-landing-reassurance">Diagnóstico inicial gratuito y sin compromiso.</p>
                  </div>
                </div>
              </div>
              {creative && <LandingVisual kind={creative} />}
            </div>
          </div>
        </section>

        <section className="studio-section commercial-surface">
          <div className="studio-container local-landing-split">
            <h2 className="section-title">{landing.approach}</h2>
            <dl className="local-landing-rows">
              {landing.problems.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="studio-section">
          <div className="studio-container">
            <h2 className="section-title">{landing.offer}</h2>
            <dl className="local-landing-offer">
              {landing.deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
            </dl>
            <p className="section-note">Acordamos el alcance y las funciones de cada proyecto a partir de tu operativa.</p>
          </div>
        </section>

        {landing.demo && (
          <section id="demostracion" className="studio-section commercial-surface">
            <div className="studio-container local-landing-split">
              <div>
                <p className="eyebrow">Demostración conceptual</p>
                <h2 className="section-title">{landing.demo === "menu" ? "Explora una carta digital." : "Prueba el recorrido de una cita."}</h2>
                <LandingCta path={path} origin="demostracion">{landing.cta}</LandingCta>
              </div>
              {landing.demo === "menu" ? <MenuDemo /> : <AppointmentDemo />}
            </div>
          </section>
        )}

        <section id="casos" className="studio-section landing-cases-band">
          <div className="studio-container">
            <h2 className="section-title">Proyectos que ilustran la solución.</h2>
            <div className="local-landing-cases">
              {landing.cases.map(({ slug, relevance }) => {
                const project = projects.find((item) => item.slug === slug);
                if (!project) return null;
                return (
                  <article key={slug}>
                    <p className="eyebrow">{projectStatus[project.status]} · {project.industry}</p>
                    <h3>{project.title}</h3>
                    {relevance && <p>{relevance}</p>}
                    <dl>
                      <div><dt>El reto</dt><dd>{project.challenge}</dd></div>
                      <div><dt>La solución</dt><dd>{project.solution}</dd></div>
                      <div><dt>Funciones principales</dt><dd>{project.features.join(", ")}.</dd></div>
                      <div><dt>{project.benefit.evidence === "verified" ? "Beneficio verificado" : "Beneficio previsto"}</dt><dd>{project.benefit.description}</dd></div>
                    </dl>
                    <Link className="text-link" href={`/proyectos/${slug}`}>Leer el caso de {project.title.toLowerCase()} <span aria-hidden="true">↗</span></Link>
                  </article>
                );
              })}
            </div>
            {web && <p className="section-note"><LandingRelatedLink path={path} href="/soluciones/restaurantes#demostracion">Probar una carta digital de demostración</LandingRelatedLink></p>}
          </div>
        </section>

        <section className="studio-section commercial-surface">
          <div className="studio-container local-landing-split">
            <div>
              <h2 className="section-title">{web ? "Tu web puede ser mucho más." : "Soluciones que puedes combinar."}</h2>
              {web && <p className="section-lead">Una web corporativa puede incorporar cartas digitales, reservas, citas, pedidos y comercio electrónico. Si tu operativa crece, podemos conectarla con paneles de administración o software de gestión.</p>}
            </div>
            <nav className="local-landing-links" aria-label="Soluciones relacionadas">
              {landing.related.map((related) => <LandingRelatedLink key={related} path={path} href={related}>{linkLabel(related)} <span aria-hidden="true">↗</span></LandingRelatedLink>)}
              <Link className="text-link editorial-link" href={`/#${intent.offering}`}>{offer.name} <span aria-hidden="true">↗</span></Link>
            </nav>
          </div>
        </section>

        <section className="studio-section">
          <div className="studio-container local-landing-split">
            <h2 className="section-title">{web ? "Diseño que diferencia. Tecnología que resuelve." : "Cómo trabajamos contigo."}</h2>
            <div>
              <p className="section-lead">{landing.distinction}</p>
              <ol className="local-landing-rows">
                {methodology.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
              </ol>
            </div>
          </div>
        </section>

        <FaqSection items={landing.faq} />

        <section className="studio-section landing-contact-band">
          <div className="studio-container local-landing-split">
            <h2 className="section-title">{landing.closing[0]}</h2>
            <div>
              <p className="section-lead">{landing.closing[1]}</p>
              <div className="commercial-actions">
                <LandingCta path={path} origin="cierre">{web ? "Solicitar mi diagnóstico gratuito" : landing.cta}</LandingCta>
                <a className="text-link" href={`mailto:${site.email}`}>Contactar directamente</a>
              </div>
              {privacyUrl && <p className="local-landing-reassurance"><Link className="text-link" href={privacyUrl}>Información de privacidad</Link></p>}
            </div>
          </div>
        </section>
      </main>
      <Footer homePath="/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </div>
  );
}
