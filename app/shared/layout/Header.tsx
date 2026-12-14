import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { getPagePath } from "~/config/pages";
import { useI18n } from "~/i18n/useI18n";
import { Logo } from "~/shared/brand/Logo";
import { useScrolledPast } from "~/shared/hooks/useScrolledPast";
import { ButtonLink } from "~/shared/ui/Button";
import { Container } from "~/shared/ui/Container";
import { DesktopNavigation } from "./DesktopNavigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

/**
 * En-tête fixe : transparent au-dessus des visuels d'en-tête,
 * puis noir translucide avec filet doré dès que l'on fait défiler.
 */
export function Header() {
  const { locale, t } = useI18n();
  const isScrolled = useScrolledPast();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
        isScrolled
          ? "border-b border-gold-500/25 bg-ink-950/90 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink-950/80 to-transparent"
      }`}
    >
      <Container className="flex h-(--header-height) items-center justify-between gap-3 sm:gap-6">
        <Link to={getPagePath("home", locale)} aria-label={t.common.header.homeLinkLabel} className="shrink-0">
          <Logo />
        </Link>

        <DesktopNavigation />

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <ButtonLink to={getPagePath("contact", locale)} icon={<ArrowRight size={16} />}>
            {t.common.cta.contactUs}
          </ButtonLink>
        </div>

        {/* Mobile : sélecteur de langue toujours visible à côté du bouton menu. */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher className="rounded-full border border-gold-500/40 bg-ink-950/60 px-1 backdrop-blur-sm" />
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
