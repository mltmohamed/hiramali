import { getPagePath, PAGE_KEYS, type PageKey } from "~/config/pages";
import { useI18n } from "~/i18n/useI18n";

export type NavigationItem = { page: PageKey; label: string; to: string };

/** Liens de navigation de la langue courante, dans l'ordre de config/pages.ts. */
export function useNavigationItems(): NavigationItem[] {
  const { locale, t } = useI18n();
  return PAGE_KEYS.map((page) => ({ page, label: t.common.nav[page], to: getPagePath(page, locale) }));
}
