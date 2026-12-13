import { useI18n } from "~/i18n/useI18n";
import { PageHero } from "~/shared/components/PageHero";
import { Container } from "~/shared/ui/Container";
import { ContactDetails } from "./ContactDetails";
import { ContactForm } from "./ContactForm";

export function ContactPage() {
  const { t } = useI18n();
  const texts = t.pages.contact;

  return (
    <>
      <PageHero image="engins-miniers-mine-ciel-ouvert" imageAlt={texts.imageAlt} title={texts.heading} intro={texts.intro} />
      <section className="py-20">
        <Container className="grid items-start gap-12 lg:grid-cols-[2fr_1fr]">
          <ContactForm />
          <ContactDetails />
        </Container>
      </section>
    </>
  );
}
