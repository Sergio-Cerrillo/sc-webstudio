"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "./reveal";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
}

const projects: Project[] = [
  {
    title: "Productos y pedidos en un solo lugar",
    category: "Tienda y gestión",
    image: "/happycheese.png",
    description:
      "Un catálogo conectado con la gestión del negocio: productos, precios, tiendas, pedidos y pagos. La web y la herramienta interna trabajan con la misma información.",
  },
  {
    title: "Toda la gestión, conectada",
    category: "Herramienta a medida",
    image: "/lify.png",
    description:
      "Una plataforma para organizar maquinaria, inventario, clientes y recaudaciones. Cada persona accede a las herramientas que necesita según su función.",
  },
  {
    title: "Clases y reservas desde el móvil",
    category: "Reservas online",
    image: "/soro.png",
    description:
      "Una web y un panel para gestionar las clases, los horarios, las reservas y los usuarios de un gimnasio desde un mismo lugar.",
  },
  {
    title: "Una presencia online renovada",
    category: "Página web",
    image: "/asce.png",
    description:
      "Una web corporativa para explicar los servicios de la empresa y facilitar el contacto. Con diseño para móvil, temas claro y oscuro y una estructura preparada para buscadores.",
  },
  {
    title: "Reservas online sin llamadas",
    category: "Reservas online",
    image: "/reserva-min.png",
    description:
      "Un sistema de reservas adaptado a la forma de trabajar del negocio, con mejoras continuas según sus necesidades.",
  },
  {
    title: "Los datos de tu negocio, a mano",
    category: "Gestión del negocio",
    image: "/dashboard-min.png",
    description:
      "Un panel para consultar ventas y productos con una visión de conjunto, adaptado a la información que la empresa necesita controlar.",
  },
  {
    title: "Una aplicación para aprender idiomas",
    category: "Aplicación móvil",
    image: "/talk-min.jpg",
    description:
      "Una idea convertida en aplicación: conectar a personas con necesidades complementarias para practicar y aprender idiomas.",
  },
  {
    title: "Una web profesional para darse a conocer",
    category: "Página web",
    image: "/plur-min.png",
    description:
      "Renovación de una web informativa con los colores de la marca y una presentación de servicios pensada para las personas a las que se dirige.",
  },
  {
    title: "El primer paso de un negocio en internet",
    category: "Página web",
    image: "/digital-min.png",
    description:
      "Una web para dar presencia online a la empresa y explicar su actividad con la información que necesitan sus clientes.",
  },
];

export default function ProjectsSection() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const slides = Array.from(element.children) as HTMLElement[];
        let nearest = 0;
        let distance = Infinity;
        slides.forEach((slide, index) => {
          const delta = Math.abs(
            slide.offsetLeft -
              (slides[0]?.offsetLeft ?? 0) -
              element.scrollLeft,
          );
          if (delta < distance) {
            distance = delta;
            nearest = index;
          }
        });
        setActive(nearest);
      });
    };
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    const element = track.current;
    const slide = element?.children[
      Math.max(0, Math.min(projects.length - 1, index))
    ] as HTMLElement | undefined;
    if (!element || !slide) return;
    element.scrollTo({
      left: slide.offsetLeft - (element.children[0] as HTMLElement).offsetLeft,
      behavior: reduced ? "instant" : "smooth",
    });
  };

  return (
    <section
      id="proyectos"
      className="studio-section portfolio-section"
      aria-labelledby="projects-title"
    >
      <div className="studio-container">
        <Reveal className="portfolio-heading">
          <div>
            <p className="eyebrow">02 — Proyectos seleccionados</p>
            <h2 id="projects-title" className="section-title">
              Ideas que ya
              <br />
              tienen forma.
            </h2>
          </div>
          <p className="section-lead">
            Una selección de los proyectos que hemos desarrollado. Diferentes
            negocios, necesidades concretas.
          </p>
        </Reveal>
        <Reveal>
          <div
            className="portfolio-carousel"
            role="region"
            aria-roledescription="carrusel"
            aria-label="Proyectos del estudio"
          >
            <div
              className="project-track"
              id="project-track"
              ref={track}
              tabIndex={0}
              aria-label="Desliza o usa las flechas del teclado para recorrer los proyectos"
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  goTo(active + 1);
                }
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  goTo(active - 1);
                }
                if (event.key === "Home") {
                  event.preventDefault();
                  goTo(0);
                }
                if (event.key === "End") {
                  event.preventDefault();
                  goTo(projects.length - 1);
                }
              }}
            >
              {projects.map((project, index) => (
                <article
                  className="project-slide"
                  key={project.image}
                  role="group"
                  aria-roledescription="diapositiva"
                  aria-label={`${index + 1} de ${projects.length}: ${project.title}`}
                >
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        className="project-trigger"
                        aria-label={`Ver proyecto: ${project.title}`}
                      >
                        <span className="project-image">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 767px) 85vw, (max-width: 1280px) 76vw, 920px"
                            className="object-cover"
                          />
                        </span>
                        <span className="project-slide-meta">
                          <span>{project.category}</span>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                        </span>
                        <span className="project-open">
                          Explorar proyecto <span aria-hidden="true">↗</span>
                        </span>
                      </button>
                    </DialogTrigger>
                    <div className="project-caption">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                    <DialogContent className="project-dialog sm:max-w-[760px] max-h-[90svh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl">
                          {project.title}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="relative h-64 sm:h-96">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 760px) 90vw, 720px"
                          className="object-contain"
                        />
                      </div>
                      <DialogDescription className="text-base leading-relaxed">
                        {project.description}
                      </DialogDescription>
                    </DialogContent>
                  </Dialog>
                </article>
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
              <span className="portfolio-hint">Desliza para explorar</span>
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
        </Reveal>
      </div>
    </section>
  );
}
