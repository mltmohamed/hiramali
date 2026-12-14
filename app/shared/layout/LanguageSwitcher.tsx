import { Link, useLocation } from "react-router";
import { LOCALES } from "~/i18n/locales";
import { switchLocalePath } from "~/i18n/switchLocalePath";
import { useI18n } from "~/i18n/useI18n";

/** Sélecteur FR / EN : renvoie vers la même page dans l'autre langue. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, t } = useI18n();
  const { pathname, search, hash } = useLocation();

  return (
    <nav aria-label={t.common.languageSwitcher.label} className={className}>
      <ul className="flex items-center text-xs font-semibold tracking-[0.2em]">
        {LOCALES.map((target, index) => {
          const isCurrent = target === locale;
          return (
            <li key={target} className="flex items-center">
              {index > 0 && <span aria-hidden="true" className="mx-1 h-3 w-px bg-white/25" />}
              <Link
                to={{ pathname: switchLocalePath(pathname, target), search, hash }}
                hrefLang={target}
                lang={target}
                aria-current={isCurrent ? "page" : undefined}
                aria-label={t.common.languageSwitcher[target]}
                className={`px-2 py-2 uppercase transition-colors ${
                  isCurrent ? "text-gold-400" : "text-white/75 hover:text-white"
                }`}
              >
                {target}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
