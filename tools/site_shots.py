# Cut live-site screenshots (raw/sites, made by tools/shots/*.mjs) into WebP images for the site cases.
# Desktop shots are 1440 px wide at 1x; mobile shots are 390 px CSS at 2x (780 px).
# fN = viewport frame N taken while scrolling in 720 px steps; the sticky header in frames is 68 px tall.
import os
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = f"{ROOT}/raw/sites"
OUT = f"{ROOT}/site/img"
STEP, HEAD = 720, 68


def load(name):
    return Image.open(f"{RAW}/{name}.png").convert("RGB")


def crop(name, y0, y1):
    im = load(name)
    return im.crop((0, y0, im.width, min(y1, im.height)))


def patched(site, frames):
    """Full page with frames pasted over parts that a full-page capture renders wrong
    (video players come out black, sticky scroll scenes come out empty)."""
    im = load(f"{site}-d-full")
    for i in frames:
        f = load(f"{site}-d-f{i:02d}").crop((0, HEAD, 1440, 900))
        im.paste(f, (0, i * STEP + HEAD))
    return im


def splice(parts):
    w = parts[0].width
    out = Image.new("RGB", (w, sum(p.height for p in parts)))
    y = 0
    for p in parts:
        out.paste(p, (0, y)); y += p.height
    return out


def collapse(im, keep=160, min_run=500):
    """Shrink long runs of near-empty rows (empty sticky scenes in mobile captures)."""
    g = im.convert("L").resize((60, im.height))
    rows = [g.crop((0, y, 60, y + 1)) for y in range(im.height)]
    flat = []
    for r in rows:
        lo, hi = r.getextrema()
        flat.append(hi - lo < 10)
    parts, y, n = [], 0, im.height
    start = 0
    while y < n:
        if flat[y]:
            z = y
            while z < n and flat[z]: z += 1
            if z - y >= min_run:
                parts.append(im.crop((0, start, im.width, y + keep // 2)))
                start = z - keep // 2
            y = z
        else:
            y += 1
    parts.append(im.crop((0, start, im.width, n)))
    return splice(parts)


def save(im, key, maxw=1440):
    os.makedirs(os.path.dirname(f"{OUT}/{key}"), exist_ok=True)
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(f"{OUT}/{key}.webp", "WEBP", quality=80, method=6)
    print(key, im.size)


def mobile(site, key):
    im = collapse(load(f"{site}-m-full"))
    save(im, key, maxw=390)


# --- company site (мир-экс.рф) ---
save(load("company-d-view"), "site-company/hero", 2880)
save(crop("company-d-full", 960, 2120), "site-company/about")
save(crop("company-d-full", 2620, 4000), "site-company/projects")
save(load("company-d-f07"), "site-company/process-1")
save(load("company-d-f10"), "site-company/process-2")
save(crop("company-d-full", 9960, 10880), "site-company/tools")
save(crop("company-d-full", 10980, 11930), "site-company/form")
full = load("company-d-full")
save(splice([full.crop((0, 0, 1440, 4880)), load("company-d-f07").crop((0, HEAD, 1440, 900)),
             full.crop((0, 9400, 1440, full.height))]), "site-company/desktop-full")
mobile("company", "site-company/mobile-full")

# --- two-storey stands landing ---
save(load("twofloor-d-view"), "site-twofloor/hero")
save(crop("twofloor-d-full", 960, 2280), "site-twofloor/about")
save(load("twofloor-d-f03"), "site-twofloor/why")
save(crop("twofloor-d-full", 3480, 5000), "site-twofloor/cases")
save(load("twofloor-d-f07"), "site-twofloor/videos")
save(crop("twofloor-d-full", 5780, 7180), "site-twofloor/form")
save(patched("twofloor", [3, 7]), "site-twofloor/desktop-full")
mobile("twofloor", "site-twofloor/mobile-full")

# --- creative stands landing + a case page ---
save(load("creative-d-view"), "site-creative/hero")
save(crop("creative-d-full", 2340, 3820), "site-creative/cases")
save(load("creative-d-f05"), "site-creative/videos")
save(crop("alta-d-full", 0, 3270), "site-creative/case-page")
save(patched("creative", [5, 6]), "site-creative/desktop-full")
mobile("creative", "site-creative/mobile-full")

# --- online course landing ---
save(load("course-d-view"), "site-course/hero")
save(crop("course-d-full", 960, 2160), "site-course/audience")
save(crop("course-d-full", 2200, 2900), "site-course/benefits")
save(crop("course-d-full", 2990, 4790), "site-course/program")
save(crop("course-d-full", 4800, 5800), "site-course/expert")
save(crop("course-d-full", 5800, 7420), "site-course/form-faq")
save(load("course-d-full"), "site-course/desktop-full")
mobile("course", "site-course/mobile-full")

# --- AI fly-through tool (video.mirex.site) ---
save(load("login-d"), "site-video/login", 2880)
save(load("app-d-frames-full"), "site-video/app-frames")
save(load("app-d-full"), "site-video/app-empty")
save(load("login-m"), "site-video/login-mobile", 780)
save(load("app-m-full"), "site-video/app-mobile", 780)
