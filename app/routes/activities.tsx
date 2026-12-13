import { ActivitiesPage } from "~/features/activities/ActivitiesPage";
import { buildPageMeta } from "~/shared/seo/buildPageMeta";
import type { Route } from "./+types/activities";

export function meta({ location }: Route.MetaArgs) {
  return buildPageMeta("activities", location.pathname);
}

export default function ActivitiesPageRoute() {
  return <ActivitiesPage />;
}
