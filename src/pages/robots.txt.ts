import type { APIRoute } from 'astro';
import { preview } from '../i18n/config';

// Robots des moteurs ET des assistants conversationnels explicitement autorisés (GEO).
const bots = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'];

export const GET: APIRoute = ({ site }) => {
  if (preview) {
    // Préversion : tout est fermé, y compris aux robots des assistants IA.
    return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const body = [
    ...bots.map((b) => `User-agent: ${b}\nAllow: /\n`),
    'User-agent: *\nAllow: /\n',
    `Sitemap: ${new URL('sitemap-index.xml', site).href}`,
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
