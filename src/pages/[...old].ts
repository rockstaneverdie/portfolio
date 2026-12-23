// Адреса старого сайта (/work/koko.html). На GitHub Pages нет настоящих перенаправлений, поэтому на их месте лежат короткие страницы,
// которые сразу ведут на новую. Если работы больше нет, ведут на главную
import type { APIRoute } from 'astro';
import { path, type Lang } from '../i18n';

const moved: Record<string, string> = {
  'design-hub': 'work/design-hub/',
  stickers: 'work/miron/',
  'site-video': 'work/flythrough/',
  'site-company': 'work/landings/',
  'site-course': 'work/landings/',
  'site-creative': 'work/landings/',
  'site-two-storey': 'work/landings/',
  koko: '',
  presentations: '',
  print: '',
  'proposal-platform': '',
};

export const getStaticPaths = () =>
  (['en', 'ru'] as Lang[]).flatMap((lang) =>
    Object.entries(moved).map(([name, rest]) => ({ params: { old: `${lang === 'ru' ? 'ru/' : ''}work/${name}.html` }, props: { lang, to: path(lang, rest) } })),
  );

export const GET: APIRoute = ({ props, site }) =>
  new Response(
    `<!doctype html><html lang="${props.lang}"><meta charset="utf-8"><title>*rocksta</title><meta name="robots" content="noindex"><link rel="canonical" href="${new URL(props.to, site).href}"><meta http-equiv="refresh" content="0;url=${props.to}"><a href="${props.to}">${props.lang === 'ru' ? 'Страница переехала' : 'This page has moved'}</a></html>\n`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
