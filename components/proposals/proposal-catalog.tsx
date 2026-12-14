import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { proposals } from "@/lib/proposals/catalog"

export function ProposalCatalog() {
  return (
    <section className="sc-catalog-grid" aria-label="Propuestas disponibles">
      {proposals.length === 0 && (
        <p>No hay propuestas disponibles en este momento.</p>
      )}
      {proposals.map((p, i) => (
        <article key={p.slug} className="sc-proposal-card">
          <Link href={`/propuestas/${p.slug}`} className="sc-proposal-cover">
            <img
              src={p.cover}
              alt={`Imagen de la propuesta ${p.name}`}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <span>Propuesta {String(i + 1).padStart(2, "0")}</span>
            <div className="sc-proposal-cover-arrow">
              <ArrowUpRight size={21} />
            </div>
          </Link>
          <div className="sc-proposal-content">
            <p className="sc-proposal-category">{p.category}</p>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            <Link className="sc-access-submit" href={`/propuestas/${p.slug}`}>
              Abrir propuesta <ArrowUpRight size={18} />
            </Link>
          </div>
        </article>
      ))}
    </section>
  )
}
