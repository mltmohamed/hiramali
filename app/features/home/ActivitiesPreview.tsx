import { ArrowRight } from "lucide-react";
import { getPagePath } from "~/config/pages";
import { useI18n } from "~/i18n/useI18n";
import { ACTIVITIES } from "~/shared/content/activities";
import { Reveal } from "~/shared/motion/Reveal";
import { ButtonLink } from "~/shared/ui/Button";
import { Container } from "~/shared/ui/Container";
import { IconBadge } from "~/shared/ui/IconBadge";
import { MediaCard } from "~/shared/ui/MediaCard";
import { SectionHeading } from "~/shared/ui/SectionHeading";

export function ActivitiesPreview() {
  const { locale, t } = useI18n();
  const texts = t.pages.home.activities;

  return (
    <section className="bg-ink-900/40 py-24">
      <Container className="flex flex-col gap-14">
        <SectionHeading align="center" eyebrow={texts.eyebrow} title={texts.title} intro={texts.intro} />
        <div className="grid gap-8 md:grid-cols-3">
          {ACTIVITIES.map(({ id, image, icon }, index) => {
            const item = t.pages.activities.items[id];
            return (
              <Reveal key={id} delay={index * 0.12}>
                <MediaCard
                  image={image}
                  imageAlt={item.imageAlt}
                  badge={<IconBadge icon={icon} />}
                  title={item.title}
                  footer={
                    <ButtonLink
                      to={`${getPagePath("activities", locale)}#${id}`}
                      variant="outline"
                      icon={<ArrowRight size={14} />}
                      aria-label={`${texts.learnMore} — ${item.title}`}
                    >
                      {texts.learnMore}
                    </ButtonLink>
                  }
                >
                  <p className="leading-relaxed">{item.description}</p>
                </MediaCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
