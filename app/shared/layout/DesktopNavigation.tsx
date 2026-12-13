import { NavLink } from "react-router";
import { useI18n } from "~/i18n/useI18n";
import { useNavigationItems } from "./useNavigationItems";

/** Navigation horizontale (écrans ≥ 1024 px) avec soulignement doré de la page active. */
export function DesktopNavigation() {
  const { t } = useI18n();
  const items = useNavigationItems();

  return (
    <nav aria-label={t.common.header.mainNavLabel} className="hidden lg:block">
      <ul className="flex items-center gap-1 xl:gap-3">
        {items.map((item) => (
          <li key={item.page}>
            <NavLink
              to={item.to}
              end={item.page === "home"}
              className={({ isActive }) =>
                `relative block px-3 py-2 text-[0.8rem] font-medium tracking-wide transition-colors duration-300 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold-400 after:transition-transform after:duration-300 ${
                  isActive
                    ? "text-gold-300 after:scale-x-100"
                    : "text-white/80 after:scale-x-0 hover:text-white hover:after:scale-x-100"
                }`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
