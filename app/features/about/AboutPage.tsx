import { useI18n } from "~/i18n/useI18n";
import { CtaBanner } from "~/shared/components/CtaBanner";
import { PageHero } from "~/shared/components/PageHero";
import { AboutPillars } from "./AboutPillars";
import { AboutPresentation } from "./AboutPresentation";

export function AboutPage() {
  const { t } = useI18n();
  const texts = t.pages.about;

  return (
    <>
      <PageHero image="usine-traitement-minier-vue-aerienne" imageAlt={texts.bandAlt} title={texts.heading} />
      <AboutPresentation />
      <AboutPillars />
      <CtaBanner />
    </>
  );
}
