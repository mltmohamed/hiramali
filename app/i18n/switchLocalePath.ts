import { findPageByPathname, getPagePath } from "~/config/pages";
import type { Locale } from "./locales";

/**
 * Chemin équivalent de la page courante dans une autre langue
 * (« /fr/a-propos » → « /en/about »). Utilisé par le sélecteur de langue.
 * Si la page n'est pas reconnue, renvoie l'accueil de la langue cible.
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const page = findPageByPathname(pathname) ?? "home";
  return getPagePath(page, targetLocale);
}
