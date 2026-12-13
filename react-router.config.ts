import type { Config } from "@react-router/dev/config";

export default {
  // Site 100 % statique : chaque page est pré-générée en HTML au build
  // (SEO optimal), puis servie par Nginx. Aucun serveur Node pour le rendu.
  ssr: false,
  prerender: true,
} satisfies Config;
