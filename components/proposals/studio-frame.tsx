import Link from "next/link"
import Image from "next/image"
import type { ReactNode } from "react"
import { BusinessTheme } from "./business-theme"
import { PrivateLogout } from "./private-controls"
import { studioType } from "@/components/studio-type"
import { businessPath } from "@/lib/business-suite/model"
import "./studio-frame.css"

type Area = "access" | "suite" | "proposals"

export function PrivateHeader({ area, children }: { area: Area; children?: ReactNode }) {
  return (
    <header className="sc-private-header">
      <StudioLogo />
      {area !== "access" && (
        <nav className="sc-private-nav" aria-label="Módulos de SC Business Suite">
          <Link className="editorial-link" href={businessPath} aria-current={area === "suite" ? "page" : undefined}>SC Business Suite</Link>
          <Link className="editorial-link" href={`${businessPath}?vista=propuestas`} aria-current={area === "proposals" ? "page" : undefined}>Propuestas</Link>
        </nav>
      )}
      <div className="sc-private-tools">
        <BusinessTheme />
        {children}
        {area !== "access" && <PrivateLogout className="suite-button" />}
      </div>
    </header>
  )
}

export function StudioFrame({ children, area }: { children: ReactNode; area: "access" | "proposals" }) {
  return (
    <div className={`sc-proposals sc-private-shell ${studioType.variable}`}>
      <a className="skip-link" href="#private-content">Saltar al contenido</a>
      <PrivateHeader area={area} />
      <main id="private-content" className="sc-proposals-main" tabIndex={-1}>{children}</main>
    </div>
  )
}

export function StudioLogo() {
  return (
    <Link href="/" className="sc-proposals-logo" aria-label="SC WebStudio, volver al inicio">
      <Image src="/logo/logo-full-b.png" alt="" width={320} height={90} className="h-auto w-full dark:hidden" />
      <Image src="/logo/logo-full-w.png" alt="" width={320} height={90} className="hidden h-auto w-full dark:block" />
    </Link>
  )
}
