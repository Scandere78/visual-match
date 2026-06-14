import { site } from "@/data/site";

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

/** Construit un lien mailto pré-rempli (site vitrine, pas de backend). */
export function buildMailto(data: ContactPayload): string {
  const subject = `[Visual Match] ${data.subject || "Contact"}`;
  const body = [
    `Nom : ${data.name}`,
    `Email : ${data.email}`,
    data.phone ? `Téléphone : ${data.phone}` : null,
    `Objet : ${data.subject}`,
    "",
    data.message,
  ]
    .filter(Boolean)
    .join("\n");

  return `mailto:${site.contactEmail}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
