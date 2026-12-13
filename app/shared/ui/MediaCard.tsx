import type { ReactNode } from "react";
import type { ImageName } from "~/shared/media/imageManifest.generated";
import { ResponsiveImage } from "~/shared/media/ResponsiveImage";

type MediaCardProps = {
  image: ImageName;
  imageAlt: string;
  /** Petit élément (icône, numéro…) superposé au bas de l'image. */
  badge?: ReactNode;
  title: string;
  /** Niveau de titre selon la hiérarchie de la page. */
  headingLevel?: "h2" | "h3";
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

/**
 * Carte « image + contenu » sur fond sombre : coin coupé en diagonale,
 * filet doré au survol et léger zoom de l'image. Base des cartes d'activités.
 */
export function MediaCard({
  image,
  imageAlt,
  badge,
  title,
  headingLevel: Heading = "h3",
  children,
  footer,
  className = "",
}: MediaCardProps) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden border border-white/10 bg-ink-900 transition-colors duration-500 ease-luxe [clip-path:polygon(0_0,100%_0,100%_calc(100%-28px),calc(100%-28px)_100%,0_100%)] hover:border-gold-500/60 ${className}`}
    >
      <div className="grain relative aspect-[16/10] overflow-hidden">
        <ResponsiveImage
          name={image}
          alt={imageAlt}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-transparent" />
        {badge && <div className="absolute bottom-4 left-6">{badge}</div>}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
        <span aria-hidden="true" className="h-px w-10 bg-gold-500 transition-all duration-500 ease-luxe group-hover:w-20" />
        <Heading className="font-display text-xl font-bold text-white sm:text-2xl">{title}</Heading>
        {children && <div className="flex-1 text-mist-300">{children}</div>}
        {footer && <div className="pt-2">{footer}</div>}
      </div>
    </article>
  );
}
