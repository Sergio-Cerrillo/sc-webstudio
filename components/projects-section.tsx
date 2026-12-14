"use client";

import { useRef, type CSSProperties } from "react";

import { trackAnalytics } from "@/lib/analytics/client";
import Image from "next/image";
import Link from "next/link";
import { diagnosisHref, offerings } from "@/lib/commercial";
import { projects, projectStatus } from "@/lib/projects";
import { useStudioRail } from "./use-studio-rail";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { studioType } from "./studio-type";
import "./studio-details.css";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ProjectsSection() {
  const pin = useRef<HTMLDivElement>(null);
  const { track, active, goTo, onKeyDown } = useStudioRail(projects.length, pin);

  return (
    <section
      id="proyectos"
      className="studio-section portfolio-section"
      aria-labelledby="projects-title"
    >
      <div className="studio-container">
        <div className="portfolio-heading" data-home-entrance="left">
          <div>
            <p className="creative-kicker">01 / Portfolio</p>
            <h2 id="projects-title" className="section-title">
              Trabajo
              seleccionado.
            </h2>
          </div>
          <p className="section-lead">
            Web · Apps · Software
          </p>
        </div>
        <div className="portfolio-scroll-area" ref={pin}>
          <div
            className="portfolio-carousel"
            data-home-entrance="frame"
            role="region"
            aria-roledescription="carrusel"
            aria-label="Proyectos del estudio"
          >
            <div
              className="project-track"
              id="project-track"
              ref={track}
              tabIndex={0}
              aria-label="Recorre los proyectos con el desplazamiento o las flechas del teclado"
              onKeyDown={onKeyDown}
            >
              {projects.map((project, index) => (
                <div
                  className="project-slide"
                  data-active={index === active}
                  style={{ "--project-ratio": project.visual ? project.visual.width / project.visual.height : 1.6 } as CSSProperties}
                  key={project.slug}
                  role="group"
                  aria-roledescription="diapositiva"
                  aria-label={`${index + 1} de ${projects.length}: ${project.title}`}
                >
                  <Dialog onOpenChange={(open) => {
                    if (open) trackAnalytics({ name: "view_project", project, location: "portfolio" });
                  }}>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        className="project-trigger"
                      >
                        <span className="project-image">
                          {project.visual ? (
                            <Image
                              src={project.visual.src}
                              alt={project.visual.alt}
                              aria-hidden="true"
                              fill
                              sizes="(max-width: 767px) 88vw, 55vw"
                              className="object-cover"
                            />
                          ) : (
                            <span className="project-type-cover" aria-hidden="true">{project.title}</span>
                          )}
                        </span>
                        <span className="project-slide-meta">
                          <span>{project.brand}</span>
                        </span>
                        <span className="project-open">
                          Explorar proyecto <span className="sr-only">{project.title}</span><span aria-hidden="true">↗</span>
                        </span>
                      </button>
                    </DialogTrigger>
                    <div className="project-caption">
                      <div>
                        <p className="eyebrow">{projectStatus[project.status]}</p>
                        <h3>{project.title}</h3>
                      </div>
                      <div>
                        <Link className="text-link" href={`/proyectos/${project.slug}`}>
                          Leer caso <span className="sr-only">de {project.title}</span><span aria-hidden="true">↗</span>
                        </Link>
                      </div>
                    </div>
                    <DialogContent className={`project-dialog project-editorial-dialog ${studioType.variable}`}>
                      <DialogHeader>
                        <DialogTitle className="text-2xl">
                          {project.title}
                        </DialogTitle>
                      </DialogHeader>
                      {project.visual && (
                        <div className="project-dialog-visual">
                          <Image
                            src={project.visual.src}
                            alt={project.visual.alt}
                            fill
                            sizes="(max-width: 760px) 90vw, 900px"
                            className="object-contain"
                          />
                        </div>
                      )}
                      <DialogDescription className="text-base leading-relaxed">
                        {project.description}
                      </DialogDescription>
                      <p className="text-base leading-relaxed">{project.benefit.description}</p>
                      <div className="commercial-actions">
                        <Link className="editorial-link project-dialog-link" href={`/proyectos/${project.slug}`}>Leer el caso completo <span data-direction aria-hidden="true">↗</span></Link>
                        <DialogClose asChild>
                          <Link className="text-link" href={diagnosisHref({
                            objective: offerings[project.offering].objective,
                            sector: project.relatedIndustry?.relation === "direct" ? project.relatedIndustry.sector : undefined,
                          })}>
                            Quiero una solución similar
                          </Link>
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              ))}
            </div>
            <div className="portfolio-controls">
              <div className="portfolio-position">
                <span aria-live="polite" aria-atomic="true">
                  {String(active + 1).padStart(2, "0")}{" "}
                  <span className="muted-text">
                    / {String(projects.length).padStart(2, "0")}
                  </span>
                </span>
                <span className="portfolio-progress" aria-hidden="true">
                  <span
                    style={{
                      width: `${((active + 1) / projects.length) * 100}%`,
                    }}
                  />
                </span>
              </div>
              <span className="portfolio-hint">
                <span className="portfolio-hint-swipe">Desliza para explorar</span>
                <span className="portfolio-hint-scroll">Sigue bajando para explorar <span aria-hidden="true">↓</span></span>
              </span>
              <div className="portfolio-arrows">
                <button
                  type="button"
                  aria-label="Proyecto anterior"
                  aria-controls="project-track"
                  onClick={() => goTo(active - 1)}
                  disabled={active === 0}
                >
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Proyecto siguiente"
                  aria-controls="project-track"
                  onClick={() => goTo(active + 1)}
                  disabled={active === projects.length - 1}
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
