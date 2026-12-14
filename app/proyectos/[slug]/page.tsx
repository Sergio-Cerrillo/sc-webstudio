import { sectorPaths } from "@/lib/landing-context";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { studioType } from "@/components/studio-type";
import "@/components/studio-details.css";
import { diagnosisHref, offerings, sectors } from "@/lib/commercial";
import { projects, projectStatus } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/studio";

type Props = { params: Promise<{ slug: string }> };


export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(`${project.title} | SC WebStudio`, project.description, `/proyectos/${slug}`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const projectIndex = projects.indexOf(project);
  const previous = projects[projectIndex - 1];
  const next = projects[projectIndex + 1];
  const offer = offerings[project.offering];
  const relation = project.relatedIndustry;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: project.title, description: project.description, url: `${site.url}/proyectos/${slug}` },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Proyectos", item: `${site.url}/#proyectos` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${site.url}/proyectos/${slug}` },
        ],
      },
    ],
  };

  return (
    <div className={`studio-public studio-palette case-editorial ${studioType.variable}`}>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header homePath="/" />
      <main id="contenido" tabIndex={-1}>
        <section className="studio-section case-editorial-intro">
          <div className="studio-container">
            <nav aria-label="Ruta de navegación" className="breadcrumbs">
              <Link href="/">Inicio</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/#proyectos">Proyectos</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{project.title}</span>
            </nav>
            <p className="eyebrow">{project.brand} · {project.industry} · {projectStatus[project.status]}</p>
            <h1>{project.title}</h1>
            <p className="section-lead">{project.description}</p>
          </div>
        </section>

        {project.visual && (
          <section className="case-experience case-editorial-visual" aria-labelledby="case-experience">
            <div className="studio-container"><h2 className="section-title" id="case-experience">La experiencia</h2></div>
            <Image
              src={project.visual.src}
              alt={project.visual.alt}
              width={project.visual.width}
              height={project.visual.height}
              sizes="(max-width: 767px) 96vw, 1450px"
              className="case-visual"
            />
          </section>
        )}
        <div className="studio-container case-story">
          <section aria-labelledby="case-challenge">
            <h2 className="section-title" id="case-challenge">El reto</h2>
            <p>{project.challenge}</p>
          </section>
          <section aria-labelledby="case-solution">
            <h2 className="section-title" id="case-solution">La solución</h2>
            <p>{project.solution}</p>
          </section>
          <section aria-labelledby="case-features">
            <h2 className="section-title" id="case-features">Las funcionalidades</h2>
            <ul className="case-features">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            {project.technologies?.length && <p>Tecnologías utilizadas: {project.technologies.join(", ")}.</p>}
            {project.demoUrl && <a className="text-link" href={project.demoUrl}>Ver demostración</a>}
            {project.productionUrl && <a className="text-link" href={project.productionUrl}>Visitar el proyecto</a>}
          </section>
          <section aria-labelledby="case-value">
            <h2 className="section-title" id="case-value">El valor para el negocio</h2>
            <p className="eyebrow">{project.benefit.evidence === "verified" ? "Beneficio verificado" : "Beneficio previsto"}</p>
            <p>{project.benefit.description}</p>
          </section>
        </div>

        <section className="studio-section case-editorial-contact" aria-labelledby="case-contact">
          <div className="studio-container">
            <h2 className="section-title" id="case-contact">¿Qué necesitas resolver en tu negocio?</h2>
            <div className="commercial-actions">
              <Link className="studio-cta" href={diagnosisHref({
                objective: offer.objective,
                sector: relation?.relation === "direct" ? relation.sector : undefined,
              })}>
                Quiero una solución similar para mi negocio <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href={`/#${project.offering}`}>{offer.name}</Link>
              {relation && <Link className="text-link" href={sectorPaths[relation.sector]}>Soluciones para {sectors[relation.sector].toLowerCase()}</Link>}
            </div>
          </div>
        </section>
        <nav className="studio-container case-editorial-pagination" aria-label="Navegación entre proyectos">
          {previous && <Link className="editorial-link" href={`/proyectos/${previous.slug}`}>
            <span>← Proyecto anterior</span><strong>{previous.title}</strong>
          </Link>}
          <Link className="editorial-link" href="/#proyectos"><span>Portfolio</span><strong>Todos los proyectos ↗</strong></Link>
          {next && <Link className="editorial-link" href={`/proyectos/${next.slug}`}>
            <span>Proyecto siguiente →</span><strong>{next.title}</strong>
          </Link>}
        </nav>
      </main>
      <Footer homePath="/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </div>
  );
}
