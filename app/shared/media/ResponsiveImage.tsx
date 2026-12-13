import { IMAGE_MANIFEST, type ImageName } from "./imageManifest.generated";

type ResponsiveImageProps = {
  name: ImageName;
  /** Texte alternatif traduit (obligatoire : SEO + accessibilité). Chaîne vide si purement décorative. */
  alt: string;
  /** Taille d'affichage pour le choix de la source (attribut `sizes`). */
  sizes?: string;
  /** true pour l'image principale visible au chargement (pas de lazy-loading). */
  priority?: boolean;
  className?: string;
};

const IMAGES_PATH = "/images";

function buildSrcSet(name: ImageName, format: "avif" | "webp") {
  return IMAGE_MANIFEST[name].widths.map((w) => `${IMAGES_PATH}/${name}-${w}.${format} ${w}w`).join(", ");
}

/** Image optimisée : AVIF puis WebP, plusieurs largeurs, dimensions fixes (pas de décalage de mise en page). */
export function ResponsiveImage({ name, alt, sizes = "100vw", priority = false, className = "" }: ResponsiveImageProps) {
  const { width, height } = IMAGE_MANIFEST[name];

  return (
    <picture>
      <source type="image/avif" srcSet={buildSrcSet(name, "avif")} sizes={sizes} />
      <img
        src={`${IMAGES_PATH}/${name}-${width}.webp`}
        srcSet={buildSrcSet(name, "webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={className}
      />
    </picture>
  );
}
