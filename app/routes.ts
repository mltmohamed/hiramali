import { index, route, type RouteConfig } from "@react-router/dev/routes";
import { PAGE_KEYS, PAGE_ROUTE_FILES, PAGE_SLUGS } from "./config/pages";
import { LOCALES } from "./i18n/locales";

/**
 * Routes générées à partir de la carte des pages (config/pages.ts) :
 *   /            → redirection vers /fr/
 *   /fr/…, /en/… → mêmes modules de route, URLs traduites.
 * Un même module est réutilisé pour chaque langue grâce à un `id` unique.
 */
const localizedRoutes = LOCALES.map((locale) =>
  route(locale, "routes/locale-layout.tsx", { id: `layout-${locale}` }, [
    ...PAGE_KEYS.map((page) => {
      const slug = PAGE_SLUGS[page][locale];
      const file = PAGE_ROUTE_FILES[page];
      return slug
        ? route(slug, file, { id: `${page}-${locale}` })
        : index(file, { id: `${page}-${locale}` });
    }),
  ]),
);

export default [
  index("routes/root-redirect.tsx"),
  route("sitemap.xml", "routes/sitemap.ts"),
  route("robots.txt", "routes/robots.ts"),
  ...localizedRoutes,
] satisfies RouteConfig;
