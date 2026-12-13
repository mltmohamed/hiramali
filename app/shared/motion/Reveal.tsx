import { m } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Délai en secondes (pour échelonner une liste d'éléments). */
  delay?: number;
  className?: string;
};

/**
 * Apparition discrète au défilement (fondu + légère montée).
 * Doit être rendu sous <MotionProvider> (chargement minimal de Motion,
 * déplacements désactivés si l'utilisateur réduit les animations).
 * Le contenu reste présent dans le HTML pré-généré (SEO).
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
