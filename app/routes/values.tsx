import { ValuesPage } from "~/features/values/ValuesPage";
import { buildPageMeta } from "~/shared/seo/buildPageMeta";
import type { Route } from "./+types/values";

export function meta({ location }: Route.MetaArgs) {
  return buildPageMeta("values", location.pathname);
}

export default function ValuesPageRoute() {
  return <ValuesPage />;
}
