import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://rockstaneverdie.github.io',
  base: '/portfolio',
  integrations: [mdx()],
  i18n: { locales: ['en', 'ru'], defaultLocale: 'en' },
  devToolbar: { enabled: false },
});
