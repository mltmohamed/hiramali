import { AboutPage } from "~/features/about/AboutPage";
import { buildPageMeta } from "~/shared/seo/buildPageMeta";
import type { Route } from "./+types/about";

export function meta({ location }: Route.MetaArgs) {
  return buildPageMeta("about", location.pathname);
}

export default function AboutPageRoute() {
  return <AboutPage />;
}
