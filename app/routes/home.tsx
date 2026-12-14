import { HomePage } from "~/features/home/HomePage";
import { getLocaleFromPathname } from "~/i18n/locales";
import { buildPageMeta } from "~/shared/seo/buildPageMeta";
import { buildHomeStructuredData } from "~/shared/seo/structuredData";
import type { Route } from "./+types/home";

export function meta({ location }: Route.MetaArgs) {
  return [
    ...buildPageMeta("home", location.pathname),
    buildHomeStructuredData(getLocaleFromPathname(location.pathname)),
  ];
}

export default function HomePageRoute() {
  return <HomePage />;
}
