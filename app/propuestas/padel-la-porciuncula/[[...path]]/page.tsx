import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { SESSION_COOKIE, validSession } from "@/lib/proposals/auth"
import { ClubApp } from "../club-app"

export default async function PadelProposal() {
  if (!(await validSession((await cookies()).get(SESSION_COOKIE)?.value)))
    redirect("/propuestas/acceso?next=/propuestas/padel-la-porciuncula")

  return <ClubApp />
}
