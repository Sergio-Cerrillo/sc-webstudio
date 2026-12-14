import { ArrowUpRight } from "lucide-react";

const channels = [
  { name: "Instagram", href: "https://www.instagram.com/scwebstudio/", icon: "instagram" },
  { name: "WhatsApp", href: "https://wa.me/34675812885", icon: "whatsapp" },
] as const;

export function ContactSocials({ location }: { location: "diagnostico" | "footer" }) {
  return (
    <div className={`contact-socials contact-socials-${location}`}>
      {channels.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          data-analytics-contact={icon === "whatsapp" ? location : undefined}
          className="contact-social editorial-link"
        >
          <span className={`contact-glyph contact-glyph-${icon}`} aria-hidden="true" />
          <strong>{name}</strong>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
