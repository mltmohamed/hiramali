import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "react-router";

type ButtonVariant = "primary" | "outline" | "dark";
type ButtonSize = "md" | "lg";

const BASE =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[2px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-luxe focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  /** Or métallique, texte noir : action principale (contraste AAA). */
  primary:
    "bg-gold-metal text-ink-950 shadow-[0_10px_30px_-12px_rgba(217,165,26,0.6)] hover:bg-[position:100%_0] hover:shadow-[0_14px_36px_-10px_rgba(247,197,43,0.7)]",
  /** Contour doré : action secondaire sur fond sombre. */
  outline:
    "border border-gold-500/80 text-gold-300 hover:border-gold-300 hover:bg-gold-500/10 hover:text-gold-200",
  /** Noir plein : action sur fond clair. */
  dark: "bg-ink-950 text-gold-300 hover:bg-ink-900 hover:text-gold-200",
};

const SIZES: Record<ButtonSize, string> = {
  md: "px-5 py-3 text-xs",
  lg: "px-7 py-4 text-[0.8rem]",
};

type StyleProps = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; className?: string };

function buildClassName({ variant = "primary", size = "md", className = "" }: StyleProps) {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}

function Content({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      {icon && (
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  );
}

/** Lien interne (navigation React Router) présenté comme un bouton. */
export function ButtonLink({ to, children, icon, ...style }: StyleProps & { to: string; children: ReactNode }) {
  return (
    <Link to={to} className={buildClassName(style)}>
      <Content icon={icon}>{children}</Content>
    </Link>
  );
}

/** Lien externe / protocole (tel:, mailto:) présenté comme un bouton. */
export function ButtonAnchor({
  children,
  icon,
  variant,
  size,
  className,
  ...anchorProps
}: StyleProps & ComponentPropsWithoutRef<"a">) {
  return (
    <a {...anchorProps} className={buildClassName({ variant, size, className })}>
      <Content icon={icon}>{children}</Content>
    </a>
  );
}

/** Bouton d'action (formulaires). */
export function Button({
  children,
  icon,
  variant,
  size,
  className,
  type = "button",
  ...buttonProps
}: StyleProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button {...buttonProps} type={type} className={buildClassName({ variant, size, className })}>
      <Content icon={icon}>{children}</Content>
    </button>
  );
}
