import { Diamond, ShieldCheck, Timer, Users, type LucideIcon } from "lucide-react";

export type ValueId = "reliability" | "quality" | "responsiveness" | "satisfaction";

/** Les quatre valeurs de la brochure, avec leurs icônes. */
export const VALUES: { id: ValueId; icon: LucideIcon }[] = [
  { id: "reliability", icon: ShieldCheck },
  { id: "quality", icon: Diamond },
  { id: "responsiveness", icon: Timer },
  { id: "satisfaction", icon: Users },
];
