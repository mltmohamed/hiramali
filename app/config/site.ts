/**
 * Configuration du site liée au déploiement.
 * Le domaine définitif n'est pas encore connu : il est fourni au build
 * via la variable d'environnement VITE_SITE_URL (voir .env.example).
 */
const FALLBACK_SITE_URL = "http://localhost:5173";

export const SITE_URL = (import.meta.env.VITE_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, "");

/** Construit une URL absolue à partir d'un chemin (« /fr/contact »). */
export function toAbsoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
