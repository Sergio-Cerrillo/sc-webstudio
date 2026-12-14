import { normalizeAttribution } from "@/lib/landing-context";
import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { intakeFields, leadFields } from "@/lib/business-suite/model";
import { boundedBody, BusinessError, businessRequest, intakeConfig } from "@/lib/business-suite/server";

const json = (status: number, message: string) => NextResponse.json({ message }, {
  status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
});

export async function POST(request: Request) {
  const config = intakeConfig();
  if (!config) return json(503, "El formulario online no está disponible. Puedes escribirnos por correo.");
  if (request.headers.get("origin") !== config.origin) return json(403, "Origen no permitido.");
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return json(415, "Formato no permitido.");
  try {
    const data = intakeFields.safeParse(JSON.parse(await boundedBody(request, 18000)));
    if (!data.success) return json(422, "Revisa los datos obligatorios y la información de privacidad.");
    const { submission, attribution, consent } = data.data;
    const lead = leadFields.parse(data.data);
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 100) || "unknown";
    const bucket = createHmac("sha256", config.secret).update(ip).digest("hex");
    const result = await businessRequest<string>("/rest/v1/rpc/accept_lead", undefined, {
      method: "POST",
      body: JSON.stringify({
        secret: config.secret, client_bucket: bucket, submission,
        input: { ...lead, attribution: normalizeAttribution(attribution), privacy_version: config.privacyVersion, consent },
      }),
    });
    if (result === "accepted") return json(201, "Hemos recibido tu solicitud de diagnóstico.");
    if (result === "limited") return json(429, "Hay demasiadas solicitudes. Inténtalo más tarde o escríbenos por correo.");
    if (result === "invalid") return json(422, "Revisa la información e inténtalo de nuevo.");
  } catch (error) {
    if (error instanceof SyntaxError) return json(400, "Solicitud no válida.");
    if (error instanceof BusinessError && error.status === 413) return json(413, "La solicitud es demasiado grande.");
  }
  return json(503, "No hemos podido guardar tu solicitud. Inténtalo de nuevo o escríbenos por correo.");
}
