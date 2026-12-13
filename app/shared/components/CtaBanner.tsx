import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "~/config/company";
import { useI18n } from "~/i18n/useI18n";
import { getQuotePath } from "~/shared/content/quotePath";
import { ButtonAnchor, ButtonLink } from "~/shared/ui/Button";
import { Container } from "~/shared/ui/Container";

/** Bandeau final d'appel à l'action : devis ou appel direct. */
export function CtaBanner() {
  const { locale, t } = useI18n();

  return (
    <section className="border-t border-gold-500/25 bg-ink-900 py-16">
      <Container className="flex flex-col items-center gap-8 text-center">
        <p className="max-w-2xl font-display text-2xl font-bold text-balance sm:text-3xl">{t.common.ctaBanner}</p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink to={getQuotePath(locale)} size="lg" icon={<ArrowRight size={16} />}>
            {t.common.cta.requestQuote}
          </ButtonLink>
          <ButtonAnchor href={COMPANY.phones[0].href} variant="outline" size="lg" icon={<Phone size={16} />}>
            {COMPANY.phones[0].display}
          </ButtonAnchor>
        </div>
      </Container>
    </section>
  );
}
