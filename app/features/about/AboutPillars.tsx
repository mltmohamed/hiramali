import { Award, Briefcase, Handshake, MessagesSquare } from "lucide-react";
import { useI18n } from "~/i18n/useI18n";
import { Reveal } from "~/shared/motion/Reveal";
import { Container } from "~/shared/ui/Container";
import { IconBadge } from "~/shared/ui/IconBadge";
import { SectionHeading } from "~/shared/ui/SectionHeading";

const PILLARS = [
  { id: "commitment", icon: Handshake },
  { id: "approach", icon: Briefcase },
  { id: "quality", icon: Award },
  { id: "relationship", icon: MessagesSquare },
] as const;

export function AboutPillars() {
  const { t } = useI18n();
  const texts = t.pages.about;

  return (
    <section className="bg-mist-100 py-24 text-ink-950">
      <Container className="flex flex-col gap-14">
        <SectionHeading tone="light" align="center" title={texts.pillarsTitle} />
        <ul className="grid gap-6 md:grid-cols-2">
          {PILLARS.map(({ id, icon }, index) => (
            <li key={id} className="border-l-2 border-gold-500 bg-white p-8 shadow-sm">
              <Reveal delay={index * 0.08} className="flex gap-5">
                <IconBadge icon={icon} />
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-bold">{texts.pillars[id].title}</h3>
                  <p className="leading-relaxed text-ink-600">{texts.pillars[id].text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
