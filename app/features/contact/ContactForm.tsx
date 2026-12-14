import { Send } from "lucide-react";
import { CONTACT_ACTIVITIES, CONTACT_FIELDS, HONEYPOT_FIELD, type ContactFieldName } from "../../../contract/contact";
import { useI18n } from "~/i18n/useI18n";
import { Button } from "~/shared/ui/Button";
import { controlProps, FormField } from "./FormField";
import { useContactForm } from "./useContactForm";

const INPUTS = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "company", type: "text", autoComplete: "organization" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "phone", type: "tel", autoComplete: "tel" },
] as const;

export function ContactForm() {
  const { t } = useI18n();
  const texts = t.pages.contact.form;
  const { values, errors, status, setValue, submit } = useContactForm();

  const errorFor = (field: ContactFieldName) => {
    const code = errors[field];
    return code ? texts.errors[code] : undefined;
  };
  const field = (name: ContactFieldName) => ({
    ...controlProps(name, errorFor(name)),
    value: values[name],
    onChange: (event: { target: { value: string } }) => setValue(name, event.target.value),
  });
  const statusMessage = status === "success" || status === "failure" || status === "rateLimited" ? texts[status] : "";
  const statusClass = status === "success" ? "border-green-400/60 text-green-200" : "border-red-400/60 text-red-200";

  return (
    <form data-hide-whatsapp onSubmit={submit} noValidate method="post" action="/api/contact" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-bold">{texts.title}</h2>
        <p className="text-sm text-mist-300">{texts.requiredHint}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {INPUTS.map((input) => (
          <FormField key={input.name} name={input.name} label={texts.labels[input.name]} error={errorFor(input.name)}>
            <input type={input.type} autoComplete={input.autoComplete} maxLength={CONTACT_FIELDS[input.name].max} {...field(input.name)} />
          </FormField>
        ))}
        <FormField name="activity" label={texts.labels.activity} error={errorFor("activity")}>
          <select {...field("activity")}>
            <option value="">{texts.activityPlaceholder}</option>
            {CONTACT_ACTIVITIES.map((activity) => (
              <option key={activity} value={activity}>
                {texts.activities[activity]}
              </option>
            ))}
          </select>
        </FormField>
        <FormField name="subject" label={texts.labels.subject} error={errorFor("subject")}>
          <input type="text" maxLength={CONTACT_FIELDS.subject.max} {...field("subject")} />
        </FormField>
        <FormField name="message" label={texts.labels.message} error={errorFor("message")} className="sm:col-span-2">
          <textarea rows={6} maxLength={CONTACT_FIELDS.message.max} {...field("message")} />
        </FormField>
      </div>

      {/* Piège à robots : masqué aux humains et aux lecteurs d'écran. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" size="lg" disabled={status === "sending"} icon={<Send size={16} />} className="self-start">
        {status === "sending" ? texts.sending : texts.submit}
      </Button>

      <p role="status" className={statusMessage ? `border p-4 ${statusClass}` : "sr-only"}>
        {statusMessage}
      </p>
      <p className="text-xs leading-relaxed text-white/60">{texts.privacy}</p>
    </form>
  );
}
