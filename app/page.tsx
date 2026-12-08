import Hero from "@/components/Hero";
import ServicesSection from "@/components/services-section";
import ProjectsSection from "@/components/projects-section";
import WhyUsSection from "@/components/why-us-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import Header from "@/components/header";
import {
  Introduction,
  LocalSection,
  FaqSection,
} from "@/components/studio-sections";
import { site } from "@/lib/studio";

export default function Home() {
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
        name: "Diseño web en Mallorca",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#organization` },
        inLanguage: "es",
      },
    ],
  };
  return (
    <div className="studio-palette site-bg studio-public">
      <a className="skip-link" href="#estudio">
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <Introduction />
        <ServicesSection />
        <ProjectsSection />
        <WhyUsSection />
        <LocalSection />
        <FaqSection />
        <ContactSection />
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
