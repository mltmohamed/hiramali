import { ArrowRight, Check, TriangleAlert } from "lucide-react";
import { useI18n } from "~/i18n/useI18n";
import type { ACTIVITIES } from "~/shared/content/activities";
import { getQuotePath } from "~/shared/content/quotePath";
import { ResponsiveImage } from "~/shared/media/ResponsiveImage";
import { Reveal } from "~/shared/motion/Reveal";
import { ButtonLink } from "~/shared/ui/Button";
import { Container } from "~/shared/ui/Container";
import { IconBadge } from "~/shared/ui/IconBadge";
import { SectionHeading } from "~/shared/ui/SectionHeading";

type ActivityBlockProps = { activity: (typeof ACTIVITIES)[number]; reversed: boolean };

/** Présentation détaillée d'une activité : photo, description, prestations, devis. */
export function ActivityBlock({ activity: { id, image, icon }, reversed }: ActivityBlockProps) {
  const { locale, t } = useI18n();
  const item = t.pages.activities.items[id];

  return (
    <section id={id} className="border-b border-white/10 py-20 last:border-b-0">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className={`grain relative border border-gold-500/30 p-2 ${reversed ? "lg:order-2" : ""}`}>
          <ResponsiveImage name={image} alt={item.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
        </Reveal>
        <Reveal delay={0.15} className="flex flex-col items-start gap-7">
          <IconBadge icon={icon} size="lg" />
          <SectionHeading title={item.title} intro={item.description} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {item.services.map((service) => (
              <li key={service} className="flex gap-3">
                <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-400" />
                {service}
              </li>
            ))}
          </ul>
          {id === "chemicals" && (
            <p className="flex gap-3 border border-gold-500/30 p-4 text-sm leading-relaxed text-mist-300">
              <TriangleAlert size={18} aria-hidden="true" className="shrink-0 text-gold-400" />
              {t.pages.activities.regulatedNotice}
            </p>
          )}
          <ButtonLink to={getQuotePath(locale, id)} icon={<ArrowRight size={14} />}>
            {t.common.cta.requestQuote}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
