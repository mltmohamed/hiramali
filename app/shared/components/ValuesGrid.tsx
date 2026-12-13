import { useI18n } from "~/i18n/useI18n";
import { VALUES } from "~/shared/content/values";
import { Reveal } from "~/shared/motion/Reveal";
import { IconBadge } from "~/shared/ui/IconBadge";

/** Grille des quatre valeurs, sur fond clair. */
export function ValuesGrid({ withText = false }: { withText?: boolean }) {
  const { t } = useI18n();

  return (
    <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {VALUES.map(({ id, icon }, index) => (
        <li key={id}>
          <Reveal delay={index * 0.1} className="flex flex-col items-center gap-4 text-center">
            <IconBadge icon={icon} size="lg" />
            <h3 className="font-display text-lg font-bold">{t.pages.values.items[id].title}</h3>
            {withText && <p className="leading-relaxed text-ink-600">{t.pages.values.items[id].text}</p>}
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
