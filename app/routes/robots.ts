import { buildRobotsTxt } from "~/shared/seo/buildRobotsTxt";

/** Route de ressource, pré-générée au build en build/client/robots.txt. */
export function loader() {
  return new Response(buildRobotsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
