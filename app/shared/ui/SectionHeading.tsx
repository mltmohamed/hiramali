import type { ReactNode } from "react";
import { GoldRule } from "./GoldRule";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Niveau de titre : h1 pour l'en-tête de page, h2 pour les sections. */
  as?: "h1" | "h2";
  align?: "start" | "center";
  /** « dark » = section sur fond noir ; « light » = section sur fond clair. */
  tone?: "dark" | "light";
  className?: string;
};

/** En-tête de section : sur-titre, filet doré, titre et introduction. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Heading = "h2",
  align = "start",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <header className={`flex max-w-3xl flex-col gap-5 ${isCentered ? "mx-auto items-center text-center" : ""} ${className}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.3em] ${isDark ? "text-gold-400" : "text-gold-700"}`}
        >
          {eyebrow}
        </p>
      )}
      <GoldRule align={align} />
      <Heading
        className={`font-display text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl ${
          isDark ? "text-white" : "text-ink-950"
        }`}
      >
        {title}
      </Heading>
      {intro && (
        <p className={`text-base leading-relaxed text-pretty sm:text-lg ${isDark ? "text-mist-300" : "text-ink-600"}`}>
          {intro}
        </p>
      )}
    </header>
  );
}
