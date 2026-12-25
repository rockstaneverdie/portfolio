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
    about: [
      'Рисую интерфейсы и сам собираю их в коде.',
      'Меня зовут Владимир, мне 19 лет, живу в Алматы, учусь на разработчика. С детства рисую и копаюсь в программах, поэтому между дизайном и кодом выбирал долго. Победил дизайн: мне важнее, чтобы продуктом было удобно пользоваться. Но код никуда не делся, и то, что нарисовал, обычно сам и запускаю.',
      'В МИРЭКС делаю внутренние сайты для маркетинга и отдела развития бизнеса: на одном лежат логотипы и шаблоны, другой превращает две картинки в видео. А ещё рисую им бобра в каске.',
      'Вне работы делаю свои проекты и моды для «Сталкера» и GTA. От экрана меня отрывают путешествия и близкие.',
      'Хочу в команду, которая делает большой продукт для тысяч людей и где есть у кого учиться.',
    ],
    past: [
      {
        title: 'Опыт', firm: 'МИРЭКС, дизайнер-программист', since: 'с апреля 2026',
        works: [
          ['Design Hub', 'design-hub', 'Логотипы, шаблоны и иконки компании в одном месте. Раньше их искали по папкам и чатам.'],
          ['ИИ-облёты', 'flythrough', 'Сервис делает из двух кадров стенда видео с пролётом камеры. Я нарисовал и написал его заново, облётов в нём уже больше 500.'],
          ['Лендинги', 'landings', 'Шаблон для Tilda, по которому менеджеры сами собирают страницы под выставки. Их уже больше ста.'],
          ['Мирончик', 'miron', 'Маскот компании: 39 стикеров, 36 эмодзи и 20 иллюстраций. Рисую его вместе с нейросетью.'],
        ],
      },
      {
        title: 'Свои проекты',
        works: [
          ['WhatchaSay', 'whatchasay', 'Расширение для тех, кто смотрит кино на английском. Нажимаешь на незнакомое слово в субтитрах и сразу видишь, что оно значит. Есть в Firefox, в Chrome пока на проверке.'],
          ['KoKo', '', 'Как Duolingo, только для дактильного языка, и со своим маскотом. Ещё в разработке.'],
        ],
      },
    ],
    rows: [
      ['Ищу', 'работу дизайнера, где пригодится код. Формат любой'],
      ['Дизайн', 'интерфейсы, лендинги, персонажи, иногда соцсети. Figma'],
      ['Код', 'TypeScript, Next.js, Svelte, Swift, Supabase, Tilda'],
      ['Учёба', 'Центральноазиатский технико-экономический колледж, разработчик программного обеспечения, с 2023 по 2027'],
      ['Языки', 'русский, английский B1', 'отчасти поэтому и сделал WhatchaSay'],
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
    about: [
      'I design interfaces and build them in code myself.',
      'I’m Vladimir, I’m 19, I live in Almaty, Kazakhstan, and I’m studying to be a developer. I grew up drawing and poking around in software, so choosing between design and code took me a while. Design won: I care most about how easy a product is to use. But the code never went away, and I usually launch what I draw myself.',
      'At MIREX I make internal sites for the marketing and business development teams: one keeps the logos and templates, another turns two pictures into a video. I also draw them a beaver in a hard hat.',
      'Outside work I make my own projects and mods for S.T.A.L.K.E.R. and GTA. Travelling and the people close to me get me away from the screen.',
      'I’d like to join a team that makes a big product for thousands of people and has someone to learn from.',
    ],
    past: [
      {
        title: 'Experience', firm: 'MIREX, designer and developer', since: 'since April 2026',
        works: [
          ['Design Hub', 'design-hub', 'The company’s logos, templates and icons in one place. People used to dig through folders and chats for them.'],
          ['AI fly-throughs', 'flythrough', 'It turns two pictures of a stand into a video with a moving camera. I redrew and rewrote the tool, and it has made over 500 videos so far.'],
          ['Landing pages', 'landings', 'A Tilda template that sales managers use to build exhibition pages themselves. There are over a hundred by now.'],
          ['Mironchik', 'miron', 'The company mascot: 39 stickers, 36 emoji and 20 illustrations. I draw him together with AI.'],
        ],
      },
      {
        title: 'Own projects',
        works: [
          ['WhatchaSay', 'whatchasay', 'An extension for people who watch films in English. Click a word you don’t know in the subtitles and see what it means right away. Out for Firefox, still in review for Chrome.'],
          ['KoKo', '', 'Like Duolingo, but for fingerspelling, and with its own mascot. Still in development.'],
        ],
      },
    ],
    rows: [
      ['Looking for', 'a design job where technical skills come in handy, any format'],
      ['Design', 'interfaces, landing pages, characters, sometimes social media. Figma'],
      ['Code', 'TypeScript, Next.js, Svelte, Swift, Supabase, Tilda'],
      ['Education', 'Central Asian Technical Economic College, software developer, 2023 to 2027'],
      ['Languages', 'Russian, English B1', 'that’s partly why I made WhatchaSay'],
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

// То же для резюме: ещё число держится за своё слово, а английское I за глагол
export const tie = (s: string) => nb(s).replace(/(?<![\w.])(\d+|I) (?=\p{L})/gu, '$1\u00a0').replace(/-(?=то(?!\p{L}))/gu, '\u2060-\u2060');

export const date = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'Asia/Almaty' }).replaceAll(' ', '\u00a0');
