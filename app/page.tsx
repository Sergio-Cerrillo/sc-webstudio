import "./studio-home.css";
import { intakeConfig } from "@/lib/business-suite/server";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { IndustriesSection, MarketingSection } from "@/components/commercial-sections";
import SolutionsSection from "@/components/solutions-section";
import { studioType } from "@/components/studio-type";
import HomeEntranceMotion from "@/components/home-entrance-motion";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/services-section";
import ProjectsSection from "@/components/projects-section";
import WhyUsSection from "@/components/why-us-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import Header from "@/components/header";
import {
  Introduction,
  FaqSection,
} from "@/components/studio-sections";
import { site } from "@/lib/studio";

export const metadata: Metadata = pageMetadata(
  "Diseño Web y Software a Medida en Mallorca | SC WebStudio",
  "Estudio de diseño web y digitalización empresarial en Mallorca. Creamos webs premium, aplicaciones y software a medida para impulsar tu negocio.",
  "/",
);

export default function Home() {
  const intake = intakeConfig();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/logo/logo-b.png`,
        email: site.email,
        telephone: site.telephone,
        sameAs: [site.instagram],
        areaServed: { "@type": "Place", name: "Mallorca" },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        alternateName: "SCWebStudio",
        inLanguage: "es",
        publisher: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: `${site.url}/`,
        name: "Diseño web y software a medida en Mallorca",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#organization` },
        inLanguage: "es",
      },
    ],
  };
  return (
    <div className={`studio-palette site-bg studio-public studio-creative ${studioType.variable}`}>
      <a className="skip-link" href="#estudio">
        Saltar al contenido
      </a>
      <Header />
      <main id="studio-home-content">
        <HomeEntranceMotion />
        <Hero />
        <Introduction />
        <ProjectsSection />
        <ServicesSection />
        <SolutionsSection />
        <IndustriesSection />
        <MarketingSection />
        <WhyUsSection />
        <FaqSection />
        <ContactSection privacyUrl={intake?.privacyUrl} />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
