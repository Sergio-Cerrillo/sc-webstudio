import { CommercialLanding } from "@/components/commercial-landing";
import { LandingCta } from "@/components/landing-cta";
import { commercialServices, findLanding, landingPaths } from "@/lib/landings";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Reveal from "@/components/reveal";
import { FaqSection } from "@/components/studio-sections";
import { services, site } from "@/lib/studio";
import EditorialBackdrop from "@/components/editorial-backdrop";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ service: string }> };
export function generateStaticParams() {
  return [...services.map(({ slug }) => slug), ...landingPaths.filter((path) => !path.startsWith("/soluciones/")).map((path) => path.slice(1))]
    .map((service) => ({ service }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const landing = findLanding(`/${slug}`);
  if (landing) return pageMetadata(...landing.metadata, landing.path);
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return pageMetadata(
    service.seoTitle,
    service.description,
    `/${service.slug}`,
  );
}
export default async function ServicePage({ params }: Props) {
  const { service: slug } = await params;
  const landing = findLanding(`/${slug}`);
  if (landing) return <CommercialLanding landing={landing} />;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const url = `${site.url}/${service.slug}`;
  const visual = {
    "tiendas-online-mallorca": {
      word: "Tienda.",
      caption: "Del catálogo al pedido",
      number: "02",
    },
    "digitalizacion-empresas-mallorca": {
      word: "Orden.",
      caption: "Todo en su lugar",
      number: "04",
    },
    "seo-mallorca": {
      word: "Visible.",
      caption: "Una base para que te encuentren",
      number: "06",
    },
  }[service.slug];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.seoTitle,
        description: service.description,
        url,
        provider: {
          "@type": "Organization",
          "@id": `${site.url}/#organization`,
          name: site.name,
          url: site.url,
        },
        areaServed: { "@type": "Place", name: "Mallorca" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: `${site.url}/`,
          },
          { "@type": "ListItem", position: 2, name: service.title, item: url },
        ],
      },
    ],
  };
  return (
    <div className="studio-public studio-palette site-bg service-landing">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header homePath="/" />
      <main id="contenido">
        <section className="studio-section service-intro">
          <EditorialBackdrop word={visual.word} />
          <div className="studio-container">
            <nav aria-label="Ruta de navegación" className="breadcrumbs">
              <Link href="/">Inicio</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{service.title}</span>
            </nav>
            <div className="landing-hero-grid">
              <Reveal className="landing-hero-copy">
                <p className="eyebrow">{service.title} · SC WebStudio</p>
                <h1>{service.seoTitle}</h1>
                <p className="service-tagline">{service.label}</p>
                <p className="section-lead">{service.description}</p>
                <LandingCta path={`/${service.slug}`} origin="cabecera">Hablemos de tu proyecto</LandingCta>
              </Reveal>
              <Reveal className="landing-hero-visual" delay={0.12}>
                <figure className="landing-project-frame">
                  <div className="project-frame-bar">
                    <span>{visual.number} / Proyecto del estudio</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <div className="landing-preview">
                    <Image
                      src={service.image}
                      alt={service.project}
                      fill
                      priority
                      sizes="(max-width: 767px) 90vw, (max-width: 1280px) 45vw, 560px"
                      className="object-contain"
                    />
                  </div>
                  <figcaption>
                    <span>{service.project}</span>
                    <span className="preview-caption">{visual.caption}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>
        <section className="studio-section landing-context">
          <div className="studio-container service-detail">
            <Reveal>
              <p className="eyebrow">Pensado para ti</p>
              <h2 className="section-title">
                Una necesidad.
                <br />
                Una solución.
              </h2>
            </Reveal>
            <div>
              <p className="section-lead">{service.audience}</p>
              <p>{service.problem}</p>
            </div>
          </div>
        </section>
        <section className="studio-section landing-includes">
          <div className="studio-container">
            <Reveal>
              <p className="eyebrow">Cómo podemos ayudarte</p>
              <h2 className="section-title">
                Lo que podemos
                <br />
                construir contigo.
              </h2>
            </Reveal>
            <ol className="deliverables">
              {service.includes.map((item, index) => (
                <li key={item}>
                  <span className="service-number">0{index + 1}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
            <p className="section-note">
              El alcance y las funciones se concretan en la propuesta de cada
              proyecto.
            </p>
          </div>
        </section>
        <section className="studio-section landing-case">
          <div className="studio-container">
            <EditorialBackdrop word="En práctica." />
            <Reveal className="landing-case-grid">
              <div className="landing-case-copy">
                <p className="eyebrow">Un proyecto del estudio</p>
                <h2 className="section-title">{service.project}</h2>
                <p className="section-lead">{service.projectText}</p>
                <Link href="/#proyectos" className="text-link">
                  Ver más proyectos <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="service-case-image">
                <Image
                  src={service.image}
                  alt={service.project}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-contain"
                />
              </div>
            </Reveal>
          </div>
        </section>
        <section className="studio-section landing-next landing-contact-band">
          <div className="studio-container service-detail">
            <h2 className="section-title">El primer paso.</h2>
            <div>
              <p className="section-lead">{service.preparation}</p>
              <LandingCta path={`/${service.slug}`} origin="cierre">Cuéntanos tu idea</LandingCta>
            </div>
          </div>
        </section>
        <FaqSection items={service.faq} />
        <section className="studio-section">
          <div className="studio-container">
            <h2 className="section-title">Otras formas de ayudarte.</h2>
            <nav aria-label="Otros servicios" className="related-services">
              {commercialServices
                .filter((item) => item.slug !== service.slug)
                .map((item) => (
                  <Link
                    className="text-link"
                    href={`/${item.slug}`}
                    key={item.slug}
                  >
                    {item.title} <span aria-hidden="true">↗</span>
                  </Link>
                ))}
            </nav>
          </div>
        </section>
      </main>
      <Footer homePath="/" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
