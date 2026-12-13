import type { Dictionary } from "../fr";
import { about } from "./about";
import { activities } from "./activities";
import { common } from "./common";
import { contact } from "./contact";
import { home } from "./home";
import { values } from "./values";

export const en: Dictionary = { common, pages: { home, about, activities, values, contact } };
