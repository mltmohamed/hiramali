import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Configuration globale des animations :
 * - LazyMotion + domAnimation : seul le strict nécessaire de Motion est chargé ;
 * - reducedMotion="user" : respecte le réglage « réduire les animations » du système.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
