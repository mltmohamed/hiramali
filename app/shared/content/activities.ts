import { FlaskConical, Gem, HardHat, type LucideIcon } from "lucide-react";
import type { ImageName } from "~/shared/media/imageManifest.generated";

export type ActivityId = "gold" | "chemicals" | "ppe";

/** Visuels et icônes des activités (les textes sont dans les dictionnaires). */
export const ACTIVITIES: { id: ActivityId; image: ImageName; icon: LucideIcon }[] = [
  { id: "gold", image: "lingots-or-raffine-pepites", icon: Gem },
  { id: "chemicals", image: "futs-industriels-stockage", icon: FlaskConical },
  { id: "ppe", image: "casque-et-gants-de-protection", icon: HardHat },
];
