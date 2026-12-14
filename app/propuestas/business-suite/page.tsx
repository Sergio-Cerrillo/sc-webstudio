import { attributionKeys } from "@/lib/landing-context";
import { randomUUID } from "node:crypto";
import { Suspense, useId } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ProposalCatalog } from "@/components/proposals/proposal-catalog";
import { PrivateHeader } from "@/components/proposals/studio-frame";
import { studioType } from "@/components/studio-type";
import {
  businessPath, leadObjectives, leadSectors, qualifications, stages,
  type Activity, type Followup, type Lead, type Summary, type Template,
} from "@/lib/business-suite/model";
import { businessConfigured, businessRequest, isBusinessOwner, privateSession } from "@/lib/business-suite/server";
import { TrafficReport } from "./traffic-panel";
import "./suite.css";

export const metadata: Metadata = { title: { absolute: "SC Business Suite" }, description: "Gestión empresarial y comercial de SC WebStudio." };

const views = {
  resumen: "Resumen ejecutivo", actividad: "Actividad reciente", "clientes-potenciales": "Clientes potenciales",
  pipeline: "Pipeline comercial", seguimientos: "Seguimientos y reuniones", plantillas: "Plantillas comerciales",
} as const;
type View = keyof typeof views;
const statusMessages: Record<string, string> = {
  guardado: "Cambios guardados.", datos: "Revisa los datos del formulario.",
  acceso: "No se pudo verificar el acceso de propietario.", limite: "Demasiados intentos. Espera antes de volver a intentarlo.",
  conflicto: "El registro ha cambiado. Revisa la versión actual y vuelve a intentarlo.",
  error: "No se pudo completar la operación. Inténtalo de nuevo.",
};
const activityLabels: Record<string, string> = {
  alta: "Alta de contacto", etapa: "Cambio de etapa", cualificacion: "Cualificación",
  edicion: "Ficha actualizada", seguimiento: "Actividad programada", completado: "Actividad completada",
};
const dateFormat = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "Europe/Madrid" });
const action = businessPath + "/acciones";
const leadLink = (id: string) => `${businessPath}?vista=clientes-potenciales&id=${id}`;
const stageLabel = (key: string) => Object.hasOwn(stages, key) ? stages[key as keyof typeof stages] : key;
const date = (value: string) => dateFormat.format(new Date(value));

function Select({ label, name, options, value }: { label: string; name: string; options: Record<string, string>; value?: string }) {
  const id = useId();
  return (
    <div className="suite-select">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name} defaultValue={value ?? ""}>
        {Object.entries(options).map(([id, name]) => <option value={id} key={id}>{name}</option>)}
      </select>
    </div>
  );
}

function LeadFields({ lead }: { lead?: Lead }) {
  return (
    <>
      <div className="suite-fields">
        <label>Nombre<input name="name" required maxLength={100} defaultValue={lead?.name} /></label>
        <label>Empresa<input name="company" maxLength={140} defaultValue={lead?.company} /></label>
        <label>Correo<input name="email" type="email" required maxLength={254} defaultValue={lead?.email} /></label>
        <label>Teléfono<input name="phone" type="tel" maxLength={40} defaultValue={lead?.phone} /></label>
        <label>Web o red social<input name="website" type="url" maxLength={500} defaultValue={lead?.website} /></label>
        <Select label="Sector" name="sector" options={{ "": "Sin indicar", ...leadSectors }} value={lead?.sector} />
        <Select label="Objetivo" name="objective" options={{ "": "Sin indicar", ...leadObjectives }} value={lead?.objective} />
      </div>
      <label>Necesidad del negocio<textarea name="message" rows={4} required minLength={10} maxLength={3000} defaultValue={lead?.message} /></label>
    </>
  );
}

function ActivityList({ items }: { items: Activity[] }) {
  if (!items.length) return <p>Aún no hay actividad registrada.</p>;
  return <ul className="suite-list">{items.map((item) => (
    <li key={item.id}>
      <div><Link href={leadLink(item.lead_id)}>{item.leads.company || item.leads.name}</Link>
        <p>{activityLabels[item.kind] ?? item.kind}{item.kind === "etapa" && ` · ${stageLabel(item.detail)}`}</p>
      </div>
      <time dateTime={item.created_at}>{date(item.created_at)}</time>
    </li>
  ))}</ul>;
}

function FollowupList({ items }: { items: Followup[] }) {
  if (!items.length) return <p>No hay actividades en esta vista.</p>;
  return <ul className="suite-list">{items.map((item) => (
    <li key={item.id}>
      <div>
        <strong>{item.title}</strong>
        <p><Link href={leadLink(item.lead_id)}>{item.leads.company || item.leads.name}</Link> · {item.kind === "reunion" ? "Reunión" : "Seguimiento"} · <time dateTime={item.due_on}>{date(item.due_on)}</time></p>
      </div>
      {item.completed_at ? <span>Completado</span> : (
        <form action={action} method="post">
          <input type="hidden" name="intent" value="followup-complete" />
          <input type="hidden" name="view" value="seguimientos" />
          <input type="hidden" name="id" value={item.id} />
          <button className="suite-button">Completar</button>
        </form>
      )}
    </li>
  ))}</ul>;
}

function LeadEditor({ lead, followups }: { lead: Lead; followups: Followup[] }) {
  return <>
    <p><Link href={`${businessPath}?vista=clientes-potenciales`}>Volver a clientes potenciales</Link></p>
    <section className="suite-panel">
      <h2>{lead.company || lead.name}</h2>
      <p>{lead.source === "diagnostico" ? "Diagnóstico web" : "Alta manual"} · {date(lead.created_at)}</p>
      {attributionKeys.some((key) => lead.attribution[key]) && (
        <dl className="suite-fields">
          {attributionKeys.filter((key) => lead.attribution[key]).map((key) => <div key={key}><dt>{key}</dt><dd>{lead.attribution[key]}</dd></div>)}
        </dl>
      )}
      <form className="suite-form" action={action} method="post">
        <input type="hidden" name="intent" value="lead-update" />
        <input type="hidden" name="view" value="clientes-potenciales" />
        <input type="hidden" name="id" value={lead.id} />
        <input type="hidden" name="revision" value={lead.updated_at} />
        <LeadFields lead={lead} />
        <div className="suite-fields">
          <Select label="Etapa" name="stage" options={stages} value={lead.stage} />
          <Select label="Cualificación" name="qualification" options={qualifications} value={lead.qualification} />
        </div>
        <label>Notas internas<textarea name="notes" rows={4} maxLength={3000} defaultValue={lead.notes} /></label>
        <button className="suite-button suite-primary">Guardar ficha</button>
      </form>
    </section>
    <section className="suite-panel">
      <h2>Programar una actividad</h2>
      <form className="suite-form" action={action} method="post">
        <input type="hidden" name="intent" value="followup-new" />
        <input type="hidden" name="view" value="clientes-potenciales" />
        <input type="hidden" name="lead_id" value={lead.id} />
        <input type="hidden" name="submission" value={randomUUID()} />
        <div className="suite-fields">
          <Select label="Tipo" name="kind" options={{ seguimiento: "Seguimiento", reunion: "Reunión" }} value="seguimiento" />
          <label>Tarea o reunión<input name="title" required maxLength={160} /></label>
          <label>Fecha<input type="date" name="due_on" required /></label>
        </div>
        <button className="suite-button suite-primary">Registrar actividad</button>
      </form>
      <FollowupList items={followups} />
    </section>
  </>;
}

function TemplateEditor({ template }: { template?: Template }) {
  return <form className="suite-form" action={action} method="post">
    <input type="hidden" name="intent" value="template-save" />
    <input type="hidden" name="view" value="plantillas" />
    {!template && <input type="hidden" name="submission" value={randomUUID()} />}
    {template && <><input type="hidden" name="id" value={template.id} /><input type="hidden" name="revision" value={template.updated_at} /></>}
    <label>Nombre<input name="title" required maxLength={120} defaultValue={template?.title} /></label>
    <label>Mensaje<textarea name="body" required rows={5} maxLength={3000} defaultValue={template?.body} /></label>
    <button className="suite-button">{template ? "Guardar plantilla" : "Crear plantilla"}</button>
  </form>;
}

const pageSize = 25;
function Pagination({ view, page, more, filter }: { view: View; page: number; more: boolean; filter?: [string, string] }) {
  const href = (value: number) => {
    const params = new URLSearchParams({ vista: view, pagina: String(value) });
    if (filter) params.set(...filter);
    return `${businessPath}?${params}`;
  };
  return <nav className="suite-actions" aria-label="Paginación">
    {page > 1 && <Link href={href(page - 1)}>Anterior</Link>}
    <span>Página {page}</span>
    {more && <Link href={href(page + 1)}>Siguiente</Link>}
  </nav>;
}

async function viewContents(view: View, params: Record<string, string | string[] | undefined>, token: string) {
  const page = typeof params.pagina === "string" && /^[1-9]\d{0,5}$/.test(params.pagina) ? Number(params.pagina) : 1;
  const paging = `limit=${pageSize + 1}&offset=${(page - 1) * pageSize}`;
  const api = <T,>(query: string) => businessRequest<T>(`/rest/v1/${query}`, token);
  const recent = "activity?select=*,leads(name,company)&order=created_at.desc,id.desc";

  if (view === "resumen") {
    const [summary, items] = await Promise.all([
      api<Summary>("rpc/summary"), api<Activity[]>(recent + "&limit=8"),
    ]);
    const metrics = [
      ["Nuevos", summary.stages.nuevo ?? 0], ["En propuesta", summary.stages.propuesta ?? 0],
      ["Ganados", summary.stages.ganado ?? 0], ["Actividades pendientes", summary.open],
      ["Vencidas", summary.late],
    ] as const;
    return <><dl className="suite-metrics">{metrics.map(([label, count]) => <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}</dl>
      <section className="suite-panel" aria-labelledby="suite-traffic-title">
        <h2 id="suite-traffic-title">Tráfico web</h2>
        <p>Google Analytics 4 · Últimos 30 días completos</p>
        <Suspense fallback={<p role="status">Consultando tráfico…</p>}>
          <TrafficReport />
        </Suspense>
      </section>
      <section className="suite-panel"><h2>Últimos movimientos</h2><ActivityList items={items} /></section></>;
  }
  if (view === "actividad") {
    const items = await api<Activity[]>(`${recent}&${paging}`);
    return <section className="suite-panel"><ActivityList items={items.slice(0, pageSize)} /><Pagination view={view} page={page} more={items.length > pageSize} /></section>;
  }
  if (view === "plantillas") {
    const items = await api<Template[]>(`templates?order=updated_at.desc,id&${paging}`);
    return <section className="suite-panel">
      <details className="suite-disclosure"><summary>Nueva plantilla</summary><TemplateEditor /></details>
      <p>Abre una plantilla para editarla o copiar el texto y utilizarlo en tu canal comercial.</p>
      {items.slice(0, pageSize).map((template) => <details className="suite-disclosure" key={template.id}><summary>{template.title}</summary><TemplateEditor template={template} /></details>)}
      <Pagination view={view} page={page} more={items.length > pageSize} />
    </section>;
  }
  if (view === "seguimientos") {
    const completed = params.completados === "si";
    const items = await api<Followup[]>(`followups?select=*,leads(name,company)&completed_at=${completed ? "not.is.null&order=completed_at.desc,id" : "is.null&order=due_on.asc,id"}&${paging}`);
    return <section className="suite-panel">
      <p><Link href={`${businessPath}?vista=seguimientos${completed ? "" : "&completados=si"}`}>{completed ? "Ver pendientes" : "Ver completados"}</Link></p>
      <p>Para programar una actividad, abre primero la ficha de un cliente potencial.</p>
      <FollowupList items={items.slice(0, pageSize)} />
      <Pagination view={view} page={page} more={items.length > pageSize} filter={completed ? ["completados", "si"] : undefined} />
    </section>;
  }
  if (view === "clientes-potenciales" && typeof params.id === "string" && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(params.id)) {
    const [leads, followups] = await Promise.all([
      api<Lead[]>(`leads?id=eq.${params.id}&limit=1`),
      api<Followup[]>(`followups?select=*,leads(name,company)&lead_id=eq.${params.id}&order=due_on.desc,id&limit=10`),
    ]);
    return leads[0] ? <LeadEditor lead={leads[0]} followups={followups} /> : <p role="status">No se encontró la ficha. <Link href={`${businessPath}?vista=clientes-potenciales`}>Volver al listado</Link></p>;
  }
  const stage = typeof params.etapa === "string" && Object.hasOwn(stages, params.etapa) ? params.etapa as keyof typeof stages : "nuevo";
  const pipeline = view === "pipeline";
  const [leads, summary] = await Promise.all([
    api<Lead[]>(`leads?order=created_at.desc,id&${paging}${pipeline ? `&stage=eq.${stage}` : ""}`),
    pipeline ? api<Summary>("rpc/summary") : Promise.resolve(undefined),
  ]);
  return <section className="suite-panel">
    {pipeline ? <nav className="suite-stage-nav" aria-label="Etapas comerciales">
      {Object.entries(stages).map(([key, title]) => <Link key={key} aria-current={key === stage ? "page" : undefined} href={`${businessPath}?vista=pipeline&etapa=${key}`}>{title} <span>{summary?.stages[key as keyof typeof stages] ?? 0}</span></Link>)}
    </nav> : <details className="suite-disclosure"><summary>Nuevo cliente potencial</summary>
      <form className="suite-form" action={action} method="post">
        <input type="hidden" name="intent" value="lead-new" /><input type="hidden" name="view" value={view} />
        <input type="hidden" name="submission" value={randomUUID()} />
        <LeadFields /><button className="suite-button suite-primary">Crear ficha</button>
      </form>
    </details>}
    {!leads.length && <p>No hay clientes potenciales en esta vista.</p>}
    <ul className="suite-list">
      {leads.slice(0, pageSize).map((lead) => <li key={lead.id}>
        <div><Link href={leadLink(lead.id)}>{lead.company || lead.name}</Link><p>{lead.company ? `${lead.name} · ` : ""}{stages[lead.stage]} · {qualifications[lead.qualification]} · {date(lead.created_at)}</p></div>
        {pipeline && <form className="suite-actions" action={action} method="post">
          <input type="hidden" name="intent" value="stage-update" /><input type="hidden" name="view" value="pipeline" />
          <input type="hidden" name="id" value={lead.id} /><input type="hidden" name="revision" value={lead.updated_at} />
          <Select label={`Etapa de ${lead.company || lead.name}`} name="stage" options={stages} value={lead.stage} />
          <button className="suite-button">Mover</button>
        </form>}
      </li>)}
    </ul>
    <Pagination view={view} page={page} more={leads.length > pageSize} filter={pipeline ? ["etapa", stage] : undefined} />
  </section>;
}

export default async function BusinessSuite({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const session = await privateSession();
  if (!session) redirect(`/propuestas/acceso?next=${encodeURIComponent(businessPath)}`);
  const params = await searchParams;
  if (params.vista === "propuestas") {
    return (
      <div className={`suite sc-private-shell ${studioType.variable}`}>
        <a className="skip-link" href="#suite-main">Saltar al contenido</a>
        <PrivateHeader area="proposals" />
        <main id="suite-main" className="suite-layout" tabIndex={-1}>
          <div>
            <p className="suite-brand">SC Business Suite</p>
            <h1>Propuestas</h1>
            <p>Explora los proyectos y sus demostraciones privadas.</p>
          </div>
          <ProposalCatalog />
        </main>
      </div>
    );
  }
  const view = typeof params.vista === "string" && Object.hasOwn(views, params.vista) ? params.vista as View : "resumen";
  const status = typeof params.estado === "string" && Object.hasOwn(statusMessages, params.estado) ? statusMessages[params.estado] : undefined;
  const configured = businessConfigured();
  let owner = false;
  let content: React.ReactNode;
  let unavailable = false;
  try {
    owner = configured && await isBusinessOwner(session.token);
    if (owner && session.token) content = await viewContents(view, params, session.token);
  } catch { unavailable = true; }
  const nav = (name: View) => <Link aria-current={view === name ? "page" : undefined} href={name === "resumen" ? businessPath : `${businessPath}?vista=${name}`}>{views[name]}</Link>;
  return <div className={`suite sc-private-shell ${studioType.variable}`}>
    <a className="skip-link" href="#suite-main">Saltar al contenido</a>
    <PrivateHeader area="suite">
      {owner && <form action={action} method="post"><input type="hidden" name="intent" value="salir" /><button className="suite-button">Cerrar sesión de gestión</button></form>}
    </PrivateHeader>
    <div className={owner ? "suite-layout suite-with-nav" : "suite-layout"}>
      {owner && <nav className="suite-nav" aria-label="Gestión">
        <p>General</p>{nav("resumen")}{nav("actividad")}
        <p>Comercial</p>{nav("clientes-potenciales")}{nav("pipeline")}{nav("seguimientos")}{nav("plantillas")}
        <p>Negocio</p><Link href={`${businessPath}?vista=propuestas`}>Propuestas</Link>
      </nav>}
      <main id="suite-main" tabIndex={-1}>
        <p className="suite-brand">SC Business Suite</p>
        <h1>{owner ? views[view] : "Gestión empresarial y comercial de SC WebStudio"}</h1>
        {status && <p role="status">{status}</p>}
        {unavailable && <p role="alert">La conexión con Business Suite no está disponible. Vuelve a intentarlo más tarde.</p>}
        {!configured && <p>El acceso de gestión requiere la configuración de Supabase por parte del propietario.</p>}
        {configured && !owner && !unavailable && <section className="suite-panel suite-login">
          <h2>Acceso de propietario</h2>
          <form action={action} method="post" className="suite-form">
            <input type="hidden" name="intent" value="entrar" />
            <label>Correo<input type="email" name="email" required maxLength={254} autoComplete="username" /></label>
            <label>Contraseña<input type="password" name="password" required maxLength={512} autoComplete="current-password" /></label>
            <button className="suite-button suite-primary">Entrar en gestión</button>
          </form>
        </section>}
        {content}
      </main>
    </div>
  </div>;
}
