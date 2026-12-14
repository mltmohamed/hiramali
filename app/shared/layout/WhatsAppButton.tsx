import { COMPANY } from "~/config/company";
import { useI18n } from "~/i18n/useI18n";
import { useIsAnyInView } from "~/shared/hooks/useIsAnyInView";

/**
 * Bouton flottant WhatsApp : pastille verte reconnaissable cerclée d'or (charte HIRA),
 * étiquette révélée au survol/focus sur grand écran, halo discret à l'apparition.
 * Le message est pré-rempli dans la langue de la page.
 * Masqué tant qu'un élément marqué `data-hide-whatsapp` (ex. formulaire de contact)
 * est à l'écran, pour ne pas recouvrir ses champs ni son bouton d'envoi.
 */
export function WhatsAppButton() {
  const { t } = useI18n();
  const { label, message } = t.common.whatsapp;
  const hidden = useIsAnyInView("[data-hide-whatsapp]");

  return (
    <div
      inert={hidden}
      className={`fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 transition-all duration-300 ease-luxe ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : ""
      }`}
    >
      <a
        href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="wa-enter group relative flex rounded-full focus-visible:outline-none"
      >
        {/*
          Étiquette : grand écran uniquement, au survol ou au focus clavier.
          Positionnée en absolu pour que la zone cliquable se limite à la pastille.
        */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 translate-x-2 items-center gap-2 border border-gold-500/40 bg-ink-900/95 px-4 py-2.5 text-sm font-semibold tracking-wide whitespace-nowrap text-white opacity-0 shadow-xl shadow-black/50 backdrop-blur transition-all duration-300 ease-luxe group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:flex"
        >
          <span className="size-1.5 rounded-full bg-[#25d366]" />
          {label}
        </span>
  
        <span className="relative inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2fe076] to-[#128c4a] text-white shadow-[0_10px_30px_-6px_rgb(0_0_0/0.7)] ring-2 ring-gold-400/70 transition-all duration-300 ease-luxe group-hover:-translate-y-0.5 group-hover:ring-gold-300 group-hover:shadow-[0_14px_34px_-6px_rgb(37_211_102/0.45)] group-focus-visible:ring-4 group-focus-visible:ring-gold-300 sm:size-16">
          {/* Halo d'appel, joué quelques fois puis s'arrête. */}
          <span aria-hidden="true" className="wa-pulse absolute inset-0 rounded-full bg-[#25d366]" />
          {/* Logo WhatsApp (tracé Simple Icons) : lucide-react ne fournit pas les logos de marque. */}
          <svg viewBox="0 0 24 24" className="relative size-7 sm:size-8" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
          </svg>
        </span>
      </a>
    </div>
  );
}
