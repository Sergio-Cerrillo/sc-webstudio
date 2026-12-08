import type { Metadata } from "next"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { SESSION_COOKIE, validSession } from "@/lib/proposals/auth"
import { JourneyExperience } from "./journey-experience"
import "./renfe.css"

export const metadata: Metadata = {
  title: "Renfe · España en movimiento",
  description: "Un viaje cinematográfico por España. Concepto de rediseño independiente de SC WebStudio.",
}

export default async function RenfeProposal() {
  if (!(await validSession((await cookies()).get(SESSION_COOKIE)?.value)))
    redirect("/propuestas/acceso?next=/propuestas/renfe")

  return <JourneyExperience />
}
