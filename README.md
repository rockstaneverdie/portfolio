# Portfolio

Personal site of Vladimir Vizhunov, *rocksta: works and résumé. English at `/`, Russian at `/ru/`. Built with Astro, no client framework.

```bash
npm ci
npm run dev       # http://localhost:4321/portfolio/
npm run build     # type check and build into dist/
npm run live      # refresh src/data/live.json from GitHub
node scripts/og.ts   # link preview images in public/, needs Chrome and a running dev server
```

- Works: `src/content/work/<name>/{en,ru}.md`, scenes for the home page in `src/components/Show.astro`, case pages in `src/components/cases/`.
- Brand rules: [BRAND.md](BRAND.md).
- Old addresses (`/work/koko.html`) lead to the new pages: `src/pages/[...old].ts`.
- Deploy: `.github/workflows/pages.yml` builds every pull request and publishes `main` to https://rockstaneverdie.github.io/portfolio/

The previous version (`site/`, `content.py`, `content_ru.py`, `tools/`, `linkedin/`) stays in the repository and is no longer published.

Fonts: Montserrat Alternates and Geologica, both SIL OFL 1.1.
