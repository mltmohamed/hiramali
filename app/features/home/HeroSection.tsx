import { ArrowRight } from "lucide-react";
import { COMPANY } from "~/config/company";
import { getPagePath } from "~/config/pages";
import { useI18n } from "~/i18n/useI18n";
import { ResponsiveImage } from "~/shared/media/ResponsiveImage";
import { ButtonLink } from "~/shared/ui/Button";
import { Container } from "~/shared/ui/Container";
import { GoldRule } from "~/shared/ui/GoldRule";

/** Grande section d'accueil. Animation en CSS pour ne pas retarder l'affichage. */
export function HeroSection() {
  const { locale, t } = useI18n();
  const texts = t.pages.home.hero;

  return (
    <section className="grain relative isolate flex min-h-svh items-center overflow-hidden pt-(--header-height) clip-diagonal-bottom">
      <ResponsiveImage
        name="mine-ciel-ouvert-pelleteuse-coucher-soleil"
        alt={texts.imageAlt}
        priority
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/35" />
      <Container className="py-20">
        <div className="hero-rise flex max-w-3xl flex-col items-start gap-7">
          <h1 className="font-display text-5xl font-bold text-gold-metal sm:text-7xl lg:text-8xl">{texts.title}</h1>
          <GoldRule />
          <p lang="en" className="font-display text-lg tracking-[0.12em] text-white sm:text-2xl">
            “{COMPANY.slogan}”
          </p>
          <p className="max-w-xl text-lg leading-relaxed text-mist-300">{texts.text}</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink to={getPagePath("activities", locale)} size="lg" icon={<ArrowRight size={16} />}>
              {t.common.cta.discoverActivities}
            </ButtonLink>
            <ButtonLink to={getPagePath("contact", locale)} size="lg" variant="outline">
              {t.common.cta.contactUs}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
