"use client";

import { ContactSocials } from "./contact-socials";
import { studioType } from "./studio-type";
import { AnalyticsPreferencesButton } from "@/components/analytics-preferences";
import Image from "next/image";
import "./studio-footer.css";
import Link from "next/link";
import { services, site } from "@/lib/studio";
import { enrichedServicePaths, landingIntents } from "@/lib/landing-context";
import { motion, useReducedMotion } from "framer-motion";

const links = [
  ...enrichedServicePaths.map((path) => ({ slug: path.slice(1), title: landingIntents[path].service })),
  ...services,
];

export default function Footer({ homePath = "" }: { homePath?: string } = {}) {
  const reduced = useReducedMotion();
  return (
    <footer className={`studio-footer ${studioType.className}`}>
      <div className="studio-container" data-nosnippet="">
        <motion.a
          href={`${homePath}#contacto`}
          className="footer-invitation"
          whileHover={reduced ? {} : { x: 6 }}
        >
          Hagamos algo grande.<span aria-hidden="true">↗</span>
        </motion.a>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="SC WebStudio, inicio">
              <Image
                src="/logo/logo-full-w.png"
                width={320}
                height={90}
                alt="SC WebStudio"
                className="footer-logo-dark"
              />
              <Image
                src="/logo/logo-full-b.png"
                width={320}
                height={90}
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
            {links.map((service) => (
              <Link className="editorial-link" key={service.slug} href={`/${service.slug}`}>
                {service.title}
              </Link>
            ))}
          </nav>
          <nav aria-label="Navegación del pie">
            <p className="eyebrow">El estudio</p>
            <Link className="editorial-link" href={`${homePath}#proyectos`}>Proyectos</Link>
            <Link className="editorial-link" href={`${homePath}#porque-nosotros`}>Por qué nosotros</Link>
            <Link className="editorial-link" href={`${homePath}#contacto`}>Contacto</Link>
          </nav>
          <div className="footer-contact">
            <p className="eyebrow">Hablemos</p>
            <a data-analytics-contact="footer" href={`mailto:${site.email}`}>{site.email}</a>
            <a data-analytics-contact="footer" href={`tel:${site.telephone}`}>{site.phone}</a>
            <ContactSocials location="footer" />
            <AnalyticsPreferencesButton />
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
