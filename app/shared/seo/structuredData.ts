import type { MetaDescriptor } from "react-router";
import { COMPANY } from "~/config/company";
import { getPagePath } from "~/config/pages";
import { LOGO_IMAGE, SHARE_IMAGE } from "~/config/seo";
import { SITE_URL, toAbsoluteUrl } from "~/config/site";
import { getDictionary } from "~/i18n/dictionaries";
import { DEFAULT_LOCALE, type Locale } from "~/i18n/locales";

/**
 * Données structurées Schema.org (JSON-LD) décrivant l'entreprise à Google :
 * nom, site, logo, coordonnées et zone desservie. Uniquement des informations
 * vérifiées (config/company.ts) : aucune adresse précise n'est inventée.
 */
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function buildOrganization(locale: Locale) {
  const dictionary = getDictionary(locale);

  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: COMPANY.name,
    url: toAbsoluteUrl(getPagePath("home", DEFAULT_LOCALE)),
    logo: {
      "@type": "ImageObject",
      url: toAbsoluteUrl(LOGO_IMAGE.path),
      width: LOGO_IMAGE.width,
      height: LOGO_IMAGE.height,
    },
    image: toAbsoluteUrl(SHARE_IMAGE.paths[locale]),
    description: dictionary.pages.home.meta.description,
    slogan: dictionary.common.slogan,
    email: COMPANY.email,
    telephone: COMPANY.phones[0].display,
    address: {
      "@type": "PostalAddress",
      addressLocality: COMPANY.city,
      addressCountry: COMPANY.countryCode,
    },
    areaServed: { "@type": "Country", name: COMPANY.country },
    contactPoint: COMPANY.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.display,
      email: COMPANY.email,
      contactType: "customer service",
      areaServed: COMPANY.countryCode,
      availableLanguage: ["French", "English"],
    })),
  };
}

function buildWebSite(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** Balise JSON-LD de la page d'accueil : site + entreprise. */
export function buildHomeStructuredData(locale: Locale): MetaDescriptor {
  return {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@graph": [buildWebSite(locale), buildOrganization(locale)],
    },
  };
}

/** Balise JSON-LD des pages « À propos » et « Contact » : l'entreprise seule. */
export function buildOrganizationStructuredData(locale: Locale): MetaDescriptor {
  return {
    "script:ld+json": { "@context": "https://schema.org", ...buildOrganization(locale) },
  };
}
