/**
 * Briques SVG de la marque HIRA, partagées par les visuels SEO générés :
 * emblème (identique à app/shared/brand/MountainMark.tsx) et texte vectorisé
 * en Cinzel, pour un rendu fidèle quelle que soit la machine de build.
 */
import { readFileSync } from "node:fs";
import opentype from "opentype.js";

export const COLORS = { ink: "#050505", ink900: "#171717", gold300: "#FBD96A", gold400: "#F7C52B", gold500: "#D9A51A" };

const FONT_FILES = {
  medium: "node_modules/@fontsource/cinzel/files/cinzel-latin-500-normal.woff",
  bold: "node_modules/@fontsource/cinzel/files/cinzel-latin-700-normal.woff",
};

const fontCache = new Map();
function loadFont(weight) {
  if (!fontCache.has(weight)) {
    const buffer = readFileSync(FONT_FILES[weight]);
    fontCache.set(weight, opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.length)));
  }
  return fontCache.get(weight);
}

/** Dégradé or de la marque (à placer dans <defs>). */
export function goldGradient(id) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FDE8A6"/><stop offset="0.45" stop-color="#F7C52B"/>
    <stop offset="0.75" stop-color="#D9A51A"/><stop offset="1" stop-color="#A97C0F"/>
  </linearGradient>`;
}

/** Emblème « double sommet » (repère 120 × 64), placé en (x, y) avec la largeur voulue. */
export function mountainMark({ x, y, width, fill }) {
  const scale = width / 120;
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path fill="${fill}" fill-rule="evenodd" d="M0 64 L40 18 L54 34 L76 4 L120 64 Z M15 57 L40 29 L55 46 L76 16 L105 57 Z"/>
    <path fill="${fill}" opacity="0.9" d="M58 57 L76 32 L94 57 Z"/>
  </g>`;
}

/**
 * Texte vectorisé centré horizontalement sur `centerX`, ligne de base en `baselineY`.
 * `letterSpacing` est exprimé en fraction de la taille (0.4 = 0.4em).
 */
export function centeredText({ text, centerX, baselineY, size, weight = "bold", fill, letterSpacing = 0 }) {
  const font = loadFont(weight);
  const spacing = letterSpacing * size;
  const glyphs = [...text].map((char) => ({ char, advance: font.getAdvanceWidth(char, size) }));
  const totalWidth = glyphs.reduce((sum, g) => sum + g.advance, 0) + spacing * (glyphs.length - 1);

  let cursor = centerX - totalWidth / 2;
  const paths = glyphs.map(({ char, advance }) => {
    const d = font.getPath(char, cursor, baselineY, size).toPathData(2);
    cursor += advance + spacing;
    return d;
  });
  return `<path fill="${fill}" d="${paths.join(" ")}"/>`;
}
