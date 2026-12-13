/**
 * Dictionnaire français — langue de référence : sa structure définit le type
 * `Dictionary`. Une clé manquante en anglais bloque la compilation.
 */
import { about } from "./about";
import { activities } from "./activities";
import { common } from "./common";
import { contact } from "./contact";
import { home } from "./home";
import { values } from "./values";

export const fr = { common, pages: { home, about, activities, values, contact } };

export type Dictionary = typeof fr;
