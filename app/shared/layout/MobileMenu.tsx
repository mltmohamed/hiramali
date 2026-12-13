import { Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";
import { COMPANY } from "~/config/company";
import { getPagePath } from "~/config/pages";
import { useI18n } from "~/i18n/useI18n";
import { ButtonLink } from "~/shared/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useNavigationItems } from "./useNavigationItems";

/**
 * Menu mobile plein écran basé sur <dialog> natif :
 * piège du focus, fermeture par Échap et fond inerte fournis par le navigateur.
 */
export function MobileMenu() {
  const { locale, t } = useI18n();
  const items = useNavigationItems();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  // Ferme le menu après chaque navigation.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        aria-label={t.common.header.openMenu}
        className="inline-flex size-11 items-center justify-center text-gold-300 transition-colors hover:text-gold-200"
      >
        <Menu size={26} strokeWidth={1.5} />
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label={t.common.header.mainNavLabel}
        className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-ink-950 p-0 text-white"
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pt-5 pb-10">
          <div className="flex items-center justify-between">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={close}
              aria-label={t.common.header.closeMenu}
              className="inline-flex size-11 items-center justify-center text-gold-300"
            >
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>

          <nav aria-label={t.common.header.mainNavLabel} className="mt-10 flex-1">
            <ul className="flex flex-col">
              {items.map((item, index) => (
                <li key={item.page} className="border-b border-white/10">
                  <NavLink
                    to={item.to}
                    end={item.page === "home"}
                    onClick={close}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 py-5 font-display text-2xl transition-colors ${
                        isActive ? "text-gold-400" : "text-white hover:text-gold-300"
                      }`
                    }
                  >
                    <span aria-hidden="true" className="font-sans text-xs text-gold-500">
                      0{index + 1}
                    </span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 flex flex-col gap-6">
            <ButtonLink to={getPagePath("contact", locale)} size="lg" className="w-full">
              {t.common.cta.contactUs}
            </ButtonLink>
            <ul className="flex flex-col gap-3 text-sm text-mist-300">
              {COMPANY.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className="inline-flex items-center gap-3 hover:text-gold-300">
                    <Phone size={16} className="text-gold-500" aria-hidden="true" />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-3 break-all hover:text-gold-300">
                  <Mail size={16} className="shrink-0 text-gold-500" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </dialog>
    </div>
  );
}
