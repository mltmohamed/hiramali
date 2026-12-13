/** Règles du formulaire de contact, communes au site et à l'API (source unique). */
export const CONTACT_ACTIVITIES = ["gold", "chemicals", "ppe", "other"];

export const CONTACT_FIELDS = {
  name: { required: true, max: 100 },
  company: { required: false, max: 120 },
  email: { required: true, max: 160 },
  phone: { required: false, max: 30 },
  activity: { required: true, max: 20 },
  subject: { required: true, max: 150 },
  message: { required: true, max: 4000 },
};

/** Champ piège invisible : rempli uniquement par les robots. */
export const HONEYPOT_FIELD = "website";

const EMAIL_PATTERN = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9 ().-]{6,}$/;

/** Retourne un code d'erreur par champ invalide (objet vide = valide). */
export function validateContact(values) {
  const errors = {};
  for (const [field, rule] of Object.entries(CONTACT_FIELDS)) {
    const value = typeof values[field] === "string" ? values[field].trim() : "";
    if (!value) {
      if (rule.required) errors[field] = "required";
    } else if (value.length > rule.max) errors[field] = "tooLong";
    else if (field === "email" && !EMAIL_PATTERN.test(value)) errors[field] = "email";
    else if (field === "phone" && !PHONE_PATTERN.test(value)) errors[field] = "phone";
    else if (field === "activity" && !CONTACT_ACTIVITIES.includes(value)) errors[field] = "required";
  }
  return errors;
}
