import { HONEYPOT_FIELD, type ContactValues } from "../../../contract/contact";

export type SendResult = "success" | "rateLimited" | "failure";

/** Envoie la demande à l'API. « success » uniquement si le serveur confirme l'envoi. */
export async function sendContactRequest(values: ContactValues, honeypot: string, locale: string): Promise<SendResult> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, locale, [HONEYPOT_FIELD]: honeypot }),
      signal: AbortSignal.timeout(20_000),
    });
    if (response.status === 429) return "rateLimited";
    const body = (await response.json()) as { ok?: boolean };
    return response.ok && body.ok === true ? "success" : "failure";
  } catch {
    return "failure";
  }
}
