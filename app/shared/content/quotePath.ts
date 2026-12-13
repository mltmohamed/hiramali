import type { ContactActivity } from "../../../contract/contact";
import { getPagePath } from "~/config/pages";
import type { Locale } from "~/i18n/locales";

/** Lien vers le formulaire, prérempli pour une demande de devis. */
export function getQuotePath(locale: Locale, activity?: ContactActivity): string {
  const query = new URLSearchParams({ quote: "1", ...(activity && { activity }) });
  return `${getPagePath("contact", locale)}?${query}`;
}
