// node shot.mjs <url> <outPrefix> <width> <height> <dpr> [full=1]
import puppeteer from "puppeteer-core";

const [url, out, w = "1440", h = "900", dpr = "1", full = "1"] = process.argv.slice(2);
const mobile = +w < 600;
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  args: ["--hide-scrollbars", "--lang=ru-RU"],
});
const page = await browser.newPage();
if (mobile) {
  await page.setUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1");
}
await page.setViewport({ width: +w, height: +h, deviceScaleFactor: +dpr, isMobile: mobile, hasTouch: mobile });
await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 });
await new Promise((r) => setTimeout(r, 2500));

// hide cookie bars / chat widgets
const hide = async () => page.addStyleTag({ content: `
  [class*="cookie" i], [id*="cookie" i], .t-cookie, [class*="b24-widget"], .b24-widget-button-wrapper,
  #jivo-iframe-container, jdiv, .mx2-cookie { display: none !important; }` });
await hide();
const killCookie = () => page.evaluate(() => {
  for (const el of document.querySelectorAll('body *')) {
    if (el.children.length < 6 && /используем файлы cookie/i.test(el.textContent || '')) {
      let n = el;
      while (n && n !== document.body) {
        const cs = getComputedStyle(n);
        if (cs.position === 'fixed' || cs.position === 'sticky') { n.style.setProperty('display', 'none', 'important'); break; }
        n = n.parentElement;
      }
    }
  }
});
await killCookie();

// scroll through the page to trigger lazy images and reveal animations
const total = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < total + +h; y += Math.round(+h * 0.5)) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await new Promise((r) => setTimeout(r, 900));
}
await new Promise((r) => setTimeout(r, 1500));
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 1800));

await killCookie();
await page.screenshot({ path: `${out}-view.png` });
if (process.env.FRAMES) {
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  let i = 0;
  for (let y = 0; y < H; y += Math.round(+h * 0.8)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await new Promise((r) => setTimeout(r, 1300));
    await page.screenshot({ path: `${out}-f${String(i++).padStart(2, '0')}.png` });
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 1200));
}
if (full === "1") {
  // freeze fixed/sticky headers so they don't repeat or cover content
  await page.addStyleTag({ content: `*{animation-play-state:paused!important}` });
  await page.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach(i => i.loading = "eager")); await new Promise(r => setTimeout(r, 3000)); await page.screenshot({ path: `${out}-full.png`, fullPage: true });
}
console.log("ok", out, total);
await browser.close();
process.exit(0);
