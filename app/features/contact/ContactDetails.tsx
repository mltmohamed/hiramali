import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { COMPANY } from "~/config/company";
import { useI18n } from "~/i18n/useI18n";
import { ButtonAnchor } from "~/shared/ui/Button";
import { IconBadge } from "~/shared/ui/IconBadge";

function Detail({ icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <IconBadge icon={icon} />
      <div className="min-w-0">
        <h3 className="font-semibold text-gold-400">{title}</h3>
        <div className="break-words text-mist-300">{children}</div>
      </div>
    </div>
  );
}

/** Coordonnées vérifiées et boutons d'appel / email directs. */
export function ContactDetails() {
  const { t } = useI18n();
  const texts = t.pages.contact;

  return (
    <aside className="flex flex-col gap-8 border border-gold-500/30 bg-ink-900 p-6 sm:p-8">
      <h2 className="font-display text-2xl font-bold">{texts.infoTitle}</h2>
      <Detail icon={Phone} title={texts.phoneTitle}>
        {COMPANY.phones.map((phone) => (
          <a key={phone.href} href={phone.href} className="block hover:text-gold-300">
            {phone.display}
          </a>
        ))}
      </Detail>
      <Detail icon={Mail} title={texts.emailTitle}>
        <a href={`mailto:${COMPANY.email}`} className="break-all hover:text-gold-300">
          {COMPANY.email}
        </a>
      </Detail>
      <Detail icon={MapPin} title={texts.cityTitle}>
        {COMPANY.city}, {COMPANY.country}
      </Detail>
      <div className="flex flex-col gap-3">
        <ButtonAnchor href={COMPANY.phones[0].href} icon={<Phone size={16} />}>
          {texts.callButton}
        </ButtonAnchor>
        <ButtonAnchor href={`mailto:${COMPANY.email}`} variant="outline" icon={<Mail size={16} />}>
          {texts.emailButton}
        </ButtonAnchor>
      </div>
    </aside>
  );
}
