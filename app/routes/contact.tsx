import { ContactPage } from "~/features/contact/ContactPage";
import { buildPageMeta } from "~/shared/seo/buildPageMeta";
import type { Route } from "./+types/contact";

export function meta({ location }: Route.MetaArgs) {
  return buildPageMeta("contact", location.pathname);
}

export default function ContactPageRoute() {
  return <ContactPage />;
}
