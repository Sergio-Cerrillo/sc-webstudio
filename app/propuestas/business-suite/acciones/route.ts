import { NextResponse } from "next/server";
import { z } from "zod";
import { businessPath, leadFields, stages } from "@/lib/business-suite/model";
import {
  boundedBody, BusinessError, businessCookie, businessCookieOptions, businessRequest,
  isBusinessOwner, privateSession, signedToken,
} from "@/lib/business-suite/server";
import { proposalOrigin } from "@/lib/proposals/auth";
import { allowLogin } from "@/lib/proposals/rate-limit";

const idField = z.string().uuid();
const deduplicate = { Prefer: "resolution=ignore-duplicates,return=minimal" };
const revisionField = z.string().datetime({ offset: true });
const followupFields = z.object({
  lead_id: idField,
  kind: z.enum(["seguimiento", "reunion"]),
  title: z.string().trim().min(1).max(160),
  due_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
    const date = new Date(value);
    return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
  }),
});
const templateFields = z.object({ title: z.string().trim().min(1).max(120), body: z.string().trim().min(1).max(3000) });

export async function POST(request: Request) {
  const session = await privateSession();
  if (!session) return new NextResponse("Sin sesión", { status: 401 });
  const origin = proposalOrigin(request.url, request.headers);
  if (request.headers.get("origin") !== origin) return new NextResponse("Origen no permitido", { status: 403 });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded")
    return new NextResponse("Formato no permitido", { status: 415 });

  let view = "";
  let leadId: string | undefined;
  const go = (status?: string) => {
    const url = new URL(businessPath, origin);
    if (view) url.searchParams.set("vista", view);
    if (leadId) url.searchParams.set("id", leadId);
    if (status) url.searchParams.set("estado", status);
    return NextResponse.redirect(url, { status: 303, headers: { "Cache-Control": "private, no-store" } });
  };
  try {
    const fields = Object.fromEntries(new URLSearchParams(await boundedBody(request, 18000)));
    view = ["clientes-potenciales","pipeline","seguimientos","plantillas","actividad"].includes(fields.view) ? fields.view : "";
    if (fields.intent === "salir") {
      const response = go();
      response.cookies.set(businessCookie, "", { ...businessCookieOptions, maxAge: 0 });
      return response;
    }
    if (fields.intent === "entrar") {
      const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 100) || "unknown";
      if (!(await allowLogin(`suite:${ip}`))) return go("limite");
      const credentials = z.object({ email: z.string().trim().email().max(254), password: z.string().min(1).max(512) }).parse(fields);
      let auth: { access_token?: string; expires_in?: number };
      try {
        auth = await businessRequest("/auth/v1/token?grant_type=password", undefined, {
          method: "POST", body: JSON.stringify(credentials),
        });
      } catch (error) {
        if (error instanceof BusinessError && [400, 401, 403].includes(error.status)) return go("acceso");
        throw error;
      }
      if (!signedToken(auth.access_token) || !(await isBusinessOwner(auth.access_token))) return go("acceso");
      const response = go();
      const expires = typeof auth.expires_in === "number" && Number.isFinite(auth.expires_in) ? auth.expires_in : 900;
      response.cookies.set(businessCookie, `${session.binding}.${auth.access_token}`, { ...businessCookieOptions, maxAge: Math.max(1, Math.min(3600, expires)) });
      return response;
    }
    if (!(await isBusinessOwner(session.token))) return go("acceso");

    if (fields.intent === "lead-new") {
      const lead = leadFields.parse(fields);
      leadId = idField.parse(fields.submission);
      await businessRequest("/rest/v1/leads?on_conflict=id", session.token, {
        method: "POST", headers: deduplicate,
        body: JSON.stringify({ ...lead, id: leadId, source: "manual" }),
      });
      view = "clientes-potenciales";
    } else if (fields.intent === "lead-update" || fields.intent === "stage-update") {
      leadId = idField.parse(fields.id);
      const revision = revisionField.parse(fields.revision);
      const stage = z.enum(Object.keys(stages) as [keyof typeof stages, ...(keyof typeof stages)[]]).parse(fields.stage);
      let values: Record<string, string> = { stage };
      if (fields.intent === "lead-update") {
        values = {
          ...leadFields.parse(fields), stage,
          qualification: z.enum(["pendiente", "encaja", "no_encaja"]).parse(fields.qualification),
          notes: z.string().trim().max(3000).parse(fields.notes),
        };
      }
      const updated = await businessRequest<{ id: string }[]>(`/rest/v1/leads?select=id&id=eq.${leadId}&updated_at=eq.${encodeURIComponent(revision)}`, session.token, {
        method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(values),
      });
      if (!updated.length) return go("conflicto");
      if (view === "pipeline") leadId = undefined;
    } else if (fields.intent === "followup-new") {
      const followup = followupFields.parse(fields);
      leadId = view === "clientes-potenciales" ? followup.lead_id : undefined;
      // The form stores a calendar date, not an appointment time.
      await businessRequest("/rest/v1/followups?on_conflict=id", session.token, {
        method: "POST", headers: deduplicate,
        body: JSON.stringify({ ...followup, id: idField.parse(fields.submission) }),
      });
    } else if (fields.intent === "followup-complete") {
      const id = idField.parse(fields.id);
      const updated = await businessRequest<{ id: string }[]>(`/rest/v1/followups?select=id&id=eq.${id}&completed_at=is.null`, session.token, {
        method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify({ completed_at: new Date().toISOString() }),
      });
      if (!updated.length) return go("conflicto");
    } else if (fields.intent === "template-save") {
      const template = templateFields.parse(fields);
      const templateId = fields.id ? idField.parse(fields.id) : undefined;
      if (templateId) {
        const revision = encodeURIComponent(revisionField.parse(fields.revision));
        const updated = await businessRequest<{ id: string }[]>(`/rest/v1/templates?select=id&id=eq.${templateId}&updated_at=eq.${revision}`, session.token, {
          method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(template),
        });
        if (!updated.length) return go("conflicto");
      } else {
        await businessRequest("/rest/v1/templates?on_conflict=id", session.token, {
          method: "POST", headers: deduplicate,
          body: JSON.stringify({ ...template, id: idField.parse(fields.submission) }),
        });
      }

    } else {
      return new NextResponse("Operación desconocida", { status: 400 });
    }
    return go("guardado");
  } catch (error) {
    if (error instanceof z.ZodError) return go("datos");
    if (error instanceof BusinessError && error.status === 413) return go("datos");
    return go("error");
  }
}
