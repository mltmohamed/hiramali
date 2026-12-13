import { useI18n } from "~/i18n/useI18n";
import { CtaBanner } from "~/shared/components/CtaBanner";
import { PageHero } from "~/shared/components/PageHero";
import { ValuesGrid } from "~/shared/components/ValuesGrid";
import { Container } from "~/shared/ui/Container";
import { WhyChooseUs } from "./WhyChooseUs";

export function ValuesPage() {
  const { t } = useI18n();
  const texts = t.pages.values;

  return (
    <>
      <PageHero image="lingots-or-fin" imageAlt="" title={texts.heading} intro={texts.intro} />
      <section className="bg-mist-100 py-24 text-ink-950">
        <Container>
          {/* Titre réservé aux lecteurs d'écran : garde une hiérarchie h1 → h2 → h3. */}
          <h2 className="sr-only">{texts.heading}</h2>
          <ValuesGrid withText />
        </Container>
      </section>
      <WhyChooseUs />
      <CtaBanner />
    </>
  );
}
