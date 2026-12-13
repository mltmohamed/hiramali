import { HomePage } from "~/features/home/HomePage";
import { buildPageMeta } from "~/shared/seo/buildPageMeta";
import type { Route } from "./+types/home";

export function meta({ location }: Route.MetaArgs) {
  return buildPageMeta("home", location.pathname);
}

export default function HomePageRoute() {
  return <HomePage />;
}
