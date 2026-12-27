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

## Pages par pays

Une page par pays d'accueil, en ukrainien, en russe et en anglais, sous une page d'ensemble : `/uk/za-kordonom/nimechchyna/`, `/ru/za-rubezhom/germaniya/`, `/en/ukrainians-abroad/germany/`. Les pages anglaises précisent que les séances se tiennent en ukrainien ou en russe.

Ajouter un pays :
1. Créer `src/content/countries/<langue>/<pays>.md` pour `uk`, `ru` et `en` (même nom de fichier, c'est ce qui relie les langues ; le contrôle refuse un pays incomplet). `germany.md` montre la structure, mais ne pas recopier son texte.
2. Choisir une `primaryQuery` qu'aucune autre page ne vise (le build échoue en cas de doublon) et vérifier que le pays existe dans `src/data/crisis-lines.ts`.
   Renseigner `flag` (code ISO, ex. `DE`) : le drapeau s'affiche tout seul. Pour le bandeau, `banner` attend une photo de la capitale au format 4:1, en deux tailles : `public/images/pays/<nom>-1920.webp` (1920 × 480) et `<nom>-960.webp` (960 × 240). N'utiliser que des photos libres, avec l'auteur et la licence, affichés sur l'image.
3. Lancer `npm run check:countries` : chaque page doit avoir au moins 700 mots et 70 % de texte introuvable sur les autres pages pays et la page d'ensemble.
4. Après relecture par Nina, passer `ready` à `true`. Les brouillons (`ready: false`) sont visibles sur la préversion et disparaissent au lancement. La page d'ensemble a le même réglage, dans `src/content/country-hub/`.

Les thèmes communs à toutes les émigrations (mal du pays, rester ou rentrer…) vivent sur la page d'ensemble, pas sur les pages pays. Les faits sont datés par `checkedOn` : les revérifier deux fois par an.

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
