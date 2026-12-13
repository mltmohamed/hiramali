import type { Locale } from "../i18n/locales";

/**
 * Carte des pages du site et de leurs URLs localisées.
 * Source unique utilisée par le routage, la navigation, le sélecteur
 * de langue, les balises hreflang et le sitemap.
 *
 * NB : ce fichier est aussi lu par `app/routes.ts` au moment du build,
 * il ne doit donc utiliser que des imports relatifs.
 */
export const PAGE_KEYS = ["home", "about", "activities", "values", "contact"] as const;

export type PageKey = (typeof PAGE_KEYS)[number];

/** Segment d'URL de chaque page, par langue (chaîne vide = page d'accueil). */
export const PAGE_SLUGS: Record<PageKey, Record<Locale, string>> = {
  home: { fr: "", en: "" },
  about: { fr: "a-propos", en: "about" },
  activities: { fr: "activites", en: "activities" },
  values: { fr: "valeurs", en: "values" },
  contact: { fr: "contact", en: "contact" },
};

/** Fichier de module de route associé à chaque page. */
export const PAGE_ROUTE_FILES: Record<PageKey, string> = {
  home: "routes/home.tsx",
  about: "routes/about.tsx",
  activities: "routes/activities.tsx",
  values: "routes/values.tsx",
  contact: "routes/contact.tsx",
};

/** Chemin absolu d'une page dans une langue : « /fr/a-propos ». Toujours avec « / » final pour l'accueil. */
export function getPagePath(page: PageKey, locale: Locale): string {
  const slug = PAGE_SLUGS[page][locale];
  return slug ? `/${locale}/${slug}` : `/${locale}/`;
}

/** Retrouve la page correspondant à un chemin, quelle que soit la langue. */
export function findPageByPathname(pathname: string): PageKey | undefined {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  for (const page of PAGE_KEYS) {
    for (const locale of Object.keys(PAGE_SLUGS[page]) as Locale[]) {
      if (getPagePath(page, locale).replace(/\/+$/, "") === normalized) return page;
    }
  }
  return undefined;
}
