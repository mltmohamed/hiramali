import type { LucideIcon } from "lucide-react";

type IconBadgeProps = {
  icon: LucideIcon;
  size?: "md" | "lg";
  className?: string;
};

const SIZES = {
  md: { box: "size-12", icon: 20 },
  lg: { box: "size-20", icon: 32 },
} as const;

/** Icône Lucide en trait fin dans un cercle à double filet doré (rappel des icônes de la brochure). */
export function IconBadge({ icon: Icon, size = "md", className = "" }: IconBadgeProps) {
  const styles = SIZES[size];

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full border border-gold-500/70 bg-ink-950 text-gold-400 shadow-[inset_0_0_0_4px_#050505,inset_0_0_0_5px_rgba(217,165,26,0.35)] ${styles.box} ${className}`}
    >
      <Icon size={styles.icon} strokeWidth={1.4} />
    </span>
  );
}
