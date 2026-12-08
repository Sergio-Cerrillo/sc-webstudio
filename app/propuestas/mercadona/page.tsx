import type { Metadata } from "next"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { SESSION_COOKIE, validSession } from "@/lib/proposals/auth"
import MercadonaExperience from "./mercadona-experience"
import "./mercadona.css"
import "./mercadona-landings.css"

export const metadata: Metadata = {
  title: "Mercadona · Lo bueno de cada día",
  description: "Una cesta que cobra vida. Concepto visual de SC WebStudio.",
}

export default async function MercadonaProposal() {
  if (!(await validSession((await cookies()).get(SESSION_COOKIE)?.value)))
    redirect("/propuestas/acceso?next=/propuestas/mercadona")
  return <MercadonaExperience />
}
