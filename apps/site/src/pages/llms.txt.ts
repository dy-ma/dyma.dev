import type { APIRoute } from 'astro';
import { getPublishedArticles } from '@/lib/articles';
import { description, links, name } from '@/lib/profile';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const articles = await getPublishedArticles();
  const lines = [
    `# ${name}`,
    '',
    `> ${description}`,
    '',
    '## About',
    '',
    `- [Biography and contact](${new URL('/#about', site)})`,
    `- [How to draft an email to Dylan](${new URL('/contact.txt', site)})`,
    ...links.map(({ label, href }) => `- [${label}](${href})`),
    '',
    '## Projects and writing',
    '',
    ...articles.map(({ id, data }) => {
      const url = new URL(`/articles/${encodeURIComponent(id)}`, site);
      return `- [${data.project} — ${data.headline}](${url}) — ${data.summary}`;
    }),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
