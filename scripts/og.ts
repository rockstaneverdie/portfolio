// Картинка для ссылок в мессенджерах и LinkedIn: логотип и первые слова главной, 1200×630. Запуск при работающем npm run dev
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
for (const lang of ['en', 'ru']) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(`http://localhost:4321/portfolio/${lang === 'ru' ? 'ru/' : ''}?stay`, { waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: `.site-head :is(nav, .lang), .item:not(.intro), .resume, #resume, footer { display: none !important }
    .item.intro { position: fixed !important; left: 60px; bottom: 64px; margin: 0 !important; padding: 0 !important }
    .intro h1 { font-size: 200px !important; margin-left: -10px !important }
    .site-head .wrap { zoom: 1.5 }
    .intro .foot { font-size: 46px !important }
    .intro .cap p:last-child { font-size: 28px }` });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1500));
  await sharp(await page.screenshot()).resize(1200, 630).jpeg({ quality: 86 }).toFile(`public/og-${lang}.jpg`);
}
await browser.close();
