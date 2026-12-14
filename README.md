# HIRA COMPANY — site vitrine

Site corporate bilingue (FR/EN) de HIRA COMPANY — *Votre satisfaction, notre priorité.*

## Stack
React 19 · React Router 8 (mode framework, pré-rendu statique) · TypeScript · Vite · Tailwind CSS 4 · Lucide · Motion

## Démarrer
```bash
npm install
cp .env.example .env   # renseigner VITE_SITE_URL
npm run dev            # http://localhost:5173 → redirige vers /fr/
npm run typecheck
npm run build          # pages HTML statiques dans build/client/
npm run images         # régénère public/images depuis assets-src/ (AVIF + WebP)
npm run seo-assets     # régénère image de partage, logo Google et icônes (public/)
```

## Organisation
```
app/
  config/        pages & URLs localisées, infos entreprise vérifiées, URL du site
  i18n/          langues, dictionnaires fr/en (typés), hook useI18n
  features/      une page = un dossier (home, about, activities, values, contact)
  shared/        brand (logo), ui (boutons, cartes…), layout (header, footer), media, motion, seo
  routes/        modules de route fins (meta + rendu de la page)
  routes.ts      routes générées depuis config/pages.ts (/fr/…, /en/…)
```

## Ajouter une traduction
Ajouter la clé dans `app/i18n/dictionaries/fr.ts` : TypeScript signale alors la clé manquante dans `en.ts`.

## Formulaire de contact (API)
Le formulaire envoie `POST /api/contact` à une petite API Node (`server/`) qui transmet la demande par email (SMTP).
```bash
npm --prefix server install
cp .env.example .env    # renseigner SMTP_HOST, SMTP_USER, SMTP_PASSWORD
npm run api             # http://localhost:3001 (relayé par Vite en développement)
npm test                # tests de l'API
```
Sans configuration SMTP, l'API refuse de démarrer et le formulaire affiche un message d'échec (jamais un faux succès).
Règles de validation communes au site et à l'API : `contract/contact.js`.

## Déploiement (VPS, Caddy + Docker)
1. `VITE_SITE_URL=https://hiracompanymali.com npm run build`
2. Copier dans `/opt/hira` : le contenu de `deploy/`, `server/` (sans node_modules), `contract/`, et `build/client` sous le nom `dist`.
3. `docker compose up -d` (site seul) ; avec SMTP renseigné dans `.env` : `docker compose --profile email up -d --build`.
4. `deploy/hira.caddy` → `/opt/proxy/sites/`, puis recharger Caddy.
