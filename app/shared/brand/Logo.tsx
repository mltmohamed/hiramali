import { COMPANY } from "~/config/company";
import { MountainMark } from "./MountainMark";

type LogoProps = {
  /** « compact » pour le header, « large » pour le footer. */
  size?: "compact" | "large";
  className?: string;
};

const SIZES = {
  compact: { mark: "w-11", hira: "text-[1.35rem]", company: "text-[0.52rem] tracking-[0.42em]" },
  large: { mark: "w-20", hira: "text-4xl", company: "text-xs tracking-[0.5em]" },
} as const;

/** Logo HIRA COMPANY : emblème + logotype (texte réel, lisible par les moteurs). */
export function Logo({ size = "compact", className = "" }: LogoProps) {
  const styles = SIZES[size];

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <MountainMark className={`${styles.mark} shrink-0`} />
      <span aria-hidden="true" className="flex flex-col items-center leading-none">
        <span className={`font-display font-bold text-gold-metal ${styles.hira}`}>HIRA</span>
        <span className={`mt-1 font-display font-medium text-gold-400 ${styles.company}`}>
          COMPANY
        </span>
      </span>
      <span className="sr-only">{COMPANY.name}</span>
    </span>
  );
}
