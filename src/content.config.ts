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
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    // Blocs propres à la page d'accueil (direction artistique « Sable et sauge »).
    home: z
      .object({
        eyebrow: z.string(),
        intro: z.string(),
        quote: z.string(),
        quoteNote: z.string(),
        reassurance: z.array(z.string()).max(3),
        topicsTitle: z.string(),
        topics: z.array(z.string()).min(1),
        stepsTitle: z.string(),
        steps: z.array(z.object({ title: z.string(), text: z.string() })).length(3),
        aboutTitle: z.string(),
        aboutText: z.string(),
        aboutLink: z.string(),
      })
      .optional(),
  }),
});

export const collections = { pages };
