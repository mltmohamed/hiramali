import type { Locale } from "../locales";
import { en } from "./en";
import { fr, type Dictionary } from "./fr";

const DICTIONARIES: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export type { Dictionary };
