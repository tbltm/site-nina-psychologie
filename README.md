# Site de Nina

Site vitrine multilingue (ukrainien, russe, anglais), construit avec [Astro](https://astro.build) : HTML statique, aucun JavaScript côté visiteur.

## Commandes

```sh
npm install      # une seule fois
npm run dev      # aperçu local sur http://localhost:4321/uk/
npm run build    # génère le site dans dist/
```

## Où modifier quoi

| Quoi | Où |
| --- | --- |
| Textes des pages | `src/content/pages/<langue>/<page>.md` (titre, description, contenu, FAQ) |
| Menu, boutons, libellés | `src/i18n/config.ts` |
| Liens Telegram, agenda, email | `contact` dans `src/i18n/config.ts` |
| Nom de domaine | `SITE` dans `astro.config.mjs` |
| En-tête SEO, données structurées, mise en page | `src/layouts/Base.astro` |

## SEO et GEO déjà en place

- Une URL par langue (`/uk/`, `/ru/`, `/en/`), balises `hreflang` croisées + `x-default`, `canonical`.
- `sitemap-index.xml` multilingue, `robots.txt` ouvert aux moteurs et aux assistants, `llms.txt` généré depuis le contenu.
- JSON-LD schema.org : `Person`, `ProfessionalService`, `WebPage`, `BreadcrumbList`, `FAQPage` (si la page a une FAQ).
- Aucune police ni script externe ; CSS intégré dans chaque page.

## Reste à faire

Les `TODO` dans le code et le contenu : nom, domaine, liens, textes, service de formulaire, interface d'édition pour Nina.

## Mise en ligne (Cloudflare)

- Hébergé comme site statique sur Cloudflare (Workers, fichiers statiques) : configuration dans `wrangler.jsonc`. Commande de build : `npm run build`, commande de déploiement : `npx wrangler deploy`, dossier de sortie : `dist`. La version de Node est fixée dans `.node-version`.
- **Préversion** : le site est fermé aux moteurs et aux assistants IA (en-tête `X-Robots-Tag` dans `public/_headers`, balise meta noindex et `robots.txt` « Disallow: / »). Le jour du lancement : passer `preview` à `false` dans `src/i18n/config.ts`, supprimer `public/_headers` et remplacer `SITE` dans `astro.config.mjs` par le vrai domaine.

## Formulaire de qualification (privé)

Le formulaire est une page plein écran, une question par écran, à une adresse privée : `/<langue>/q/7q7jshyzknrh/`
(définie par `path` dans `src/data/qform.json`). Il n'est en lien nulle part sur le site, n'est pas dans le sitemap
et n'est jamais indexé : Nina envoie le lien par email. Pour changer l'adresse, renommer le dossier
`src/pages/[lang]/q/7q7jshyzknrh/` et la valeur `path`. Les réponses partent vers `/api/contact` (`worker/index.js`),
qui envoie un email à Nina puis affiche l'écran de fin. Rien n'est stocké.

Pour activer l'envoi (une fois le nom de domaine sur Cloudflare) :
1. Cloudflare > Email Service : ajouter le domaine du site (onboarding du domaine d'envoi).
2. Vérifier l'adresse email de Nina comme destinataire (obligatoire sur l'offre gratuite).
3. Workers > site-nina-psychologie > Settings > Variables : `MAIL_FROM` (ex. `form@<domaine>`) et `MAIL_TO` (adresse de Nina).

Tant que ce n'est pas fait, un envoi renvoie vers la page d'erreur.
Les numéros de crise sont dans `src/data/crisis-lines.ts` (à revérifier avant le lancement).
