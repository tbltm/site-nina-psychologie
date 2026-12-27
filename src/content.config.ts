import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Une page = un fichier Markdown par langue : src/content/pages/<langue>/<page>.md
 * C'est ce que Nina modifiera via l'interface d'édition.
 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().max(160),
    heading: z.string(),
    // Portrait en tête de page (src vide = emplacement provisoire)
    portrait: z.object({ src: z.string().optional(), alt: z.string() }).optional(),
    faqTitle: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    // Page Accompagnement : une situation = une image et un texte côte à côte, l'image passant d'un côté à l'autre.
    situations: z
      .array(
        z.object({
          id: z.string(), // ancre de la section, la même que dans les thèmes de l'accueil
          title: z.string(),
          image: z.string(), // ex. /images/support/crises.svg (dans public/), format 4:3
          alt: z.string(),
          quote: z.string(),
          text: z.array(z.string()).min(1), // un élément = un paragraphe
        }),
      )
      .optional(),
    // Blocs propres à la page d'accueil (direction artistique « Sable et sauge »).
    home: z
      .object({
        eyebrow: z.string(),
        intro: z.string(),
        quoteEyebrow: z.string().optional(),
        quotes: z.array(z.string()).min(1), // défilent l'une après l'autre (6 s chacune)
        quoteNote: z.string(),
        // Chaque élément : un texte (coche) ou { text, icon } pour une icône
        reassurance: z.array(z.union([z.string(), z.object({ text: z.string(), icon: z.string() })])).max(3),
        topicsTitle: z.string(),
        topicsIntro: z.string().optional(),
        topicsLink: z.string(), // ex. « Learn more »
        topicsLimits: z.string().optional(), // ce que Nina ne prend pas en charge, affiché sous les cartes
        // icon : compass, suitcase, hourglass, knot, sprout ou leaf
        topics: z.array(z.object({ id: z.string(), title: z.string(), text: z.string(), icon: z.string() })).min(1), // id = ancre de la section sur la page Accompagnement
        stepsTitle: z.string(),
        stepsIntro: z.string(),
        stepLabel: z.string(), // ex. « Step » : affiché « Step 1 », « Step 2 »…
        steps: z.array(z.object({ title: z.string(), text: z.string() })).min(3).max(4),
        stepsOutro: z.string().optional(),
        aboutTitle: z.string(),
        aboutText: z.array(z.string()).min(1), // un élément = un paragraphe
        aboutPhoto: z.string().optional(), // ex. /images/nina.webp (dans public/) ; sinon emplacement vide
        aboutPhotoAlt: z.string().optional(),
        aboutLink: z.string(),
      })
      .optional(),
  }),
});

const sources = z.array(z.object({ label: z.string(), url: z.url() }));

/**
 * Une page pays = un fichier par langue : src/content/countries/<uk|ru|en>/<pays>.md
 * Le même nom de fichier dans les trois langues relie les versions entre elles (hreflang).
 * Tout ce qui est ici doit être propre au pays. Contrôle : npm run check:countries
 */
const countries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/countries' }),
  schema: z.object({
    ready: z.boolean(), // false = brouillon, visible seulement sur la préversion
    order: z.number(),
    urlSlug: z.string().regex(/^[a-z-]+$/), // adresse de la page (« slug » est réservé par Astro : il remplacerait l'identifiant)
    crisisCountry: z.string(), // nom du pays dans src/data/crisis-lines.ts
    flag: z.string().regex(/^[A-Z]{2}$/), // code ISO du pays, ex. DE : affiche son drapeau
    // Photo de la capitale : bandeau fin avant le tableau. Fichiers -960 et -1920 dans public/images/pays/ (voir README)
    banner: z.object({ image: z.string(), alt: z.string(), author: z.string(), authorUrl: z.url(), license: z.string(), licenseUrl: z.url() }).optional(),
    primaryQuery: z.string(), // la recherche Google que vise cette page, et aucune autre
    name: z.string(), // « Німеччина »
    title: z.string().max(60),
    description: z.string().max(160),
    heading: z.string(),
    intro: z.string(),
    teaser: z.string(), // phrase affichée sur la page d'ensemble
    facts: z.array(z.object({ label: z.string(), value: z.string() })).min(4),
    livedTitle: z.string(),
    livedIntro: z.string(),
    lived: z.array(z.object({ title: z.string(), quote: z.string(), text: z.string() })).min(3).max(5),
    careTitle: z.string(),
    careIntro: z.string(),
    care: z.array(z.object({ title: z.string(), text: z.string() })).min(3),
    careOutro: z.string(),
    faqTitle: z.string(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(4), // questions propres au pays uniquement
    ctaTitle: z.string(),
    ctaSub: z.string(),
    checkedOn: z.coerce.date(),
    sources: sources.min(2),
  }),
});

/** Page d'ensemble « Ukrainiens à l'étranger » : les thèmes communs à tous les pays vivent ici, et seulement ici. */
const countryHub = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/country-hub' }),
  schema: z.object({
    ready: z.boolean(),
    title: z.string().max(60),
    description: z.string().max(160),
    heading: z.string(),
    intro: z.string(),
    themesTitle: z.string(),
    themes: z.array(z.object({ title: z.string(), quote: z.string(), text: z.string() })).min(4),
    ctaTitle: z.string(),
    ctaSub: z.string(),
  }),
});

export const collections = { pages, countries, countryHub };
