"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LockKeyhole, Menu, Moon, Sun, X } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export default function Header({ homePath = "" }: { homePath?: string } = {}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        document.getElementById("studio-menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  const overHero = !homePath && !isScrolled && !mobileMenuOpen;
  const navItems = [
    { label: "Servicios", href: "#servicios" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Por qué nosotros", href: "#porque-nosotros" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header
      className={`studio-header pointer-events-none fixed inset-x-0 top-0 z-50 ${overHero ? "over-hero" : ""}`}
    >
      <motion.div
        data-nosnippet=""
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "studio-header-shell pointer-events-auto mx-auto mt-2 flex w-[calc(100%-1rem)] items-center justify-between px-4 py-3 transition-all duration-500 sm:mt-4 sm:w-[calc(100%-2rem)] sm:px-5",
          isScrolled
            ? "glass-surface md:max-w-5xl"
            : "glass-surface md:max-w-6xl",
        )}
      >
        <Link
          href={`${homePath}#inicio`}
          className="flex items-center"
          aria-label="Inicio"
        >
          <Image
            src="/logo/logo-w.png"
            width={96}
            height={56}
            alt="SC WebStudio"
            className={`h-auto w-20 sm:w-24 ${overHero ? "block" : "hidden dark:block"}`}
            loading="lazy"
          />
          <Image
            src="/logo/logo-b.png"
            width={96}
            height={56}
            alt="SC WebStudio"
            className={`h-auto w-20 sm:w-24 ${overHero ? "hidden" : "block dark:hidden"}`}
            loading="lazy"
          />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-4 md:flex lg:gap-7"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={`${homePath}${item.href}`}
              className="text-sm font-medium tracking-wide text-neutral-700 transition-colors duration-300 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/propuestas/acceso"
            prefetch={false}
            onNavigate={(event) => {
              event.preventDefault();
              window.location.assign("/propuestas/acceso");
            }}
            aria-label="Acceso privado a propuestas"
            title="Propuestas privadas"
            className="glass-button flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 dark:text-neutral-200"
          >
            <LockKeyhole size={17} aria-hidden="true" />
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
            <div
              aria-hidden={!mounted}
              className={cn("glass-surface flex items-center gap-2 rounded-full px-2 py-1.5", !mounted && "invisible")}
            >
              <Sun
                size={13}
                className="text-neutral-600 dark:text-neutral-300"
              />
              <Switch
                checked={mounted && theme === "dark"}
                disabled={!mounted}
                onCheckedChange={(checked) =>
                  setTheme(checked ? "dark" : "light")
                }
                aria-label="Cambiar tema"
              />
              <Moon
                size={13}
                className="text-neutral-600 dark:text-neutral-300"
              />
            </div>
          <Link
            href={`${homePath}#contacto`}
            className="glass-button hidden rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-200 lg:inline-flex"
          >
            ¿Hablamos?
          </Link>
        </div>

        <nav
          aria-label="Accesos móviles"
          className="flex items-center gap-2 md:hidden"
        >
          <Link
            href="/propuestas/acceso"
            prefetch={false}
            onNavigate={(event) => {
              event.preventDefault();
              window.location.assign("/propuestas/acceso");
            }}
            aria-label="Acceso privado a propuestas"
            title="Propuestas privadas"
            className="glass-surface flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 dark:text-neutral-200"
          >
            <LockKeyhole size={18} aria-hidden="true" />
          </Link>
          <button
            type="button"
            id="studio-menu-toggle"
            aria-controls="studio-mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            className="glass-surface rounded-full p-2 text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-200 dark:hover:text-white md:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.div>

      <motion.div
        data-nosnippet=""
        initial={false}
        animate={{
          opacity: mobileMenuOpen ? 1 : 0,
          y: mobileMenuOpen ? 0 : -10,
          pointerEvents: mobileMenuOpen ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        id="studio-mobile-menu"
        aria-hidden={!mobileMenuOpen}
        style={{ visibility: mobileMenuOpen ? "visible" : "hidden" }}
        className="pointer-events-none mx-auto mt-2 w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] md:hidden"
      >
        <div className="glass-surface pointer-events-auto rounded-2xl p-4">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={`${homePath}${item.href}`}
                className="rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-white/50 hover:text-neutral-950 dark:text-neutral-200 dark:hover:bg-white/10 dark:hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`${homePath}#contacto`}
              className="glass-button mt-1 px-3 py-3 text-center text-sm font-medium text-neutral-900 dark:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              Cuéntanos tu idea
            </Link>
          </nav>
        </div>
      </motion.div>
    </header>
  );
}
