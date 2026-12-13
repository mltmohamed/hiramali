import type { ReactNode } from "react";
import { CONTACT_FIELDS, type ContactFieldName } from "../../../contract/contact";

const CONTROL_CLASS =
  "w-full rounded-[2px] border border-white/20 bg-ink-950 px-4 py-3 text-white transition-colors focus:border-gold-400 aria-[invalid=true]:border-red-400";

/** Propriétés communes à tous les contrôles : accessibilité et limites. */
export function controlProps(name: ContactFieldName, error?: string) {
  return {
    id: `contact-${name}`,
    name,
    required: CONTACT_FIELDS[name].required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `contact-${name}-error` : undefined,
    className: CONTROL_CLASS,
  };
}

type FormFieldProps = { name: ContactFieldName; label: string; error?: string; children: ReactNode; className?: string };

export function FormField({ name, label, error, children, className = "" }: FormFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={`contact-${name}`} className="text-sm font-semibold text-mist-300">
        {label}
        {CONTACT_FIELDS[name].required && <span className="text-gold-400"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`contact-${name}-error`} className="text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
