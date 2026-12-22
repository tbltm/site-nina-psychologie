import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { preview, type Locale } from './config';

/**
 * Pages par pays : ukrainien et russe seulement (Nina ne consulte pas en anglais).
 * Page d'ensemble : /uk/za-kordonom/ ; page pays : /uk/za-kordonom/nimechchyna/
 */
export const countryLocales = ['uk', 'ru'] as const;
export type CountryLocale = (typeof countryLocales)[number];
export const isCountryLocale = (lang: Locale): lang is CountryLocale => (countryLocales as readonly string[]).includes(lang);

/** Libellés et blocs communs à toutes les pages pays. À garder courts : tout le reste doit être propre au pays. */
export const countryUi = {
  uk: {
    hubSlug: 'za-kordonom',
    hubLabel: 'Українцям за кордоном',
    allCountries: 'Усі країни',
    crumbs: 'Ви тут',
    factsTitle: 'Коротко',
    themesLink: 'Про тугу за домом, сумніви та життя між двома країнами',
    aboutTitle: 'Хто з вами говоритиме',
    about: 'Мене звати Ніна. Я вивчала психологію в Ніжинському університеті, працюю в когнітивно-поведінковому підході (КПТ) і сама живу в еміграції.',
    aboutLink: 'Більше про мене',
    pricingLink: 'Як проходять зустрічі та скільки коштують',
    crisisTitle: 'Якщо допомога потрібна зараз',
    crisisIntro: 'Я не працюю з невідкладними станами. Якщо вам або комусь поруч загрожує небезпека, телефонуйте:',
    emergency: 'Екстрена допомога',
    helpline: 'Лінія підтримки',
    othersTitle: 'Інші країни',
    countriesTitle: 'Оберіть свою країну',
    sources: 'Джерела',
    checked: 'Перевірено',
    ctaNote: 'Готуватися не потрібно. Зупинитися можна будь-коли.',
  },
  ru: {
    hubSlug: 'za-rubezhom',
    hubLabel: 'Украинцам за рубежом',
    allCountries: 'Все страны',
    crumbs: 'Вы здесь',
    factsTitle: 'Коротко',
    themesLink: 'О тоске по дому, сомнениях и жизни между двумя странами',
    aboutTitle: 'Кто будет с вами говорить',
    about: 'Меня зовут Нина. Я изучала психологию в Нежинском университете, работаю в когнитивно-поведенческом подходе (КПТ) и сама живу в эмиграции.',
    aboutLink: 'Подробнее обо мне',
    pricingLink: 'Как проходят встречи и сколько они стоят',
    crisisTitle: 'Если помощь нужна прямо сейчас',
    crisisIntro: 'Я не работаю с неотложными состояниями. Если вам или кому-то рядом угрожает опасность, звоните:',
    emergency: 'Экстренная помощь',
    helpline: 'Линия поддержки',
    othersTitle: 'Другие страны',
    countriesTitle: 'Выберите свою страну',
    sources: 'Источники',
    checked: 'Проверено',
    ctaNote: 'Готовиться не нужно. Остановиться можно в любой момент.',
  },
} satisfies Record<CountryLocale, unknown>;

export type Country = CollectionEntry<'countries'>;
export const countryKey = (c: Country) => c.id.split('/')[1];
export const hubUrl = (lang: CountryLocale) => `/${lang}/${countryUi[lang].hubSlug}/`;
export const countryUrl = (lang: CountryLocale, c: Country) => `${hubUrl(lang)}${c.data.urlSlug}/`;

/** Les brouillons (ready: false) n'existent que sur la préversion : au lancement, ils disparaissent du site. */
export async function visibleCountries(lang?: CountryLocale): Promise<Country[]> {
  const all = await getCollection('countries', (c) => (c.data.ready || preview) && (!lang || c.id.startsWith(`${lang}/`)));
  const seen = new Map<string, string>();
  for (const c of all) {
    // Une requête principale = une seule page, sinon les pages se concurrencent dans Google.
    const k = `${c.id.split('/')[0]}|${c.data.primaryQuery.toLowerCase()}`;
    if (seen.has(k)) throw new Error(`Même requête principale « ${c.data.primaryQuery} » pour ${seen.get(k)} et ${c.id}`);
    seen.set(k, c.id);
  }
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Liens du pied de page vers toutes les pages pays. En anglais, où elles n'existent pas, on renvoie vers l'ukrainien. */
export async function footerCountries(lang: Locale) {
  const target: CountryLocale = isCountryLocale(lang) ? lang : 'uk';
  const names = new Intl.DisplayNames([lang], { type: 'region' });
  const links = (await visibleCountries(target)).map((c) => ({
    flag: c.data.flag,
    href: countryUrl(target, c),
    name: isCountryLocale(lang) ? c.data.name : names.of(c.data.flag)!,
  }));
  return {
    links,
    target,
    hub: (await visibleHub(target)) ? hubUrl(target) : undefined,
    title: isCountryLocale(lang) ? countryUi[lang].hubLabel : 'For Ukrainians abroad (in Ukrainian)',
    all: isCountryLocale(lang) ? countryUi[lang].allCountries : 'All countries',
  };
}

export async function visibleHub(lang: Locale) {
  if (!isCountryLocale(lang)) return undefined;
  const hub = await getEntry('countryHub', lang);
  return hub && (hub.data.ready || preview) ? hub : undefined;
}
