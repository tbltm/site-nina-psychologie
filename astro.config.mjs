// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: remplacer par le nom de domaine définitif.
const SITE = 'https://example.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  i18n: {
    locales: ['uk', 'ru', 'en'],
    defaultLocale: 'uk',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // La racine « / » n'est qu'une redirection : on ne la déclare pas.
      filter: (page) => page !== `${SITE}/` && !/\/contact\/(sent|error)\/$/.test(page),
      i18n: {
        defaultLocale: 'uk',
        locales: { uk: 'uk', ru: 'ru', en: 'en' },
      },
    }),
  ],
});
