import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { DemoDataProvider } from "./demo-data-provider"
import "./padel.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })

export const metadata: Metadata = {
  title: "Pádel Indoor La Porciúncula",
  description: "Propuesta de web y áreas de gestión para el club de pádel, tenis y academia de Mallorca.",
}

export default function PadelLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoDataProvider>
      <div className={`padel-proposal ${geist.variable}`}>
        <div className="padel-experience">{children}</div>
      </div>
    </DemoDataProvider>
  )
}
