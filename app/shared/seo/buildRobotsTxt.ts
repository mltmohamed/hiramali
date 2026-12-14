import { CRAWL_DISALLOWED_PATHS } from "~/config/seo";
import { toAbsoluteUrl } from "~/config/site";

/** robots.txt : exploration autorisée partout sauf l'API, avec l'adresse du sitemap. */
export function buildRobotsTxt(): string {
  return [
    "User-agent: *",
    "Allow: /",
    ...CRAWL_DISALLOWED_PATHS.map((path) => `Disallow: ${path}`),
    "",
    `Sitemap: ${toAbsoluteUrl("/sitemap.xml")}`,
    "",
  ].join("\n");
}
