import type { MetaDescriptor } from "react-router";
import { COMPANY } from "~/config/company";
import { getPagePath, type PageKey } from "~/config/pages";
import { SHARE_IMAGE } from "~/config/seo";
import { toAbsoluteUrl } from "~/config/site";
import { getDictionary } from "~/i18n/dictionaries";
import { DEFAULT_LOCALE, getLocaleFromPathname, LOCALES, OG_LOCALES } from "~/i18n/locales";

/**
 * Métadonnées SEO complètes d'une page : titre, description, canonical,
 * alternatives hreflang FR/EN (+ x-default), Open Graph / Twitter et image
 * de partage. Le JSON-LD (Schema.org) est ajouté par les routes concernées
 * (voir structuredData.ts).
 */
export function buildPageMeta(page: PageKey, pathname: string): MetaDescriptor[] {
  const locale = getLocaleFromPathname(pathname);
  const dictionary = getDictionary(locale);
  const { title, description } = dictionary.pages[page].meta;
  const shareImageUrl = toAbsoluteUrl(SHARE_IMAGE.paths[locale]);
  const shareImageAlt = dictionary.common.seo.shareImageAlt;
  const canonicalUrl = toAbsoluteUrl(getPagePath(page, locale));

  const alternates: MetaDescriptor[] = LOCALES.map((alternateLocale) => ({
    tagName: "link",
    rel: "alternate",
    hrefLang: alternateLocale,
    href: toAbsoluteUrl(getPagePath(page, alternateLocale)),
  }));

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    ...alternates,
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: toAbsoluteUrl(getPagePath(page, DEFAULT_LOCALE)),
    },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: COMPANY.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonicalUrl },
    { property: "og:locale", content: OG_LOCALES[locale] },
    ...LOCALES.filter((other) => other !== locale).map((other) => ({
      property: "og:locale:alternate",
      content: OG_LOCALES[other],
    })),
    { property: "og:image", content: shareImageUrl },
    { property: "og:image:type", content: SHARE_IMAGE.type },
    { property: "og:image:width", content: String(SHARE_IMAGE.width) },
    { property: "og:image:height", content: String(SHARE_IMAGE.height) },
    { property: "og:image:alt", content: shareImageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: shareImageUrl },
    { name: "twitter:image:alt", content: shareImageAlt },
  ];
}
