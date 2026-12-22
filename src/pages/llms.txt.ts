import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { locales, pages, pageUrl, localeNames } from '../i18n/config';
import { isCountryLocale, visibleHub, visibleCountries, hubUrl, countryUrl } from '../i18n/countries';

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
    const hub = await visibleHub(lang);
    if (hub && isCountryLocale(lang)) {
      lines.push(`- [${hub.data.heading}](${new URL(hubUrl(lang), site).href}): ${hub.data.description}`);
      for (const c of await visibleCountries(lang)) lines.push(`- [${c.data.heading}](${new URL(countryUrl(lang, c), site).href}): ${c.data.description}`);
    }
    lines.push('');
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
