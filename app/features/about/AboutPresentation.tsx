import { useI18n } from "~/i18n/useI18n";
import { ResponsiveImage } from "~/shared/media/ResponsiveImage";
import { Reveal } from "~/shared/motion/Reveal";
import { Container } from "~/shared/ui/Container";
import { SectionHeading } from "~/shared/ui/SectionHeading";

export function AboutPresentation() {
  const { t } = useI18n();
  const texts = t.pages.about;

  return (
    <section className="py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="grain relative border border-gold-500/30 p-2">
          <ResponsiveImage name="ouvrier-minier-casque-protection-auditive" alt={texts.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
        </Reveal>
        <Reveal delay={0.15}>
          <SectionHeading eyebrow={texts.eyebrow} title={texts.presentationTitle} intro={texts.presentation} />
        </Reveal>
      </Container>
    </section>
  );
}
