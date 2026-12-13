import { createServer } from "node:http";
import { CONTACT_FIELDS, HONEYPOT_FIELD, validateContact } from "../../contract/contact.js";
import { createRateLimiter } from "./rateLimit.js";

const MAX_BODY_BYTES = 20_000;

function reply(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) return { status: 413 };
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    return data && typeof data === "object" ? { data } : { status: 400 };
  } catch {
    return { status: 400 };
  }
}

/** API du formulaire de contact. `sendMail` est injecté pour pouvoir être testé. */
export function createApp({ sendMail, trustProxy = false, isAllowed = createRateLimiter(), logger = console }) {
  return createServer(async (request, response) => {
    if (request.url === "/api/health") return reply(response, 200, { ok: true });
    if (request.url !== "/api/contact") return reply(response, 404, { ok: false });
    if (request.method !== "POST") return reply(response, 405, { ok: false });
    // JSON exigé : empêche l'envoi depuis un formulaire hébergé sur un autre site.
    if (!request.headers["content-type"]?.startsWith("application/json")) return reply(response, 415, { ok: false });

    const address = (trustProxy && request.headers["x-real-ip"]) || request.socket.remoteAddress;
    if (!isAllowed(address)) return reply(response, 429, { ok: false, error: "rateLimited" });

    const { data, status } = await readJson(request);
    if (!data) return reply(response, status, { ok: false });
    // Robot : réponse neutre, rien n'est envoyé.
    if (data[HONEYPOT_FIELD]) return reply(response, 200, { ok: true });

    const errors = validateContact(data);
    if (Object.keys(errors).length) return reply(response, 422, { ok: false, errors });

    const values = Object.fromEntries(Object.keys(CONTACT_FIELDS).map((field) => [field, String(data[field] ?? "").trim()]));
    try {
      await sendMail({ ...values, locale: data.locale === "en" ? "en" : "fr" });
      return reply(response, 200, { ok: true });
    } catch (error) {
      // Le contenu du message n'est pas journalisé (données personnelles).
      logger.error("Échec d'envoi SMTP :", error.code ?? error.message);
      return reply(response, 502, { ok: false, error: "delivery" });
    }
  });
}
