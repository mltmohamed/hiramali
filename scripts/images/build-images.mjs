/**
 * Génère les images optimisées du site (AVIF + WebP, plusieurs largeurs)
 * à partir des visuels sources, et écrit le manifeste TypeScript
 * consommé par le composant <ResponsiveImage>.
 *
 * Usage : npm run images
 */
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { CROPS, TARGET_WIDTHS } from "./crops.config.mjs";

const OUTPUT_DIR = "public/images";
const MANIFEST_PATH = "app/shared/media/imageManifest.generated.ts";

/** Floute des zones de la source (coordonnées en pixels), ex. des marques tierces. */
async function loadSource({ source, blur = [] }) {
  if (!blur.length) return source;
  const patches = await Promise.all(
    blur.map(async (area) => ({ input: await sharp(source).extract(area).blur(9).toBuffer(), left: area.left, top: area.top })),
  );
  return sharp(source).composite(patches).png().toBuffer();
}

async function exportCrop(crop) {
  const input = await loadSource(crop);
  const widths = [...new Set(TARGET_WIDTHS.map((w) => Math.min(w, crop.width)))];
  const height = (w) => Math.round((crop.height * w) / crop.width);

  for (const width of widths) {
    let base = sharp(input)
      .extract({ left: crop.left, top: crop.top, width: crop.width, height: crop.height })
      .resize({ width, kernel: "lanczos3" });
    if (crop.adjust) base = base.modulate(crop.adjust);
    await base.clone().avif({ quality: 55, effort: 6 }).toFile(`${OUTPUT_DIR}/${crop.name}-${width}.avif`);
    await base.clone().webp({ quality: 80 }).toFile(`${OUTPUT_DIR}/${crop.name}-${width}.webp`);
  }

  return [crop.name, { widths, width: widths.at(-1), height: height(widths.at(-1)) }];
}

await mkdir(OUTPUT_DIR, { recursive: true });
const entries = [];
for (const crop of CROPS) {
  entries.push(await exportCrop(crop));
  console.log(`✓ ${crop.name}`);
}

const manifest = `// Fichier généré par scripts/images/build-images.mjs — ne pas modifier à la main.
export const IMAGE_MANIFEST = ${JSON.stringify(Object.fromEntries(entries), null, 2)} as const;

export type ImageName = keyof typeof IMAGE_MANIFEST;
`;
await writeFile(MANIFEST_PATH, manifest);
console.log(`Manifeste écrit : ${MANIFEST_PATH}`);
