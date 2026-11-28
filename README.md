# Portfolio

Static portfolio site in two languages. No framework: `content.py` (English, served at `/`) and `content_ru.py` (Russian, served at `/ru/`) hold all text, `tools/build.py` renders HTML into `site/`.

```bash
python3 tools/images.py   # re-export case images from Downloads/Figma renders into site/img (WebP)
python3 tools/site_shots.py      # cut live-site screenshots (raw/sites) into site/img/site-*
python3 tools/sticker_sheets.py  # sticker pack sheets from ~/Downloads/mirex-stickers
python3 tools/build.py           # rebuild site/*.html and site/ru/*.html
python3 -m http.server 4321 --directory site
```

- `raw/` — full-size Figma renders (not deployed, git-ignored).
- `tools/shots/` — headless-Chrome scripts that take the live-site screenshots (`npm i puppeteer-core` next to them first; `video-demo.mjs` shoots the fly-through tool from a local copy with a stubbed demo account).
- `tools/slice_grid.py` — cuts single slides out of a Figma Slides grid render.
- Deploy: GitHub Pages via `.github/workflows/pages.yml` — every push to main publishes `site/` to https://rockstaneverdie.github.io/portfolio/

TODO before publishing: real name and contacts in `PROFILE` (content.py), permission to show client work.

Fonts: Allo by Josh Puckett (Latin, variable, subset) and Onest (Cyrillic subset), both SIL OFL 1.1 — licences in `site/fonts/`. Kibernetyk Mono stays only for the OG image and banners.
