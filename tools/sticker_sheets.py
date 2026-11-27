# Contact sheets for the Miron sticker pack case, from ~/Downloads/mirex-stickers.
import os, glob
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.expanduser("~/Downloads/mirex-stickers")
OUT = f"{ROOT}/site/img/stickers"
BG = (242, 242, 242)
os.makedirs(OUT, exist_ok=True)


def sheet(files, cols, cell, pad, name, bg=BG):
    rows = (len(files) + cols - 1) // cols
    W, H = cols * cell + (cols + 1) * pad, rows * cell + (rows + 1) * pad
    out = Image.new("RGB", (W, H), bg)
    for i, f in enumerate(files):
        im = Image.open(f).convert("RGBA")
        im.thumbnail((cell, cell), Image.LANCZOS)
        x = pad + (i % cols) * (cell + pad) + (cell - im.width) // 2
        y = pad + (i // cols) * (cell + pad) + (cell - im.height) // 2
        out.paste(im, (x, y), im)
    out.save(f"{OUT}/{name}.webp", "WEBP", quality=84, method=6)
    print(name, out.size)


def copy(src, name, maxw=2400):
    im = Image.open(src).convert("RGB")
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(f"{OUT}/{name}.webp", "WEBP", quality=84, method=6)
    print(name, im.size)


copy(f"{SRC}/out/cover/cover-1280x720.png", "cover")
copy(f"{SRC}/concept/miron-concept-a2.png", "character-sheet")
copy(f"{SRC}/concept/miron-concept-v1.png", "concept-a")
copy(f"{SRC}/concept/miron-concept-v2.png", "concept-b")
sheet(sorted(glob.glob(f"{SRC}/out/stickers/*.png")), 8, 220, 24, "stickers")
sheet(sorted(glob.glob(f"{SRC}/out/emoji-preview300/*.png")), 8, 150, 20, "emoji")
sheet(sorted(glob.glob(f"{SRC}/out/reactions-preview300/*.png")), 10, 130, 18, "reactions")
web = [f for f in sorted(glob.glob(f"{SRC}/out/web/w*.png")) if "trim" not in f]
sheet(web, 5, 300, 24, "web-illustrations", bg=(255, 255, 255))
