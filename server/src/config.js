/** Configuration lue depuis l'environnement. L'API refuse de démarrer si le SMTP est incomplet. */
const REQUIRED = ["SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD"];

export function loadConfig(env = process.env) {
  const missing = REQUIRED.filter((name) => !env[name]);
  if (missing.length) throw new Error(`Variables manquantes : ${missing.join(", ")}`);
  const port = Number(env.SMTP_PORT || 465);

  return {
    port: Number(env.API_PORT || 3001),
    /** true derrière Nginx : l'adresse du visiteur est lue dans X-Real-IP. */
    trustProxy: env.TRUST_PROXY === "true",
    mail: {
      transport: {
        host: env.SMTP_HOST,
        port,
        secure: port === 465,
        // Chiffrement obligatoire hors port 465, sauf serveur de test local.
        requireTLS: port !== 465 && env.SMTP_ALLOW_INSECURE !== "true",
        auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
      },
      from: env.SMTP_FROM || env.SMTP_USER,
      to: env.CONTACT_TO || "nsissoko@infoshiracommali.com",
    },
  };
}
