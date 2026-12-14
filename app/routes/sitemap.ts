import { buildSitemapXml } from "~/shared/seo/buildSitemap";

/** Route de ressource, pré-générée au build en build/client/sitemap.xml. */
export function loader() {
  return new Response(buildSitemapXml(), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
