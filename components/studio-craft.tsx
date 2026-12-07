"use client";

import { useState } from "react";
import FloatingTechCarousel from "./FloatingTechCarousel";
import RotatingWord from "./RotatingWord";

export default function StudioCraft() {
  const [open, setOpen] = useState(false);
  return (
    <div className="studio-craft">
      <p className="craft-heading">
        <span>Para </span>
        <span aria-hidden="true">
          <RotatingWord words={["tu negocio.", "tu equipo.", "tu idea."]} />
        </span>
        <span className="sr-only">tu negocio, tu equipo y tu idea.</span>
      </p>
      <details
        open={open}
        onToggle={(event) => setOpen(event.currentTarget.open)}
      >
        <summary>También cuidamos lo que no se ve</summary>
        <p>
          Elegimos las herramientas según lo que necesita el proyecto. El
          diseño, el desarrollo y la facilidad de uso trabajan juntos.
        </p>
        {open && (
          <FloatingTechCarousel
            items={[
              "Next.js",
              "React",
              "TypeScript",
              "Supabase",
              "PostgreSQL",
              "Vercel",
              "Stripe",
              "Figma",
              "Tailwind",
              "Framer Motion",
              "Resend",
              "OpenAI",
            ]}
            duration={62}
          />
        )}
      </details>
    </div>
  );
}
