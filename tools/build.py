# Build the static site into site/: English from content.py at /, Russian from content_ru.py at /ru/.
import html, importlib, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
SITE = f"{ROOT}/site"
SITE_URL = importlib.import_module("content").SITE_URL


class Sizes(dict):
    def __missing__(self, key):
        from PIL import Image
        self[key] = Image.open(f"{SITE}/img/{key}.webp").size
        return self[key]


SIZES = Sizes()
e = html.escape


class Lang:
    """One language version. `dir` is where its pages live inside site/ ("" or "ru/")."""

    def __init__(self, module, dir):
        m = importlib.import_module(module)
        self.P, self.UI, self.SITES, self.CASES, self.SIDE = m.PROFILE, m.UI, m.SITES, m.CASES, m.SIDE
        self.dir = dir
        self.all = self.SITES + self.CASES


def img(key, alt="", cls="", crop=None, eager=False, a=""):
    w, h = SIZES[key]
    style = f' style="aspect-ratio:{crop}"' if crop else ""
    load = "eager" if eager else "lazy"
    return (f'<img src="{a}img/{key}.webp" width="{w}" height="{h}" alt="{e(alt)}" '
            f'loading="{load}" decoding="async" class="{cls}"{style} data-zoom>')


def figure(item, a, cls=""):
    cap = item.get("cap", "")
    body = img(item["src"], cap, crop=item.get("crop"), a=a)
    capt = f"<figcaption>{e(cap)}</figcaption>" if cap else ""
    return f'<figure class="{cls}">{body}{capt}</figure>'


def chrome(url):
    return (f'<div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i>'
            f'<span>{e(url)}</span></div>')


def block(b, a, L):
    t = b["t"]
    if t == "text":
        ps = "".join(f"<p>{e(p)}</p>" for p in b["p"])
        return f'<section class="prose"><h2>{e(b["h"])}</h2>{ps}</section>'
    if t == "img":
        return f'<div class="media">{figure(b, a)}</div>'
    if t == "browser":
        cap = b.get("cap", "")
        capt = f"<figcaption>{e(cap)}</figcaption>" if cap else ""
        return (f'<div class="media"><figure><div class="browser">{chrome(b["url"])}'
                f'{img(b["src"], cap, a=a)}</div>{capt}</figure></div>')
    if t == "grid":
        items = "".join(figure(i, a) for i in b["items"])
        return f'<div class="media grid cols-{b["cols"]}">{items}</div>'
    if t == "scroll":
        w, h = SIZES[b["src"]]
        cap = b.get("cap", "")
        return (f'<div class="media"><figure><div class="scroller" tabindex="0" aria-label="{e(cap)} {e(L.UI["scrollable"])}">'
                f'<img src="{a}img/{b["src"]}.webp" width="{w}" height="{h}" alt="{e(cap)}" loading="lazy" decoding="async">'
                f'</div><figcaption>{e(cap)} {e(L.UI["scroll_hint"])}</figcaption></figure></div>')
    if t == "phones":
        out = []
        for i in b["items"]:
            w, h = SIZES[i["src"]]
            cap = i.get("cap", "")
            out.append(f'<figure class="phone"><div class="scroller phone-screen" tabindex="0" aria-label="{e(cap)} {e(L.UI["scrollable"])}">'
                       f'<img src="{a}img/{i["src"]}.webp" width="{w}" height="{h}" alt="{e(cap)}" loading="lazy" decoding="async">'
                       f'</div><figcaption>{e(cap)}</figcaption></figure>')
        return f'<div class="media phones">{"".join(out)}</div>'
    raise ValueError(t)


def page(L, path, title, desc, body, other_path):
    """path: page path relative to site/, e.g. "ru/work/koko.html"."""
    p, ui = L.P, L.UI
    depth = path.count("/")
    a = "../" * depth                      # to site root (shared assets)
    home = "../" * (depth - L.dir.count("/")) + "index.html"  # this language's index
    other = a + other_path
    en_path = path if ui["lang"] == "en" else other_path
    ru_path = other_path if ui["lang"] == "en" else path
    nav = ui["nav"]
    return f"""<!doctype html>
<html lang="{ui['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{SITE_URL}/img/og-bw.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="{'ru_RU' if ui['lang'] == 'ru' else 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{SITE_URL}/{path.replace('index.html', '')}">
<link rel="alternate" hreflang="en" href="{SITE_URL}/{en_path.replace('index.html', '')}">
<link rel="alternate" hreflang="ru" href="{SITE_URL}/{ru_path.replace('index.html', '')}">
<link rel="icon" href="{a}favicon.svg" type="image/svg+xml">
<link rel="preload" href="{a}fonts/KibernetykMono-Light.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{a}fonts/KibernetykMono-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{a}style.css">
<script>
(function () {{
  var here = "{ui['lang']}", other = "{a}{other_path}";
  var saved = null;
  try {{ saved = localStorage.getItem("lang"); }} catch (e) {{}}
  var want = saved;
  if (!want) {{
    var langs = navigator.languages || [navigator.language || ""];
    want = /^(ru|be|kk|ky|uk)/i.test(langs[0] || "") ? "ru" : "en";
  }}
  if (want !== here && !/[?&]stay/.test(location.search)) location.replace(other + location.hash);
}})();
</script>
</head>
<body>
<header class="top wrap">
  <a class="brand" href="{home}">{e(p["name"])}<span class="handle">@{e(p["handle"])}</span></a>
  <nav><a href="{home}#sites">{e(nav[0])}</a><a href="{home}#about">{e(nav[1])}</a><a href="{home}#contact">{e(nav[2])}</a><a class="lang" data-lang="{ui['other']}" href="{other}" hreflang="{ui['other']}" lang="{ui['other']}" aria-label="{e(ui['other_name'])}">{e(ui['other_label'])}</a></nav>
</header>
{body}
{footer(L, a)}
<div class="lightbox" hidden><img alt=""><button type="button" aria-label="{e(ui['close'])}">×</button></div>
<script src="{a}main.js" defer></script>
</body>
</html>
"""


def footer(L, a):
    p, ui = L.P, L.UI
    tg = f"https://t.me/{p['telegram']}"
    cta = f"mailto:{p['email']}" if p["email"] else tg
    links = []
    if p["email"]:
        links.append(f'<a href="mailto:{e(p["email"])}">{e(p["email"])}</a>')
    links.append(f'<a href="{e(tg)}">Telegram @{e(p["telegram"])}</a>')
    links.append(f'<a href="https://instagram.com/{e(p["instagram"])}">Instagram @{e(p["instagram"])}</a>')
    links.append(f'<a href="https://github.com/{e(p["github"])}">GitHub</a>')
    if p.get("linkedin"):
        links.append(f'<a href="{e(p["linkedin"])}">LinkedIn</a>')
    return f"""<footer id="contact" class="foot wrap">
  <p class="foot-lead">{e(ui["foot_lead"])}</p>
  <a class="foot-mail" href="{e(cta)}">{e(ui["foot_cta"])}</a>
  <div class="foot-links">{"".join(links)}</div>
  <p class="foot-small">© 2026 {e(p["name"])} · {e(ui["set_in"])} <a href="https://pavlokilko.github.io/KibernetykMono/">Kibernetyk Mono</a></p>
</footer>"""


def tags(t):
    return "".join(f"<li>{e(x)}</li>" for x in t)


def site_card(s, i, L, a):
    wide = i == 0
    href = f"work/{s['slug']}.html"
    return f"""<article class="site{' wide' if wide else ''}">
  <a class="browser" href="{href}" tabindex="-1" aria-hidden="true">{chrome(s['domain'])}<div class="site-img{' pin-' + s['cover_crop'] if s.get('cover_crop') else ''}">{img(s['cover'], '', eager=i < 2, a=a)}</div></a>
  <div class="site-text">
    <h3><a href="{href}">{e(s['title'])}</a></h3>
    <p>{e(s['summary'])}</p>
    <ul class="tags">{tags(s['tags'])}</ul>
    <div class="site-links"><a class="btn btn-fill" href="{e(s['url'])}" target="_blank" rel="noopener" title="{e(s['domain'])}">{e(L.UI['visit'])} <span aria-hidden="true">↗</span></a><a class="btn" href="{href}">{e(L.UI['case'])}</a></div>
  </div>
</article>"""


def index(L):
    p, ui = L.P, L.UI
    path = f"{L.dir}index.html"
    a = "../" * path.count("/")
    sites = "".join(site_card(s, i, L, a) for i, s in enumerate(L.SITES))
    cards = []
    col = 0
    for i, c in enumerate(L.CASES):
        last_alone = i == len(L.CASES) - 1 and col == 0
        wide = i in (0, 3) or last_alone
        col = 0 if wide else 1 - col
        cls = "card wide" if wide else "card"
        cards.append(f"""<a class="{cls}" href="work/{c['slug']}.html">
  <div class="card-img{' pin-' + c['cover_crop'] if c.get('cover_crop') else ''}">{img(c['cover'], c['title'], a=a)}</div>
  <div class="card-text"><h3>{e(c['title'])}</h3><p>{e(c['summary'])}</p><ul class="tags">{tags(c['tags'])}</ul></div>
</a>""")
    side = []
    for s in L.SIDE:
        link = f'<a class="btn" href="{e(s["link"][1])}">{e(s["link"][0])} →</a>' if s.get("link") else ""
        side.append(f'<article class="side"><div class="side-img">{img(s["img"], s["title"], a=a)}</div>'
                    f'<div><h3>{e(s["title"])}</h3><p>{e(s["text"])}</p>{link}</div></article>')
    about = "".join(f"<p>{e(x)}</p>" for x in p["about"])
    skills = "".join(f"<div><dt>{e(x)}</dt><dd>{e(y)}</dd></div>" for x, y in p["skills"])
    intro = e(p["intro"]).replace(" " + e(p["intro_em"]), f"<br><em>{e(p['intro_em'])}</em>")
    body = f"""<main>
<section class="hero wrap">
  <p class="eyebrow">{e(p["role"])}</p>
  <h1>{intro}</h1>
</section>
<section id="sites" class="sites-band">
  <div class="wrap">
    <div class="section-head"><h2>{e(ui["sites_title"])}</h2><span>{e(ui["sites_note"].format(n=len(L.SITES)))}</span></div>
    <p class="sites-lead">{e(ui["sites_lead"])}</p>
    <div class="sites">{sites}</div>
  </div>
</section>
<section id="work" class="wrap">
  <div class="section-head"><h2>{e(ui["work_title"])}</h2><span>{e(ui["work_note"].format(n=len(L.CASES)))}</span></div>
  <div class="cards">{"".join(cards)}</div>
</section>
<section class="wrap">
  <div class="section-head"><h2>{e(ui["more"])}</h2></div>
  <div class="sides">{"".join(side)}</div>
</section>
<section id="about" class="wrap about">
  <div class="section-head"><h2>{e(ui["about"])}</h2></div>
  <div class="about-grid"><div class="prose">{about}</div><dl class="skills">{skills}</dl></div>
</section>
</main>"""
    other = ("ru/" if L.dir == "" else "") + "index.html"
    return path, page(L, path, f'{p["name"]} — {p["role"]}', p["description"], body, other)


def case(c, i, L):
    path = f"{L.dir}work/{c['slug']}.html"
    a = "../" * path.count("/")
    ui = L.UI
    meta = "".join(f"<div><dt>{e(x)}</dt><dd>{e(y)}</dd></div>" for x, y in c["meta"])
    blocks = "".join(block(b, a, L) for b in c["blocks"])
    live = (f'<div class="live"><a class="btn btn-fill btn-lg" href="{e(c["url"])}" target="_blank" rel="noopener">'
            f'{e(ui["visit"])} <span aria-hidden="true">↗</span></a><span class="live-domain">{e(c["domain"])}</span></div>') if c.get("url") else ""
    nxt = L.all[(i + 1) % len(L.all)]
    body = f"""<main class="case">
<section class="case-head wrap">
  <a class="back" href="../index.html#{'sites' if c.get('url') else 'work'}">{e(ui['back'])}</a>
  <h1>{e(c['title'])}</h1>
  <p class="lead">{e(c['summary'])}</p>
  {live}
  <dl class="meta">{meta}</dl>
</section>
<div class="case-body wrap">{blocks}</div>
<a class="next wrap" href="{nxt['slug']}.html"><span>{e(ui['next'])}</span><strong>{e(nxt['title'])} →</strong></a>
</main>"""
    other = ("ru/" if L.dir == "" else "") + f"work/{c['slug']}.html"
    return path, page(L, path, f"{c['title']} — {L.P['name']}", c["summary"], body, other)


n = 0
for L in (Lang("content", ""), Lang("content_ru", "ru/")):
    os.makedirs(f"{SITE}/{L.dir}work", exist_ok=True)
    pages = [index(L)] + [case(c, i, L) for i, c in enumerate(L.all)]
    for path, text in pages:
        open(f"{SITE}/{path}", "w").write(text)
    n += len(pages)
print("built", n, "pages")
