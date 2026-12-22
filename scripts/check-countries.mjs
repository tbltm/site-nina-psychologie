// Contrôle anti-cannibalisation des pages pays, sur le HTML généré (ce que Google lit).
// Usage : npm run check:countries   (construit le site puis compare les pages d'une même langue)
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const HUBS = { uk: 'za-kordonom', ru: 'za-rubezhom', en: 'ukrainians-abroad' };
const MIN_WORDS = 700; // mots dans le contenu principal
const MIN_UNIQUE = 0.7; // part du texte introuvable sur les autres pages de la même langue
const N = 5; // longueur des suites de mots comparées

const strip = (h) => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[#\w]+;/g, ' ').replace(/\s+/g, ' ').trim();
const read = (file) => {
  const html = readFileSync(file, 'utf8');
  const pick = (re) => strip(html.match(re)?.[1] ?? '');
  const words = strip(html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '').toLowerCase().match(/[\p{L}\p{N}ʼ’'-]+/gu) ?? [];
  const grams = words.slice(0, Math.max(0, words.length - N + 1)).map((_, i) => words.slice(i, i + N).join(' '));
  return { title: pick(/<title>([\s\S]*?)<\/title>/), h1: pick(/<h1[^>]*>([\s\S]*?)<\/h1>/), description: html.match(/name="description" content="([^"]*)"/)?.[1] ?? '', words, grams };
};

let errors = 0;

// Chaque pays doit exister dans toutes les langues, avec le même réglage « ready ».
const DIR = 'src/content/countries';
const files = Object.fromEntries(Object.keys(HUBS).map((l) => [l, existsSync(`${DIR}/${l}`) ? readdirSync(`${DIR}/${l}`).filter((f) => f.endsWith('.md')) : []]));
for (const f of [...new Set(Object.values(files).flat())].sort()) {
  const missing = Object.keys(HUBS).filter((l) => !files[l].includes(f));
  const ready = new Set(Object.keys(HUBS).filter((l) => files[l].includes(f)).map((l) => readFileSync(`${DIR}/${l}/${f}`, 'utf8').match(/^ready: (\w+)/m)?.[1]));
  if (missing.length) { errors++; console.log(`✗ ${f} : version manquante (${missing.join(', ')})`); }
  if (ready.size > 1) { errors++; console.log(`✗ ${f} : « ready » différent selon la langue, une version manquerait au lancement`); }
}
for (const [lang, hub] of Object.entries(HUBS)) {
  const root = `dist/${lang}/${hub}`;
  if (!existsSync(root)) continue;
  const slugs = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  const pages = new Map([[`${lang}/${hub}`, read(`${root}/index.html`)], ...slugs.map((s) => [`${lang}/${hub}/${s}`, read(`${root}/${s}/index.html`)])]);
  for (const s of slugs) {
    const id = `${lang}/${hub}/${s}`;
    const p = pages.get(id);
    const others = [...pages].filter(([k]) => k !== id);
    const known = new Set(others.flatMap(([, o]) => o.grams));
    const unique = p.grams.filter((g) => !known.has(g)).length / p.grams.length;
    const problems = [];
    if (p.words.length < MIN_WORDS) problems.push(`trop court (minimum ${MIN_WORDS} mots)`);
    if (unique < MIN_UNIQUE) problems.push(`trop proche des autres pages (minimum ${MIN_UNIQUE * 100} % de texte propre)`);
    for (const [k, o] of others) for (const f of ['title', 'h1', 'description']) if (p[f] === o[f]) problems.push(`${f} identique à ${k}`);
    errors += problems.length;
    console.log(`${problems.length ? '✗' : '✓'} ${id} : ${p.words.length} mots, ${Math.round(unique * 100)} % de texte propre${problems.map((x) => `\n    ${x}`).join('')}`);
  }
}
process.exit(errors ? 1 : 0);
