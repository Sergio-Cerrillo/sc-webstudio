import type { Metadata } from "next"
import "./studio-proposals.css"

export const metadata: Metadata = {
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
  title: {
    default: "Propuestas privadas · SC WebStudio",
    template: "%s · Propuestas",
  },
  description: "Presentación privada de propuestas. Entorno de demostración.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
}

export default function ProposalsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
