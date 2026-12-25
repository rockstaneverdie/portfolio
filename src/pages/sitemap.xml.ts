// Карта сайта для поисковиков: главная и страницы работ на двух языках
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { path, type Lang } from '../i18n';

export const GET: APIRoute = async ({ site }) => {
  const works = await getCollection('work', (w) => w.id.endsWith('/en') && w.data.page);
  const pages = ['', ...works.map((w) => `work/${w.id.split('/')[0]}/`)];
  const url = (l: Lang, rest: string) => new URL(path(l, rest), site).href;
  const langs: Lang[] = ['en', 'ru'];
  const alt = (rest: string) => langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l, rest)}"/>`).join('');
  const list = pages.flatMap((rest) => langs.map((l) => `<url><loc>${url(l, rest)}</loc>${alt(rest)}</url>`));
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${list.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
