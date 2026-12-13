import { useLocation } from "react-router";
import { getDictionary } from "./dictionaries";
import { getLocaleFromPathname } from "./locales";

/**
 * Langue courante + dictionnaire associé.
 * La langue est portée par l'URL (/fr/…, /en/…) : pas d'état global,
 * le rendu pré-généré et le rendu navigateur sont toujours identiques.
 */
export function useI18n() {
  const { pathname } = useLocation();
  const locale = getLocaleFromPathname(pathname);
  return { locale, t: getDictionary(locale) };
}
