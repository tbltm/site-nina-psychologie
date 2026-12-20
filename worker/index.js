// Service du site : sert les fichiers statiques (dist/) et reçoit le formulaire de qualification.
// POST /api/contact (formulaire privé /<langue>/<options.path>/) → vérifie → envoie un email à Nina → redirige.
// Rien n'est stocké ni journalisé : les réponses n'existent que dans l'email reçu par Nina.
//
// Réglages à faire dans Cloudflare (voir README) :
//   - binding « EMAIL » (send_email, déclaré dans wrangler.jsonc)
//   - variables MAIL_FROM (adresse d'envoi sur le domaine du site) et MAIL_TO (adresse de Nina, vérifiée)
import options from '../src/data/qform.json';

const LANGS = ['uk', 'ru', 'en'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleContact(request, env, url);
    }
    return env.ASSETS.fetch(request);
  },
};

async function handleContact(request, env, url) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return redirect(url, 'en', 'error');
  }
  const get = (k) => String(form.get(k) ?? '').trim();
  const lang = LANGS.includes(get('lang')) ? get('lang') : 'en';

  // Robot (champ piège rempli) : on fait comme si tout allait bien, sans rien envoyer.
  if (get('website')) return redirect(url, lang, 'sent');

  const one = (k) => (Object.hasOwn(options[k], get(k)) ? get(k) : null);
  const answers = {
    topic: one('topic'),
    duration: one('duration'),
    before: one('before'),
    language: one('language'),
    country: one('country'),
    help: [...new Set(form.getAll('help').map(String))].filter((v) => Object.hasOwn(options.help, v)).slice(0, 2),
    name: clean(get('name'), 60),
    contact: clean(get('contact'), 120),
  };
  const valid =
    get('age') === 'yes' && get('danger') === 'no' && get('consent') === 'yes' &&
    answers.topic && answers.duration && answers.before && answers.language && answers.country &&
    answers.name && answers.contact;
  if (!valid) return redirect(url, lang, 'error');

  if (!env.EMAIL || !env.MAIL_FROM || !env.MAIL_TO) {
    console.error('contact: envoi non configuré (binding EMAIL, MAIL_FROM ou MAIL_TO manquant)');
    return redirect(url, lang, 'error');
  }

  const date = new Date().toLocaleString('en-GB', { timeZone: 'Europe/Paris', dateStyle: 'long', timeStyle: 'short' });
  const lines = [
    `New request from the website (${date}, Paris time)`,
    '',
    `First name: ${answers.name}`,
    `Contact: ${answers.contact}`,
    '',
    `What brings them: ${options.topic[answers.topic]}`,
    `On their mind for: ${options.duration[answers.duration]}`,
    `What would help: ${answers.help.length ? answers.help.map((h) => options.help[h]).join(', ') : 'Not answered'}`,
    `Worked with a psychologist before: ${options.before[answers.before]}`,
    `Session language: ${options.language[answers.language]}`,
    `Country: ${options.country[answers.country]}`,
    `Form language: ${lang.toUpperCase()}`,
    '',
    'The person agreed that these answers are kept for 3 months at most if you do not start working together. Please delete this email after that.',
  ];
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.contact);

  try {
    await env.EMAIL.send({
      to: env.MAIL_TO,
      from: { email: env.MAIL_FROM, name: 'Website form' },
      subject: `New request: ${answers.name} (${options.topic[answers.topic]})`,
      text: lines.join('\n'),
      ...(isEmail ? { replyTo: answers.contact } : {}),
    });
  } catch (e) {
    // On ne journalise que le code d'erreur, jamais les réponses.
    console.error('contact: échec envoi', e && e.code ? e.code : 'unknown');
    return redirect(url, lang, 'error');
  }
  return redirect(url, lang, 'sent');
}

// Retire les retours à la ligne et caractères de contrôle (pas d'injection dans l'email), limite la longueur.
function clean(value, max) {
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

function redirect(url, lang, status) {
  return Response.redirect(`${url.origin}/${lang}/${options.path}/${status}/`, 303);
}
