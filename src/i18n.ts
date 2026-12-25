export type Lang = 'ru' | 'en';

// Поменяй на false, когда предложения не нужны: строка исчезнет с сайта
export const open = true;

export const links = {
  telegram: 'https://t.me/stillrocksta',
  email: 'rockstaneverdie@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vladimir-vizhunov-5964213b5/',
  github: 'https://github.com/rockstaneverdie',
  instagram: 'https://instagram.com/stillrocksta',
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const path = (lang: Lang, rest = '') => `${base}/${lang === 'ru' ? 'ru/' : ''}${rest}`;
export const other = (lang: Lang): Lang => (lang === 'ru' ? 'en' : 'ru');

// Ширина предмета в долях его высоты, см. Show.astro
export const ratio: Record<string, number> = {
  whatchasay: 1.76, 'design-hub': 1.86, landings: 1.772, flythrough: 1.7, miron: 1.9, social: 1.02, koko: 0.53,
};

export const ui = {
  ru: {
    title: 'владимир вижунов: дизайню и довожу до кода',
    description: 'Портфолио и резюме дизайнера Владимира Вижунова: сайты, сервисы, расширение для браузера, приложение, персонажи и соцсети.',
    home: 'На главную',
    switch: 'English',
    skip: 'К содержанию',
    nav: { works: 'Работы', resume: 'Резюме', contact: 'Написать' },
    hero: 'Дизайню',
    heroNote: 'и довожу до кода',
    star: 'Рассыпать и собрать звёздочку',
    name: 'Владимир Вижунов',
    open: 'открыт к работе',
    resume: 'Резюме',
    me: 'Это я',
    photo: 'Владимир Вижунов показывает peace на фоне гор и елей',
    rows: [
      ['Ищу', 'работу дизайнера с хорошей технической базой, формат любой'],
      ['Опыт', 'МИРЭКС, дизайнер-программист, с апреля 2026'],
      ['Учёба', 'Центральноазиатский технико-экономический колледж, разработчик программного обеспечения, с 2023 по 2027'],
      ['Языки', 'русский, английский B1'],
      ['Дизайн', 'интерфейсы, лендинги, персонажи, иногда соцсети. Figma'],
      ['Код', 'TypeScript, Next.js, Svelte, Swift, Supabase, Tilda'],
    ],
    now: 'Сейчас',
    time: 'в Алматы',
    release: (v: string, d: string) => `WhatchaSay ${v}, ${d}`,
    contact: 'Напишите мне',
    contactNote: 'проще всего в Telegram',
  },
  en: {
    title: 'vladimir vizhunov: I design and build it in code',
    description: 'Portfolio and résumé of designer Vladimir Vizhunov: websites, tools, a browser extension, an app, characters and social media.',
    home: 'Home',
    switch: 'Русский',
    skip: 'Skip to content',
    nav: { works: 'Work', resume: 'Résumé', contact: 'Contact' },
    hero: 'I design',
    heroNote: 'and build it in code',
    star: 'Scatter and rebuild the asterisk',
    name: 'Vladimir Vizhunov',
    open: 'open to work',
    resume: 'Résumé',
    me: 'That’s me',
    photo: 'Vladimir Vizhunov making a peace sign in front of mountains and spruces',
    rows: [
      ['Looking for', 'a design job where technical skills come in handy, any format'],
      ['Experience', 'MIREX, designer and developer, since April 2026'],
      ['Education', 'Central Asian Technical Economic College, software developer, 2023 to 2027'],
      ['Languages', 'Russian, English B1'],
      ['Design', 'interfaces, landing pages, characters, sometimes social media. Figma'],
      ['Code', 'TypeScript, Next.js, Svelte, Swift, Supabase, Tilda'],
    ],
    now: 'Right now',
    time: 'in Almaty',
    release: (v: string, d: string) => `WhatchaSay ${v}, ${d}`,
    contact: 'Write to me',
    contactNote: 'Telegram is easiest',
  },
} as const;

// Предлоги и союзы не остаются в конце строки
export const nb = (s: string) => s.replace(/(?<=^|[\s«(])([а-яёА-ЯЁ]{1,2}) /g, '$1\u00a0').replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060');

export const date = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'Asia/Almaty' }).replaceAll(' ', '\u00a0');
