import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { locales, preview, type Locale } from './config';

/**
 * Pages par pays, en trois langues : chaque pays doit exister en ukrainien, en russe et en anglais.
 * Les pages anglaises précisent que les séances se tiennent en ukrainien ou en russe.
 * Page d'ensemble : /uk/za-kordonom/ ; page pays : /uk/za-kordonom/nimechchyna/
 */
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
  en: {
    hubSlug: 'ukrainians-abroad',
    hubLabel: 'For Ukrainians abroad',
    allCountries: 'All countries',
    crumbs: 'You are here',
    factsTitle: 'At a glance',
    themesLink: 'On homesickness, doubts and life between two countries',
    aboutTitle: 'Who you will be talking to',
    about: 'My name is Nina. I studied psychology at Nizhyn State University in Ukraine, I work with cognitive behavioural therapy (CBT) tools, and I live in emigration myself.',
    aboutLink: 'More about me',
    pricingLink: 'How sessions work and what they cost',
    crisisTitle: 'If you need help right now',
    crisisIntro: 'I do not handle emergencies. If you or someone near you is in danger, call:',
    emergency: 'Emergency services',
    helpline: 'Helpline',
    othersTitle: 'Other countries',
    countriesTitle: 'Choose your country',
    sources: 'Sources',
    checked: 'Checked',
    ctaNote: 'No need to prepare. You can stop at any time.',
  },
} satisfies Record<Locale, unknown>;

export type Country = CollectionEntry<'countries'>;
export const countryKey = (c: Country) => c.id.split('/')[1];
export const hubUrl = (lang: Locale) => `/${lang}/${countryUi[lang].hubSlug}/`;
export const countryUrl = (lang: Locale, c: Country) => `${hubUrl(lang)}${c.data.urlSlug}/`;

/** Les brouillons (ready: false) n'existent que sur la préversion : au lancement, ils disparaissent du site. */
export async function visibleCountries(lang?: Locale): Promise<Country[]> {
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

/** Liens du pied de page vers toutes les pages pays, dans la langue de la page. */
export async function footerCountries(lang: Locale) {
  return {
    links: (await visibleCountries(lang)).map((c) => ({ flag: c.data.flag, href: countryUrl(lang, c), name: c.data.name })),
    hub: (await visibleHub(lang)) ? hubUrl(lang) : undefined,
    title: countryUi[lang].hubLabel,
    all: countryUi[lang].allCountries,
  };
}

export async function visibleHub(lang: Locale) {
  const hub = await getEntry('countryHub', lang);
  return hub && (hub.data.ready || preview) ? hub : undefined;
}
