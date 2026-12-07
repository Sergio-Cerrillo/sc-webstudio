"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/studio";
import EditorialBackdrop from "./editorial-backdrop";
import Reveal from "./reveal";
import RotatingCard from "./rotating-card";

export default function ServicesSection() {
  return (
    <section
      id="servicios"
      className="studio-section services-editorial"
      aria-labelledby="services-title"
    >
      <EditorialBackdrop word="Servicios." />
      <div className="studio-container">
        <Reveal>
          <p className="eyebrow">01 — Qué podemos hacer por ti</p>
          <h2 id="services-title" className="section-title">
            Lo que necesitas.
            <br />
            <span className="muted-text">Sin complicaciones.</span>
          </h2>
        </Reveal>
        <div className="service-list">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.035}>
              <RotatingCard>
                <Link href={`/${service.slug}`} className="service-row group">
                  <span className="service-number">0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ArrowUpRight aria-hidden="true" className="service-arrow" />
                </Link>
              </RotatingCard>
            </Reveal>
          ))}
        </div>
        <p className="section-note">
          ¿No sabes por dónde empezar?{" "}
          <a href="#contacto" className="text-link">
            Cuéntanos qué necesitas.
          </a>
        </p>
      </div>
    </section>
  );
}
