"use client";

import Image from "next/image";
import Link from "next/link";
import { site, services } from "@/lib/studio";
import { motion, useReducedMotion } from "framer-motion";

export default function Footer({ homePath = "" }: { homePath?: string } = {}) {
  const reduced = useReducedMotion();
  return (
    <footer className="studio-footer">
      <div className="studio-container" data-nosnippet="">
        <motion.a
          href={`${homePath}#contacto`}
          className="footer-invitation"
          whileHover={reduced ? {} : { x: 6 }}
        >
          Hagamos algo grande.<span aria-hidden="true">↗</span>
        </motion.a>
        <div className="footer-grid">
          <div>
            <Link href="/" aria-label="SC WebStudio, inicio">
              <Image
                src="/logo/logo-w.png"
                width={96}
                height={56}
                alt="SC WebStudio"
                className="footer-logo-dark"
              />
              <Image
                src="/logo/logo-b.png"
                width={96}
                height={56}
                alt="SC WebStudio"
                className="footer-logo-light"
              />
            </Link>
            <p>
              Páginas web e ideas digitales.
              <br />
              Desde Palma de Mallorca.
            </p>
          </div>
          <nav aria-label="Servicios del estudio">
            <p className="eyebrow">Qué hacemos</p>
            {services.map((service) => (
              <Link key={service.slug} href={`/${service.slug}`}>
                {service.title}
              </Link>
            ))}
          </nav>
          <nav aria-label="Navegación del pie">
            <p className="eyebrow">El estudio</p>
            <Link href={`${homePath}#proyectos`}>Proyectos</Link>
            <Link href={`${homePath}#porque-nosotros`}>Por qué nosotros</Link>
            <Link href={`${homePath}#contacto`}>Contacto</Link>
          </nav>
          <div>
            <p className="eyebrow">Hablemos</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.telephone}`}>{site.phone}</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} SC WebStudio.</p>
          <p>Imagine It. Experience It. Digitalize It.</p>
        </div>
      </div>
    </footer>
  );
}
