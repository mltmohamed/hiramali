import { ContactPage } from "~/features/contact/ContactPage";
import { getLocaleFromPathname } from "~/i18n/locales";
import { buildPageMeta } from "~/shared/seo/buildPageMeta";
import { buildOrganizationStructuredData } from "~/shared/seo/structuredData";
import type { Route } from "./+types/contact";

export function meta({ location }: Route.MetaArgs) {
  return [
    ...buildPageMeta("contact", location.pathname),
    buildOrganizationStructuredData(getLocaleFromPathname(location.pathname)),
  ];
}

export default function ContactPageRoute() {
  return <ContactPage />;
}
