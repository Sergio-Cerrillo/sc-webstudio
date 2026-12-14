import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { LockKeyhole } from "lucide-react"
import { SESSION_COOKIE, validSession } from "@/lib/proposals/auth"
import { ProposalCatalog } from "@/components/proposals/proposal-catalog"
import { StudioFrame } from "@/components/proposals/studio-frame"

export default async function Proposals() {
  if (!(await validSession((await cookies()).get(SESSION_COOKIE)?.value)))
    redirect("/propuestas/acceso")
  return (
    <StudioFrame area="proposals">
      <section className="sc-catalog-intro">
        <div>
          <span className="sc-proposals-eyebrow">
            <LockKeyhole size={14} aria-hidden="true" />
            Tus propuestas
          </span>
          <h1>
            Propuestas.
          </h1>
          <p>
            Descubre cada proyecto, recorre sus posibilidades y prueba la
            experiencia.
          </p>
        </div>

      </section>
      <ProposalCatalog />
    </StudioFrame>
  )
}
