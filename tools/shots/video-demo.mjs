// Screenshots of the logged-in UI of the video tool, served locally, with all backend calls stubbed.
// node video-demo.mjs <baseUrl> <outDir> <frameDir>
import puppeteer from "puppeteer-core";

const [base, out, frames] = process.argv.slice(2);
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const exp = Math.floor(Date.now() / 1000) + 3600 * 24;
const user = {
  id: "00000000-0000-4000-8000-000000000001", aud: "authenticated", role: "authenticated",
  email: "designer@mir-ex.ru", app_metadata: { role: "designer" }, user_metadata: {},
};
const jwt = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: user.id, exp, role: "authenticated", email: user.email })}.sig`;
const session = { access_token: jwt, refresh_token: "x", token_type: "bearer", expires_in: 86400, expires_at: exp, user };

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true, args: ["--hide-scrollbars"],
});

async function shoot(name, w, h, dpr, mobile, withFrames) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: mobile, hasTouch: mobile });
  await page.setRequestInterception(true);
  page.on("request", (r) => {
    const u = r.url();
    const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" };
    if ((u.includes("supabase.co") || u.includes("functions.yandexcloud.net")) && r.method() === "OPTIONS")
      return r.respond({ status: 204, headers: cors });
    if (u.includes("supabase.co")) {
      if (u.includes("/auth/v1/user")) return r.respond({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(user) });
      return r.respond({ status: 200, contentType: "application/json", headers: cors, body: "[]" });
    }
    if (u.includes("functions.yandexcloud.net")) {
      const body = u.includes("quota") ? { success: true, videos: 41 } : { success: true };
      return r.respond({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(body) });
    }
    r.continue();
  });
  await page.evaluateOnNewDocument((s) => {
    localStorage.setItem("sb-lmlfesclgxdfdggqtoqa-auth-token", s);
  }, JSON.stringify(session));
  await page.goto(base, { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 3000));
  if (withFrames) {
    await (await page.$("#fileStart")).uploadFile(`${frames}/frame1.jpg`);
    await (await page.$("#fileEnd")).uploadFile(`${frames}/frame2.jpg`);
    await new Promise((r) => setTimeout(r, 1500));
  }
  await page.screenshot({ path: `${out}/${name}-view.png` });
  await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
  await page.close();
}

await shoot("app-d", 1440, 900, 1, false, false);
await shoot("app-d-frames", 1440, 900, 1, false, true);
await shoot("app-m", 390, 844, 2, true, true);
await browser.close();
process.exit(0);
