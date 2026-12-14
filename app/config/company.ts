/**
 * Informations VÉRIFIÉES sur HIRA COMPANY (brochure + confirmations client).
 * Ne rien ajouter ici sans justificatif : ces données alimentent
 * l'affichage, les liens d'appel/email et les données structurées SEO.
 */
export const COMPANY = {
  name: "HIRA COMPANY",
  email: "nsissoko@infoshiracommali.com",
  phones: [
    { display: "+223 69 69 30 30", href: "tel:+22369693030" },
    { display: "+223 76 05 04 22", href: "tel:+22376050422" },
  ],
  /** Numéro WhatsApp (+223 76 05 04 22) au format attendu par wa.me. */
  whatsappUrl: "https://wa.me/22376050422",
  /** Ville uniquement : aucune adresse exacte fournie, donc pas de carte. */
  city: "Bamako",
  country: "Mali",
  countryCode: "ML",
} as const;
