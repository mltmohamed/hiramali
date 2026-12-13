export declare const CONTACT_ACTIVITIES: readonly ["gold", "chemicals", "ppe", "other"];
export type ContactActivity = (typeof CONTACT_ACTIVITIES)[number];

export type ContactFieldName = "name" | "company" | "email" | "phone" | "activity" | "subject" | "message";
export declare const CONTACT_FIELDS: Record<ContactFieldName, { required: boolean; max: number }>;

export declare const HONEYPOT_FIELD: "website";

export type ContactValues = Record<ContactFieldName, string>;
export type ContactErrorCode = "required" | "email" | "phone" | "tooLong";
export declare function validateContact(
  values: Partial<ContactValues>,
): Partial<Record<ContactFieldName, ContactErrorCode>>;
