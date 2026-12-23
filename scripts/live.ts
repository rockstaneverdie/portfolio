// Собирает живые данные в src/data/live.json. Если источник молчит, остаётся прошлое значение.
import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../src/data/live.json', import.meta.url);
const old = JSON.parse(await readFile(file, 'utf8').catch(() => '{}'));
const api = 'https://api.github.com/repos/rockstaneverdie/whatchasay';
const headers: Record<string, string> = { 'User-Agent': 'portfolio-build', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function json(url: string) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

let failed = false;
async function keep<T>(name: string, get: () => Promise<T>): Promise<T | null> {
  try {
    return await get();
  } catch (e) {
    failed = true;
    console.warn(`${name}: ${(e as Error).message}. Беру прошлое значение`);
    return old[name] ?? null;
  }
}

const [release, commit] = await Promise.all([
  keep('release', async () => {
    const r = await json(`${api}/releases/latest`);
    return { version: String(r.tag_name).replace(/^v/, ''), date: String(r.published_at), url: String(r.html_url) };
  }),
  keep('commit', async () => {
    const [c] = await json(`${api}/commits?per_page=1`);
    return { date: String(c.commit.committer.date), url: String(c.html_url) };
  }),
]);

const checked = failed && old.checked ? old.checked : new Date().toISOString();
await writeFile(file, JSON.stringify({ checked, release, commit }, null, 2) + '\n');
console.log('live.json:', release?.version, commit?.date);
