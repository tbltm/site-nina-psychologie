// PRÉVERSION : tant que c'est true, le site est fermé aux moteurs de recherche et aux assistants IA
// (balise meta noindex + robots.txt « Disallow: / »). Passer à false le jour du lancement,
// et supprimer public/_headers.
export const preview = true;

export const locales = ['uk', 'ru', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'uk';

/** Nom de chaque langue, écrit dans cette langue (pour le sélecteur). */
export const localeNames: Record<Locale, string> = {
  uk: 'Українська',
  ru: 'Русский',
  en: 'English',
};

/** Forme courte affichée dans le sélecteur (« UK » se lirait « Royaume-Uni »). */
export const localeShort: Record<Locale, string> = { uk: 'Укр', ru: 'Рус', en: 'Eng' };

/** Code utilisé dans hreflang et og:locale. */
export const hreflang: Record<Locale, string> = { uk: 'uk', ru: 'ru', en: 'en' };
export const ogLocale: Record<Locale, string> = { uk: 'uk_UA', ru: 'ru_RU', en: 'en_US' };

/** Pages du site : la clé est aussi le slug d'URL ('' = accueil). */
export const pages = ['', 'about', 'services', 'pricing', 'contact', 'legal'] as const;
export type PageKey = (typeof pages)[number];

/** Libellés d'interface. Les textes des pages sont dans src/content/pages. */
export const ui = {
  uk: {
    nav: { '': 'Головна', about: 'Про мене', services: 'Супровід', pricing: 'Ціни', contact: 'Контакти', legal: 'Правова інформація' },
    cta: 'Записатися на консультацію',
    telegram: 'Написати в Telegram',
    skip: 'Перейти до змісту',
    languages: 'Мова',
    ctaBand: { title: 'TODO', sub: 'TODO', note: 'TODO' },
    footer: { tagline: 'Психологічна підтримка онлайн українською та російською для тих, хто переживає складний період у житті.', site: 'Сайт', contact: "Зв'язок", info: 'Інформація', follow: 'Соцмережі', form: 'Форма звʼязку', rights: 'Усі права захищені.' },
    form: { name: "Ім'я", email: 'Email', message: 'Повідомлення', send: 'Надіслати', privacy: 'Не вказуйте медичних даних у цьому повідомленні.' },
  },
  ru: {
    nav: { '': 'Главная', about: 'Обо мне', services: 'Сопровождение', pricing: 'Цены', contact: 'Контакты', legal: 'Правовая информация' },
    cta: 'Записаться на консультацию',
    telegram: 'Написать в Telegram',
    skip: 'Перейти к содержанию',
    languages: 'Язык',
    ctaBand: { title: 'TODO', sub: 'TODO', note: 'TODO' },
    ctaBand: { title: 'TODO', sub: 'TODO', note: 'TODO' },
    footer: { tagline: 'Психологическая поддержка онлайн на украинском и русском для тех, кто переживает трудный период в жизни.', site: 'Сайт', contact: 'Связь', info: 'Информация', follow: 'Соцсети', form: 'Форма связи', rights: 'Все права защищены.' },
    form: { name: 'Имя', email: 'Email', message: 'Сообщение', send: 'Отправить', privacy: 'Пожалуйста, не указывайте медицинские данные в этом сообщении.' },
  },
  en: {
    nav: { '': 'Home', about: 'About', services: 'Support', pricing: 'Fees', contact: 'Contact', legal: 'Legal notice' },
    cta: 'Book a session',
    telegram: 'Message on Telegram',
    skip: 'Skip to content',
    languages: 'Language',
    // Bandeau d'appel des pages intérieures. <em>…</em> = mots en italique mis en valeur.
    ctaBand: { title: 'Take <em>the first step</em> today.', sub: 'A 50-minute video session in Ukrainian or Russian, wherever you live.', note: 'No need to prepare. You can stop at any time.' },
    footer: { tagline: 'Online psychological support in Ukrainian and Russian, for people going through a difficult stage of life.', site: 'Site', contact: 'Contact', info: 'Information', follow: 'Social media', form: 'Contact form', rights: 'All rights reserved.' },
    form: { name: 'Name', email: 'Email', message: 'Message', send: 'Send', privacy: 'Please do not include health information in this message.' },
  },
} satisfies Record<Locale, unknown>;

/** Coordonnées : à compléter. */
export const contact = {
  telegram: 'https://t.me/TODO',
  instagram: 'https://www.instagram.com/nina_stepaniuk_',
  threads: 'https://www.threads.com/@nina_stepaniuk_',
  bookingUrl: 'https://cal.com/TODO',
  email: 'TODO@example.com',
};

export function pageUrl(lang: Locale, page: PageKey): string {
  return page === '' ? `/${lang}/` : `/${lang}/${page}/`;
}
