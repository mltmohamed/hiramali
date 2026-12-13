/**
 * Découpes des collages fournis par le client (assets-src/collages).
 * Seules les zones photographiques sont extraites : aucun texte ni
 * slogan des collages n'est repris (affirmations non vérifiées).
 *
 * Coordonnées en pixels dans l'image source (1672 × 941).
 * name : nom de fichier final (explicite pour le SEO).
 */
const OR = "assets-src/collages/collage-excellence-or.png";
const IMAGES = "assets-src/collages/collage-excellence-images.png";

export const CROPS = [
  // Collage « Excellence minière en images »
  { name: "mine-ciel-ouvert-pelleteuse-coucher-soleil", source: IMAGES, left: 820, top: 0, width: 852, height: 340 },
  { name: "tunnel-minier-eclaire", source: IMAGES, left: 520, top: 0, width: 288, height: 340 },
  { name: "ingenieurs-miniers-equipes-epi", source: IMAGES, left: 0, top: 350, width: 577, height: 288 },
  { name: "lingots-or-raffine-pepites", source: IMAGES, left: 588, top: 350, width: 532, height: 288 },
  { name: "partenariat-commercial-or", source: IMAGES, left: 1132, top: 350, width: 540, height: 288 },
  { name: "usine-traitement-minier-vue-aerienne", source: IMAGES, left: 0, top: 648, width: 615, height: 293 },
  { name: "ouvrier-minier-casque-protection-auditive", source: IMAGES, left: 626, top: 648, width: 450, height: 293 },

  // Collage « Excellence minière en or »
  { name: "engins-miniers-mine-ciel-ouvert", source: OR, left: 0, top: 0, width: 680, height: 300 },
  { name: "travailleurs-miniers-equipes-epi", source: OR, left: 1010, top: 0, width: 662, height: 380 },
  { name: "equipe-terrain-gilets-haute-visibilite", source: OR, left: 0, top: 650, width: 640, height: 222 },
  { name: "installation-traitement-minerai", source: OR, left: 980, top: 700, width: 692, height: 172 },
  { name: "lingots-or-fin", source: OR, left: 0, top: 372, width: 430, height: 205 },

  // Photos libres de droits (voir assets-src/photos/CREDITS.md).
  { name: "futs-industriels-stockage", source: "assets-src/photos/futs-chimiques-stockage.jpg", left: 0, top: 0, width: 1600, height: 900, adjust: { brightness: 0.78, saturation: 0.72 } },
  // Les inscriptions de marque des gants sont floutées (aucune marque tierce sur le site).
  { name: "casque-et-gants-de-protection", source: "assets-src/photos/casque-gants-protection.jpg", left: 0, top: 120, width: 1600, height: 930, adjust: { brightness: 0.88 },
    blur: [
      { left: 312, top: 508, width: 100, height: 62 },
      { left: 228, top: 602, width: 92, height: 56 },
      { left: 500, top: 614, width: 108, height: 58 },
    ] },
];

/** Largeurs générées (jamais au-delà de la largeur source : pas d'agrandissement). */
export const TARGET_WIDTHS = [480, 960];
