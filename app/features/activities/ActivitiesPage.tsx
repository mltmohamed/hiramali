import { useI18n } from "~/i18n/useI18n";
import { CtaBanner } from "~/shared/components/CtaBanner";
import { PageHero } from "~/shared/components/PageHero";
import { ACTIVITIES } from "~/shared/content/activities";
import { ActivityBlock } from "./ActivityBlock";

export function ActivitiesPage() {
  const { t } = useI18n();
  const texts = t.pages.activities;

  return (
    <>
      <PageHero image="installation-traitement-minerai" imageAlt="" title={texts.heading} intro={texts.intro} />
      {ACTIVITIES.map((activity, index) => (
        <ActivityBlock key={activity.id} activity={activity} reversed={index % 2 === 1} />
      ))}
      <CtaBanner />
    </>
  );
}
