import type { Metadata } from "next"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { SESSION_COOKIE, validSession } from "@/lib/proposals/auth"
import ScrollToFly from "./scroll-to-fly"
import "./ryanair.css"

export const metadata: Metadata = {
  title: "Ryanair · Scroll to Fly",
  description: "Landing conceptual de Ryanair. Propuesta visual de SC WebStudio.",
}

export default async function RyanairProposal() {
  if (!(await validSession((await cookies()).get(SESSION_COOKIE)?.value)))
    redirect("/propuestas/acceso?next=/propuestas/ryanair")
  return <ScrollToFly />
}
