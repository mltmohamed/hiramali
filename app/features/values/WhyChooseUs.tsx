import { Check } from "lucide-react";
import { useI18n } from "~/i18n/useI18n";
import { ResponsiveImage } from "~/shared/media/ResponsiveImage";
import { Reveal } from "~/shared/motion/Reveal";
import { Container } from "~/shared/ui/Container";
import { SectionHeading } from "~/shared/ui/SectionHeading";

export function WhyChooseUs() {
  const { t } = useI18n();
  const texts = t.pages.values.why;

  return (
    <section className="py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-10">
          <SectionHeading eyebrow={texts.eyebrow} title={texts.title} />
          <ul className="flex flex-col">
            {texts.reasons.map((reason) => (
              <li key={reason} className="flex items-center gap-4 border-b border-white/10 py-4 text-lg">
                <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-metal text-ink-950">
                  <Check size={16} strokeWidth={2.5} />
                </span>
                {reason}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15} className="grain relative border border-gold-500/30 p-2">
          <ResponsiveImage name="partenariat-commercial-or" alt={texts.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
        </Reveal>
      </Container>
    </section>
  );
}
