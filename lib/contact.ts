export function contactDraft(data: {
  name: string;
  email: string;
  message: string;
}) {
  const body = `Nombre: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}`;
  return `mailto:info@scwebstudio.tech?subject=${encodeURIComponent("Hablemos de mi proyecto")}&body=${encodeURIComponent(body)}`;
}
