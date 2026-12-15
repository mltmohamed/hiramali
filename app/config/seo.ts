import type { Locale } from "../i18n/locales";

/**
 * Visuels SEO servis depuis public/, générés par scripts/seo/build-seo-assets.mjs
 * (npm run seo-assets) : garder ces chemins alignés avec le script.
 */
export const SHARE_IMAGE = {
  paths: { fr: "/og-image-fr.jpg", en: "/og-image-en.jpg" } satisfies Record<Locale, string>,
  width: 1200,
  height: 630,
  type: "image/jpeg",
} as const;

/** Logo désigné à Google (données structurées) : carré, PNG, ≥ 112 px. */
export const LOGO_IMAGE = { path: "/logo-512.png", width: 512, height: 512 } as const;

export const ICONS = {
  ico: "/favicon.ico",
  svg: "/favicon.svg",
  png96: "/favicon-96.png",
  png192: "/icon-192.png",
  appleTouch: "/apple-touch-icon.png",
  manifest: "/site.webmanifest",
} as const;

/** Chemins exclus de l'exploration (API du formulaire). */
export const CRAWL_DISALLOWED_PATHS = ["/api/"] as const;
