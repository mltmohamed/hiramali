/**
 * Génère les visuels SEO servis depuis public/ :
 *   - og-image-fr.jpg / og-image-en.jpg : aperçu de partage (1200 × 630)
 *   - logo-512.png : logo désigné à Google (données structurées Organization)
 *   - favicon.ico (16/32/48), favicon-96.png, apple-touch-icon.png, icon-192.png, icon-512.png
 * Les chemins sont repris dans app/config/seo.ts : les garder alignés.
 *
 * Usage : npm run seo-assets
 */
import { writeFile } from "node:fs/promises";
import sharp from "sharp";
import { centeredText, COLORS, goldGradient, mountainMark } from "./brandSvg.mjs";

const OUTPUT_DIR = "public";
const FAVICON_SVG = "public/favicon.svg";

/** Textes des aperçus de partage (mêmes formulations que le pied de page). */
const SHARE_TEXTS = {
  fr: { activities: "Or · Produits chimiques · EPI", place: "Bamako, Mali" },
  en: { activities: "Gold · Chemicals · PPE", place: "Bamako, Mali" },
};

function svgDocument(width, height, body) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    ${goldGradient("gold")}
    <radialGradient id="glow" cx="0.5" cy="0.32" r="0.6">
      <stop offset="0" stop-color="${COLORS.gold500}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${COLORS.gold500}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="${COLORS.ink}"/>
  <rect width="${width}" height="${height}" fill="url(#glow)"/>
  ${body}
</svg>`);
}

function shareImageSvg({ activities, place }) {
  const center = 600;
  return svgDocument(1200, 630, `
    <rect x="28" y="28" width="1144" height="574" fill="none" stroke="${COLORS.gold500}" stroke-opacity="0.35" stroke-width="2"/>
    ${mountainMark({ x: center - 105, y: 92, width: 210, fill: "url(#gold)" })}
    ${centeredText({ text: "HIRA", centerX: center, baselineY: 330, size: 118, fill: "url(#gold)", letterSpacing: 0.04 })}
    ${centeredText({ text: "COMPANY", centerX: center, baselineY: 384, size: 32, weight: "medium", fill: COLORS.gold400, letterSpacing: 0.5 })}
    <rect x="${center - 60}" y="424" width="120" height="2" fill="${COLORS.gold500}"/>
    ${centeredText({ text: activities, centerX: center, baselineY: 492, size: 34, weight: "medium", fill: "#EDEDED", letterSpacing: 0.04 })}
    ${centeredText({ text: place, centerX: center, baselineY: 546, size: 26, weight: "medium", fill: COLORS.gold300, letterSpacing: 0.12 })}
  `);
}

function logoSvg() {
  const center = 256;
  return svgDocument(512, 512, `
    ${mountainMark({ x: center - 120, y: 96, width: 240, fill: "url(#gold)" })}
    ${centeredText({ text: "HIRA", centerX: center, baselineY: 350, size: 104, fill: "url(#gold)", letterSpacing: 0.04 })}
    ${centeredText({ text: "COMPANY", centerX: center, baselineY: 404, size: 30, weight: "medium", fill: COLORS.gold400, letterSpacing: 0.5 })}
  `);
}

async function writeShareImages() {
  for (const [locale, texts] of Object.entries(SHARE_TEXTS)) {
    const file = `${OUTPUT_DIR}/og-image-${locale}.jpg`;
    await sharp(shareImageSvg(texts)).jpeg({ quality: 86, mozjpeg: true }).toFile(file);
    console.log(`✓ ${file}`);
  }
}

async function writeLogo() {
  const file = `${OUTPUT_DIR}/logo-512.png`;
  await sharp(logoSvg()).png({ compressionLevel: 9 }).toFile(file);
  console.log(`✓ ${file}`);
}

/** Icônes carrées rendues depuis favicon.svg (fond noir plein pour Apple, qui arrondit lui-même). */
async function writeIcons() {
  const icons = [
    { name: "favicon-96.png", size: 96 },
    { name: "icon-192.png", size: 192 },
    { name: "icon-512.png", size: 512 },
    { name: "apple-touch-icon.png", size: 180, flatten: true },
  ];
  for (const { name, size, flatten } of icons) {
    let image = sharp(FAVICON_SVG, { density: (72 * size) / 64 }).resize(size, size);
    if (flatten) image = image.flatten({ background: COLORS.ink });
    await image.png({ compressionLevel: 9 }).toFile(`${OUTPUT_DIR}/${name}`);
    console.log(`✓ ${OUTPUT_DIR}/${name}`);
  }
}

/**
 * favicon.ico multi-tailles (16, 32, 48) : demandé d'office à la racine par Google
 * et de nombreux navigateurs/outils. Chaque entrée embarque un PNG (format ICO moderne).
 */
async function writeFaviconIco() {
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(
    sizes.map((size) =>
      sharp(FAVICON_SVG, { density: (72 * size) / 64 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer(),
    ),
  );
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // réservé
  header.writeUInt16LE(1, 2); // type : icône
  header.writeUInt16LE(sizes.length, 4);
  const entries = [];
  let offset = 6 + 16 * sizes.length;
  sizes.forEach((size, index) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0); // largeur
    entry.writeUInt8(size, 1); // hauteur
    entry.writeUInt16LE(1, 4); // plans
    entry.writeUInt16LE(32, 6); // bits par pixel
    entry.writeUInt32LE(pngs[index].length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += pngs[index].length;
    entries.push(entry);
  });
  const file = `${OUTPUT_DIR}/favicon.ico`;
  await writeFile(file, Buffer.concat([header, ...entries, ...pngs]));
  console.log(`✓ ${file}`);
}

await writeShareImages();
await writeLogo();
await writeIcons();
await writeFaviconIco();
