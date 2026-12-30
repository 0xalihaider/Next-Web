"""Derive WOETECH logo variants from the official PNG without redrawing it.

Every output keeps the original geometry pixel-for-pixel. Only two operations are used:
cropping/padding (monogram, favicons) and recolouring of pixels (light-background and
single-colour versions). Run: python3 -I scripts/derive-logo.py <official.png> <out-dir>
"""
import sys, os
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
im = Image.open(src).convert("RGBA")
W, H = im.size
alpha = im.getchannel("A")

# Find the empty band between the W monogram and the wordmark.
rows = [any(alpha.getpixel((x, y)) > 8 for x in range(0, W, 3)) for y in range(H)]
ink = [y for y, r in enumerate(rows) if r]
top, bottom = ink[0], ink[-1]
gap_start = next(y for y in range(top + 50, bottom) if not rows[y])
gap_end = next(y for y in range(gap_start, bottom) if rows[y])
print("monogram rows", top, gap_start, "wordmark rows", gap_end, bottom)

def trim(img):
    return img.crop(img.getchannel("A").getbbox())

full = trim(im)
mono = trim(im.crop((0, top, W, gap_start)))
word = trim(im.crop((0, gap_end, W, bottom + 1)))

def is_ivory(p):
    r, g, b, a = p
    return a > 0 and min(r, g, b) > 180 and (max(r, g, b) - min(r, g, b)) < 40

def recolour(img, fn):
    img = img.copy(); px = img.load()
    for y in range(img.size[1]):
        for x in range(img.size[0]):
            p = px[x, y]
            if p[3]:
                px[x, y] = fn(p)
    return img

def ivory_to(rgb):
    return lambda p: (rgb[0], rgb[1], rgb[2], p[3]) if is_ivory(p) else p

def solid(rgb):
    return lambda p: (rgb[0], rgb[1], rgb[2], p[3])

def save(img, name, max_w=None):
    if max_w and img.size[0] > max_w:
        h = round(img.size[1] * max_w / img.size[0]); img = img.resize((max_w, h), Image.LANCZOS)
    img.save(os.path.join(out, name), optimize=True)

# Lockup (W above wordmark) – original is for dark grounds.
save(full, "woetech-lockup-on-dark.png", 1200)
save(recolour(full, ivory_to((0, 0, 0))), "woetech-lockup-on-light.png", 1200)
# Horizontal lockup: monogram left of the wordmark, built by placement only.
def horizontal(word_img):
    mh = 360
    m = mono.resize((round(mono.size[0] * mh / mono.size[1]), mh), Image.LANCZOS)
    wh = round(mh * 0.5)
    w = word_img.resize((round(word_img.size[0] * wh / word_img.size[1]), wh), Image.LANCZOS)
    gap = round(mh * 0.25)
    canvas = Image.new("RGBA", (m.size[0] + gap + w.size[0], mh), (0, 0, 0, 0))
    canvas.paste(m, (0, 0), m)
    canvas.paste(w, (m.size[0] + gap, mh - w.size[1] - round(mh * 0.12)), w)
    return canvas
save(horizontal(word), "woetech-horizontal-on-dark.png", 1200)
save(horizontal(recolour(word, ivory_to((0, 0, 0)))), "woetech-horizontal-on-light.png", 1200)
save(word, "woetech-wordmark-on-dark.png", 1000)
save(recolour(word, ivory_to((0, 0, 0))), "woetech-wordmark-on-light.png", 1000)
# Monogram
save(mono, "woetech-monogram.png", 800)
save(recolour(mono, solid((247, 246, 235))), "woetech-monogram-ivory.png", 800)
save(recolour(mono, solid((0, 0, 0))), "woetech-monogram-black.png", 800)
save(recolour(full, solid((247, 246, 235))), "woetech-lockup-ivory.png", 1200)
save(recolour(full, solid((0, 0, 0))), "woetech-lockup-black.png", 1200)

# App icons: gradient monogram centred on black with 18% padding.
def app_icon(size, pad=0.18, bg=(0, 0, 0, 255)):
    c = Image.new("RGBA", (size, size), bg)
    inner = round(size * (1 - 2 * pad))
    m = mono.copy(); m.thumbnail((inner, inner), Image.LANCZOS)
    c.paste(m, ((size - m.size[0]) // 2, (size - m.size[1]) // 2), m)
    return c
icons = os.path.join(out, "icons"); os.makedirs(icons, exist_ok=True)
for s in (180, 192, 512):
    app_icon(s).save(os.path.join(icons, f"icon-{s}.png"), optimize=True)
app_icon(512, pad=0.28).save(os.path.join(icons, "icon-maskable-512.png"), optimize=True)
for s in (16, 32, 48):
    app_icon(s, pad=0.08).save(os.path.join(icons, f"favicon-{s}.png"), optimize=True)
app_icon(64, pad=0.08).save(os.path.join(icons, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
# Open Graph card: lockup on black, 1200x630.
og = Image.new("RGBA", (1200, 630), (0, 0, 0, 255))
l = full.copy(); l.thumbnail((360, 360), Image.LANCZOS)
og.paste(l, ((1200 - l.size[0]) // 2, (630 - l.size[1]) // 2), l)
og.convert("RGB").save(os.path.join(out, "og-image.png"), optimize=True)
print("done", sorted(os.listdir(out)))
