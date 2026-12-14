import { Outlet } from "react-router";
import { useI18n } from "~/i18n/useI18n";
import { Footer } from "~/shared/layout/Footer";
import { Header } from "~/shared/layout/Header";
import { WhatsAppButton } from "~/shared/layout/WhatsAppButton";

/** Gabarit commun à toutes les pages d'une langue : header fixe, contenu, footer. */
export default function LocaleLayout() {
  const { t } = useI18n();

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
