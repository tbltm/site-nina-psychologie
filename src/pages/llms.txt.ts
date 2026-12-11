import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { locales, pages, pageUrl, localeNames } from '../i18n/config';

// Résumé du site pour les assistants (convention llms.txt), généré depuis le contenu.
export const GET: APIRoute = async ({ site }) => {
  const all = await getCollection('pages');
  const lines = ['# Nina TODO', '', '> TODO : une phrase qui résume l’accompagnement proposé, en anglais.', ''];
  for (const lang of locales) {
    lines.push(`## ${localeNames[lang]}`, '');
    for (const page of pages) {
      const e = all.find((x) => x.id === `${lang}/${page || 'home'}`);
      if (e) lines.push(`- [${e.data.heading}](${new URL(pageUrl(lang, page), site).href}): ${e.data.description}`);
    }
    lines.push('');
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
