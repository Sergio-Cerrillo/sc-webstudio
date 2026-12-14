import { attributionKeys, type Attribution } from "@/lib/landing-context";
import { z } from "zod";
import { diagnosisObjectives, diagnosisSectors } from "@/lib/commercial";

export const businessPath = "/propuestas/business-suite";
export const stages = {
  nuevo: "Nuevo", contactado: "Contactado", cualificado: "Cualificado",
  propuesta: "Propuesta", ganado: "Ganado", perdido: "Perdido",
} as const;
export const qualifications = {
  pendiente: "Pendiente", encaja: "Encaja", no_encaja: "No encaja",
} as const;
export const leadSectors = diagnosisSectors;
export const leadObjectives = diagnosisObjectives;

export const leadFields = z.object({
  name: z.string().trim().min(1).max(100),
  company: z.string().trim().max(140),
  email: z.string().trim().max(254).email().transform((email) => email.toLowerCase()),
  phone: z.string().trim().max(40).regex(/^[0-9+().\s-]*$/),
  website: z.string().trim().max(500).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
    } catch { return false; }
  }),
  sector: z.union([z.literal(""), z.enum(["hosteleria", "bienestar", "deporte", "otro"])]),
  objective: z.union([z.literal(""), z.enum(["presencia", "ventas", "procesos", "captacion", "personalizado"])]),
  message: z.string().trim().min(10).max(3000),
});
export const intakeFields = leadFields.extend({
  submission: z.string().uuid(),
  consent: z.literal(true),
  trap: z.literal(""),
  attribution: z.object(Object.fromEntries(attributionKeys.map((key) => [key, z.string().trim().max(100).optional()]))),
}).refine((input) => !!input.company && !!input.sector && !!input.objective);

export type Lead = z.infer<typeof leadFields> & {
  id: string;
  source: "manual" | "diagnostico";
  attribution: Attribution;
  stage: keyof typeof stages;
  qualification: keyof typeof qualifications;
  notes: string;
  created_at: string;
  updated_at: string;
};
export type Followup = {
  id: string; lead_id: string; title: string; due_on: string; kind: "seguimiento" | "reunion";
  completed_at: string | null;
  leads: Pick<Lead, "name" | "company">;
};
export type Template = { id: string; title: string; body: string; updated_at: string };
export type Activity = { id: number; lead_id: string; kind: string; detail: string; created_at: string; leads: Pick<Lead, "name" | "company"> };
export type Summary = { stages: Partial<Record<keyof typeof stages, number>>; open: number; late: number };
