import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://rocksta.one',
  integrations: [mdx()],
  i18n: { locales: ['en', 'ru'], defaultLocale: 'en' },
  devToolbar: { enabled: false },
});
