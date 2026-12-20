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
        stepsEyebrow: z.string(),
        stepsTitle: z.string(),
        stepsIntro: z.string(),
        stepLabel: z.string(), // ex. « Step » : affiché « Step 1 », « Step 2 »…
        steps: z.array(z.object({ title: z.string(), text: z.string() })).min(3).max(4),
        stepsOutro: z.string().optional(),
        aboutEyebrow: z.string(),
        aboutTitle: z.string(),
        aboutText: z.array(z.string()).min(1), // un élément = un paragraphe
        aboutPhoto: z.string().optional(), // ex. /images/nina.webp (dans public/) ; sinon emplacement vide
        aboutPhotoAlt: z.string().optional(),
        aboutLink: z.string(),
      })
      .optional(),
  }),
});

export const collections = { pages };
