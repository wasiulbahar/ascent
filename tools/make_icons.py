"""Draw Ascent's icons and link-preview card into icons/. Run: python tools/make_icons.py"""
import pathlib
from PIL import Image, ImageDraw, ImageFont

BG, INK = (230, 225, 251), (59, 47, 134)
out = pathlib.Path("icons"); out.mkdir(exist_ok=True)

# the same peak with a trail as LOGO in src/app.js, on its 32-unit grid
PEAK = [(3.5, 27.5), (14.2, 6.2), (17.8, 6.2), (28.5, 27.5), (27.2, 29.5), (4.8, 29.5)]
CORNERS = [(16, 7.07, 2), (4.8, 28.1, 1.4), (27.2, 28.1, 1.4)]
TRAIL = [(12.6, 29.5), (12.6, 25.3), (20.6, 25.5), (20.6, 21.3), (20.6, 17.6), (14.9, 17.8), (14.9, 14.3), (14.9, 12.4), (16, 11.5), (16, 9.7)]

def draw_logo(d, box):
    x0, y0, size = box; u = size / 32
    at = lambda x, y: (x0 + x * u, y0 + y * u)
    dot = lambda x, y, r, fill: d.ellipse([*at(x - r, y - r), *at(x + r, y + r)], fill=fill)
    d.polygon([at(*p) for p in PEAK], fill=INK)
    for x, y, r in CORNERS: dot(x, y, r, INK)
    for k in range(0, 9, 3):
        p = TRAIL[k:k + 4]
        for n in range(201):
            t = n / 200; b = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3]
            dot(sum(w * q[0] for w, q in zip(b, p)), sum(w * q[1] for w, q in zip(b, p)), 1.25, BG)

def icon(size, maskable=False, rounded=True):
    scale = 4  # draw large, then shrink, for smooth edges
    S = size * scale
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if maskable or not rounded: d.rectangle([0, 0, S, S], fill=BG)
    else: d.rounded_rectangle([0, 0, S - 1, S - 1], radius=S * 0.22, fill=BG)
    pad = S * (0.23 if maskable else 0.12)  # maskable icons keep the logo inside the safe zone
    draw_logo(d, (pad, pad - S * 0.03, S - 2 * pad))
    return im.resize((size, size), Image.LANCZOS)

icon(512).save(out / "icon-512.png")
icon(192).save(out / "icon-192.png")
icon(512, maskable=True).save(out / "icon-maskable-512.png")
icon(180, rounded=False).convert("RGB").save(out / "apple-touch-icon.png")
icon(32).save(out / "favicon-32.png")

# link-preview card, 1200 x 630
W, H = 1200, 630
card = Image.new("RGB", (W * 2, H * 2), BG)
d = ImageDraw.Draw(card)
def font(names, size):
    for n in names:
        try: return ImageFont.truetype(f"C:/Windows/Fonts/{n}", size)
        except OSError: pass
    return ImageFont.load_default()
draw_logo(d, (330, 330, 620))
d.text((1080, 330), "Ascent", font=font(["segoeuib.ttf", "arialbd.ttf"], 210), fill=INK)
sub = font(["segoeui.ttf", "arial.ttf"], 64)
for i, line in enumerate(["Learn any subject step by step,", "from a free two-minute start", "to expert level."]):
    d.text((1090, 610 + i * 86), line, font=sub, fill=(60, 58, 80))
card.resize((W, H), Image.LANCZOS).save(out / "share-card.png", optimize=True)
print("icons written:", sorted(p.name for p in out.iterdir()))
