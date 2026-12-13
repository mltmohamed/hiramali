import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";
import { COMPANY } from "~/config/company";
import { getPagePath } from "~/config/pages";
import { useI18n } from "~/i18n/useI18n";
import { Logo } from "~/shared/brand/Logo";
import { MountainMark } from "~/shared/brand/MountainMark";
import { Container } from "~/shared/ui/Container";
import { useNavigationItems } from "./useNavigationItems";

function FooterTitle({ children }: { children: string }) {
  return <h2 className="mb-5 font-display text-sm font-bold tracking-[0.2em] text-gold-400 uppercase">{children}</h2>;
}

/** Pied de page noir à détails dorés : marque, navigation, activités, contacts, copyright. */
export function Footer() {
  const { locale, t } = useI18n();
  const items = useNavigationItems();
  const texts = t.common.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-gold-500/30 bg-ink-950 pt-16 pb-8 text-sm">
      {/* Emblème en filigrane */}
      <MountainMark className="pointer-events-none absolute -right-16 -bottom-10 w-[28rem] opacity-[0.04]" />

      <Container className="relative">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
          <div className="flex flex-col gap-5">
            <Link to={getPagePath("home", locale)} aria-label={t.common.header.homeLinkLabel} className="self-start">
              <Logo size="large" />
            </Link>
            <p lang="en" className="font-display text-xs leading-relaxed tracking-[0.15em] text-gold-300">
              {COMPANY.slogan}
            </p>
            <p className="max-w-xs leading-relaxed text-mist-300">{texts.intro}</p>
          </div>

          <div>
            <FooterTitle>{texts.navigationTitle}</FooterTitle>
            <ul className="flex flex-col gap-3">
              {items.map((item) => (
                <li key={item.page}>
                  <Link to={item.to} className="text-mist-300 transition-colors hover:text-gold-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterTitle>{texts.activitiesTitle}</FooterTitle>
            <ul className="flex flex-col gap-3">
              {texts.activities.map((activity) => (
                <li key={activity}>
                  <Link
                    to={getPagePath("activities", locale)}
                    className="text-mist-300 transition-colors hover:text-gold-300"
                  >
                    {activity}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterTitle>{texts.contactTitle}</FooterTitle>
            <address className="flex flex-col gap-3 not-italic">
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  aria-label={`${texts.callLabel} ${phone.display}`}
                  className="inline-flex items-center gap-3 text-mist-300 transition-colors hover:text-gold-300"
                >
                  <Phone size={16} className="shrink-0 text-gold-500" aria-hidden="true" />
                  {phone.display}
                </a>
              ))}
              <a
                href={`mailto:${COMPANY.email}`}
                aria-label={`${texts.emailLabel} ${COMPANY.email}`}
                className="inline-flex items-center gap-3 break-all text-mist-300 transition-colors hover:text-gold-300"
              >
                <Mail size={16} className="shrink-0 text-gold-500" aria-hidden="true" />
                {COMPANY.email}
              </a>
              <span className="inline-flex items-center gap-3 text-mist-300">
                <MapPin size={16} className="shrink-0 text-gold-500" aria-hidden="true" />
                {texts.location}
              </span>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © <span suppressHydrationWarning>{year}</span> {COMPANY.name} — {texts.rights}
          </p>
          <span aria-hidden="true" className="h-px w-16 bg-gradient-to-r from-gold-600 to-gold-300" />
        </div>
      </Container>
    </footer>
  );
}
