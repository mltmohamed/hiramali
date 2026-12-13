import { getPagePath } from "~/config/pages";
import { useI18n } from "~/i18n/useI18n";
import { ValuesGrid } from "~/shared/components/ValuesGrid";
import { ButtonLink } from "~/shared/ui/Button";
import { Container } from "~/shared/ui/Container";
import { SectionHeading } from "~/shared/ui/SectionHeading";

export function ValuesPreview() {
  const { locale, t } = useI18n();
  const texts = t.pages.home.values;

  return (
    <section className="bg-mist-100 py-24 text-ink-950">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading tone="light" align="center" eyebrow={texts.eyebrow} title={texts.title} />
        <div className="w-full">
          <ValuesGrid />
        </div>
        <ButtonLink to={getPagePath("values", locale)} variant="dark" size="lg">
          {texts.cta}
        </ButtonLink>
      </Container>
    </section>
  );
}
