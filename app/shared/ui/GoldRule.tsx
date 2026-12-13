import { MountainMark } from "~/shared/brand/MountainMark";

type GoldRuleProps = {
  /** « center » : filet de part et d'autre de l'emblème ; « start » : filet court aligné à gauche. */
  align?: "start" | "center";
  className?: string;
};

/** Filet doré décoratif, motif signature de la marque. */
export function GoldRule({ align = "start", className = "" }: GoldRuleProps) {
  if (align === "start") {
    return (
      <span aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
        <span className="h-px w-12 bg-gradient-to-r from-gold-500 to-gold-300" />
        <MountainMark className="w-5" />
      </span>
    );
  }

  return (
    <span aria-hidden="true" className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500 sm:w-24" />
      <MountainMark className="w-6" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500 sm:w-24" />
    </span>
  );
}
