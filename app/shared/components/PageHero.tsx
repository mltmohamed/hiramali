import type { ImageName } from "~/shared/media/imageManifest.generated";
import { ResponsiveImage } from "~/shared/media/ResponsiveImage";
import { Container } from "~/shared/ui/Container";
import { SectionHeading } from "~/shared/ui/SectionHeading";

type PageHeroProps = { image: ImageName; imageAlt: string; title: string; intro?: string };

/** Bandeau d'en-tête des pages intérieures (porte le titre h1). */
export function PageHero({ image, imageAlt, title, intro }: PageHeroProps) {
  return (
    <section className="grain relative isolate flex min-h-[60svh] items-end overflow-hidden pt-(--header-height) clip-diagonal-bottom">
      <ResponsiveImage name={image} alt={imageAlt} priority className="absolute inset-0 -z-20 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/75 to-ink-950/40" />
      <Container className="hero-rise pt-16 pb-24">
        <SectionHeading as="h1" eyebrow="HIRA COMPANY" title={title} intro={intro} />
      </Container>
    </section>
  );
}
