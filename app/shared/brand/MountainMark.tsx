import { useId } from "react";

type MountainMarkProps = {
  className?: string;
  /** Décoratif par défaut (le nom de l'entreprise est toujours écrit à côté). */
  title?: string;
};

/**
 * Emblème HIRA : double sommet doré, redessiné en vectoriel
 * d'après le logo des visuels de la marque.
 */
export function MountainMark({ className, title }: MountainMarkProps) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 120 64"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE8A6" />
          <stop offset="0.45" stopColor="#F7C52B" />
          <stop offset="0.75" stopColor="#D9A51A" />
          <stop offset="1" stopColor="#A97C0F" />
        </linearGradient>
      </defs>
      {/* Massif principal : deux sommets, le plus haut à droite. */}
      <path
        fill={`url(#${gradientId})`}
        fillRule="evenodd"
        d="M0 64 L40 18 L54 34 L76 4 L120 64 Z
           M15 57 L40 29 L55 46 L76 16 L105 57 Z"
      />
      {/* Arête intérieure : donne le relief du logo d'origine. */}
      <path fill={`url(#${gradientId})`} d="M58 57 L76 32 L94 57 Z" opacity="0.9" />
    </svg>
  );
}
