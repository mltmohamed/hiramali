import { getPagePath, PAGE_KEYS, type PageKey } from "~/config/pages";
import { toAbsoluteUrl } from "~/config/site";
import { DEFAULT_LOCALE, LOCALES } from "~/i18n/locales";

/**
 * sitemap.xml : toutes les pages dans chaque langue, chacune avec ses
 * alternatives hreflang (format recommandé par Google pour les sites multilingues).
 */
function alternateLinks(page: PageKey): string {
  const links = LOCALES.map(
    (locale) =>
      `<xhtml:link rel="alternate" hreflang="${locale}" href="${toAbsoluteUrl(getPagePath(page, locale))}"/>`,
  );
  links.push(
    `<xhtml:link rel="alternate" hreflang="x-default" href="${toAbsoluteUrl(getPagePath(page, DEFAULT_LOCALE))}"/>`,
  );
  return links.join("");
}

export function buildSitemapXml(): string {
  const entries = PAGE_KEYS.flatMap((page) =>
    LOCALES.map(
      (locale) => `  <url><loc>${toAbsoluteUrl(getPagePath(page, locale))}</loc>${alternateLinks(page)}</url>`,
    ),
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}
