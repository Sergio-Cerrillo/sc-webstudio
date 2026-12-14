"use client";

import { ArrowUpRight, LockKeyhole, Moon, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { commercialServices } from "@/lib/landings";
import { sectorPaths } from "@/lib/landing-context";
import { sectors } from "@/lib/commercial";
import { studioType } from "./studio-type";
import "./studio-header.css";

const services = commercialServices.map(({ slug, title }) => [`/${slug}`, title] as const);
const industries = (Object.keys(sectors) as (keyof typeof sectors)[]).map(
  (sector) => [sectorPaths[sector], sectors[sector]] as const,
);

function SolutionLinks({ close, pathname }: { close: () => void; pathname: string }) {
  return (
    <div className="studio-nav-columns">
      {([[ "Servicios", services ], [ "Sectores", industries ]] as const).map(([title, links]) => (
        <div key={title}>
          <p>{title}</p>
          <ul>
            {links.map(([href, label]) => (
              <li key={href}><Link href={href} prefetch={false} onClick={close} className="editorial-link" aria-current={pathname === href ? "page" : undefined}>{label}<ArrowUpRight size={16} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Header({ homePath = "" }: { homePath?: string } = {}) {
  const pathname = usePathname();
  const activeSolution = [...services, ...industries].some(([href]) => href === pathname);
  const panel = useRef<HTMLDetailsElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);
  const root = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [overHero, setOverHero] = useState(!homePath);
  const [compact, setCompact] = useState(false);
  const { theme, setTheme } = useTheme();
  const close = () => {
    panel.current?.removeAttribute("open");
    mobile.current?.removeAttribute("open");
  };

  useEffect(() => {
    setMounted(true);
    const hero = homePath ? null : document.getElementById("inicio");
    const update = () => {
      setCompact(window.scrollY > 36);
      setOverHero(hero ? hero.getBoundingClientRect().bottom > 66 : false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [homePath]);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  const utility = (
    <>
      <Link href="/propuestas/acceso" prefetch={false} onNavigate={(event) => {
        event.preventDefault();
        window.location.assign("/propuestas/acceso");
      }} className="studio-nav-icon" aria-label="Acceso privado a propuestas"><LockKeyhole size={17} aria-hidden="true" /></Link>
      <button type="button" className="studio-nav-icon" disabled={!mounted} aria-label="Cambiar tema"
        aria-pressed={mounted && theme === "dark"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        {mounted && theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      </button>
    </>
  );

  return (
    <header ref={root} data-compact={compact} className={`studio-masthead ${studioType.variable}${overHero ? " studio-masthead-hero" : ""}`}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const open = [mobile.current, panel.current].find((item) => item?.open);
        if (!open) return;
        event.preventDefault();
        close();
        open.querySelector("summary")?.focus();
      }}>
      <div className="studio-nav-shell" data-nosnippet="">
        <Link href="/#inicio" className="studio-nav-logo" aria-label="Inicio" onClick={close}>
          <Image src="/logo/logo-w.png" width={96} height={56} alt="SC WebStudio" className="studio-logo-light" />
          <Image src="/logo/logo-b.png" width={96} height={56} alt="SC WebStudio" className="studio-logo-dark" />
        </Link>
        <nav className="studio-nav-desktop" aria-label="Navegación principal">
          <details ref={panel} className="studio-nav-disclosure">
            <summary data-active={activeSolution}>Soluciones</summary>
            <div className="studio-nav-panel"><SolutionLinks close={close} pathname={pathname} /></div>
          </details>
          <Link href="/#proyectos" data-active={pathname.startsWith("/proyectos/")} onClick={close}>Proyectos</Link>
          <Link href="/#porque-nosotros" onClick={close}>Estudio</Link>
        </nav>
        <div className="studio-nav-tools">
          {utility}
          <Link href="/#contacto" className="studio-nav-cta" onClick={close}>Hablemos <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <details ref={mobile} className="studio-nav-mobile">
          <summary aria-controls="studio-mobile-menu">Menú</summary>
          <div className="studio-nav-panel" id="studio-mobile-menu">
            <nav aria-label="Navegación móvil">
              <div className="studio-nav-mobile-primary">
                <Link href="/#proyectos" data-active={pathname.startsWith("/proyectos/")} onClick={close}>Proyectos <ArrowUpRight aria-hidden="true" /></Link>
                <Link href="/#porque-nosotros" className="editorial-link" onClick={close}>Estudio <ArrowUpRight aria-hidden="true" /></Link>
                <Link href="/#contacto" className="editorial-link" onClick={close}>Contacto <ArrowUpRight aria-hidden="true" /></Link>
              </div>
              <SolutionLinks close={close} pathname={pathname} />
            </nav>
            <div className="studio-nav-mobile-tools">{utility}</div>
          </div>
        </details>
      </div>
    </header>
  );
}
