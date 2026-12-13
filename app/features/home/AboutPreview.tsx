import { ArrowRight } from "lucide-react";
import { getPagePath } from "~/config/pages";
import { useI18n } from "~/i18n/useI18n";
import { ResponsiveImage } from "~/shared/media/ResponsiveImage";
import { Reveal } from "~/shared/motion/Reveal";
import { ButtonLink } from "~/shared/ui/Button";
import { Container } from "~/shared/ui/Container";
import { SectionHeading } from "~/shared/ui/SectionHeading";

export function AboutPreview() {
  const { locale, t } = useI18n();
  const texts = t.pages.home.about;

  return (
    <section className="py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="flex flex-col items-start gap-8">
          <SectionHeading eyebrow={texts.eyebrow} title={texts.title} intro={t.pages.about.presentation} />
          <ButtonLink to={getPagePath("about", locale)} variant="outline" icon={<ArrowRight size={14} />}>
            {texts.cta}
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.15} className="grain relative border border-gold-500/30 p-2">
          <ResponsiveImage name="ingenieurs-miniers-equipes-epi" alt={texts.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
        </Reveal>
      </Container>
    </section>
  );
}
