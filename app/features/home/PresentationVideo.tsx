import { PRESENTATION_VIDEOS } from "~/config/media";
import { useI18n } from "~/i18n/useI18n";
import { Container } from "~/shared/ui/Container";

/** Vidéo institutionnelle : n'apparaît que si un fichier existe pour la langue. */
export function PresentationVideo() {
  const { locale, t } = useI18n();
  const source = PRESENTATION_VIDEOS[locale];
  if (!source) return null;

  return (
    <section className="pt-24">
      <Container>
        <video controls preload="metadata" className="aspect-video w-full border border-gold-500/40" aria-label={t.pages.home.hero.videoTitle}>
          <source src={source} type="video/mp4" />
        </video>
      </Container>
    </section>
  );
}
