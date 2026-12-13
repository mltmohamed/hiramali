import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import {
  CONTACT_ACTIVITIES,
  HONEYPOT_FIELD,
  validateContact,
  type ContactFieldName,
  type ContactValues,
} from "../../../contract/contact";
import { useI18n } from "~/i18n/useI18n";
import { sendContactRequest, type SendResult } from "./sendContactRequest";

const EMPTY: ContactValues = { name: "", company: "", email: "", phone: "", activity: "", subject: "", message: "" };

export type FormStatus = "idle" | "sending" | SendResult;

/** État, validation, préremplissage et envoi du formulaire de contact. */
export function useContactForm() {
  const { locale, t } = useI18n();
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ReturnType<typeof validateContact>>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  // Préremplissage depuis un bouton « Demander un devis » (après hydratation).
  useEffect(() => {
    const activity = CONTACT_ACTIVITIES.find((value) => value === searchParams.get("activity"));
    const isQuote = searchParams.has("quote");
    setValues((current) => ({
      ...current,
      activity: activity ?? current.activity,
      subject: isQuote && !current.subject ? t.pages.contact.form.quoteSubject : current.subject,
    }));
  }, [searchParams, t]);

  function setValue(field: ContactFieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const honeypot = String(new FormData(form).get(HONEYPOT_FIELD) ?? "");
    setStatus("sending");
    const result = await sendContactRequest(values, honeypot, locale);
    setStatus(result);
    if (result === "success") setValues(EMPTY);
  }

  return { values, errors, status, setValue, submit };
}
