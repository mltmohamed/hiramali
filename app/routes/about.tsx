import { AboutPage } from "~/features/about/AboutPage";
import { getLocaleFromPathname } from "~/i18n/locales";
import { buildPageMeta } from "~/shared/seo/buildPageMeta";
import { buildOrganizationStructuredData } from "~/shared/seo/structuredData";
import type { Route } from "./+types/about";

export function meta({ location }: Route.MetaArgs) {
  return [
    ...buildPageMeta("about", location.pathname),
    buildOrganizationStructuredData(getLocaleFromPathname(location.pathname)),
  ];
}

export default function AboutPageRoute() {
  return <AboutPage />;
}
