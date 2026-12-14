export function contactDraft(
  data: { name: string; email: string; message: string; sector?: string; objective?: string; attribution?: Record<string, string | undefined> },
  subject = "Hablemos de mi proyecto",
) {
  const details = [`Nombre: ${data.name.trim()}`, `Email: ${data.email.trim()}`];
  if (data.sector) details.push(`Sector: ${data.sector}`);
  if (data.objective) details.push(`Objetivo: ${data.objective}`);
  const attribution = Object.entries(data.attribution ?? {}).filter(([, value]) => value);
  if (attribution.length) details.push(`Origen: ${attribution.map(([key, value]) => `${key}=${value}`).join(" · ")}`);
  const body = `${details.join("\n")}\n\n${data.message.trim()}`;
  return `mailto:info@scwebstudio.tech?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
