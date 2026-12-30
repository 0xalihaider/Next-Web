"""Grades the site's photographs. Run by scripts/photos.mjs (`npm run photos`), which fetches the originals.

Every picture gets one treatment, so photographs by different people read as one shoot: shadows settle on the brand's
ink, highlights on its paper, blue, green and purple light turns to wine, warm colour (skin, wood, lamplight) is kept.
A soft pool of light holds the subject and fine grain ties it together. Nothing is drawn, added or generated.
"""
import json, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

LUMA = np.array([.2126, .7152, .0722], dtype=np.float32)
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], dtype=np.float32) / 255


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def grade(im, ink, paper, wine, exposure=1, gamma=1, light=None, falloff=0, fade=None, keep=.8, cool=1, seed=1):
    a = np.clip(np.asarray(im.convert('RGB'), dtype=np.float32) / 255 * exposure, 0, 1) ** gamma
    h, w, _ = a.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    if light:  # x, y and radius as shares of the frame; the radius is of its height
        d = np.hypot((xx / w - light[0]) * w / h, yy / h - light[1]) / light[2]
        a *= (1 - falloff * smooth(.25, 1.15, d))[..., None]
    if fade: a *= smooth(fade[0], fade[1], xx / w)[..., None]  # into plain ink, for words
    lum = (a @ LUMA)[..., None]
    colour = a - lum
    warm = smooth(-.02, .10, a[..., 0:1] - a[..., 2:3])
    tint = wine - wine @ LUMA
    toned = lum + colour * (keep * warm + (1 - warm) * .12)
    toned += (1 - warm) * np.clip(np.abs(colour).max(-1, keepdims=True) * 1.6, 0, 1) * tint * .82 * cool
    toned += smooth(.02, .3, lum) * (1 - smooth(.35, .85, lum)) * tint * .18
    toned = np.clip(toned, 0, 1)
    toned = toned * .55 + toned * toned * (3 - 2 * toned) * .45
    out = ink + (paper - ink) * toned
    noise = np.random.default_rng(seed).normal(128, 26, (h, w)).clip(0, 255).astype('uint8')
    noise = np.asarray(Image.fromarray(noise).filter(ImageFilter.GaussianBlur(.7)), dtype=np.float32)[..., None] - 128
    out += noise / 1300 * smooth(0, .12, lum)  # none in the plain ink, so it meets the page without a seam
    return Image.fromarray((np.clip(out, 0, 1) * 255 + .5).astype('uint8'))


def one(job):
    name, p, colours, source, out = job
    im = Image.open(source).convert('RGB')
    w, h = im.size
    if 'soften' in p:  # a page on a screen, thrown out of focus so that no product's name can be read
        mask = Image.new('L', im.size)
        ImageDraw.Draw(mask).polygon([(x * w, y * h) for x, y in p['soften']], fill=255)
        im.paste(im.filter(ImageFilter.GaussianBlur(w / 260)), mask=mask.filter(ImageFilter.GaussianBlur(w / 500)))
    W, H = p['width'], p['height']
    if 'place' in p:  # set to one side of a wider black frame: how wide, and how far from the left
        wide, left, top = p['place']
        size = (round(W * wide), round(W * wide * h / w))
        frame = Image.new('RGB', (W, H))
        frame.paste(im.resize(size, Image.LANCZOS), (round(W * left), round(H * top)))
        im = frame
    else:
        x0, y0, x1 = p['crop']
        box = (x0 * w, y0 * h, x1 * w, y0 * h + (x1 - x0) * w * H / W)
        assert box[3] <= h + 1, f'{name}: the crop runs off the picture'
        im = im.resize((W, H), Image.LANCZOS, box=(box[0], box[1], box[2], min(h, box[3])))
    grade(im, *colours, **p.get('grade', {})).save(out)
    return name


if __name__ == '__main__':
    job = json.load(sys.stdin)
    colours = [rgb(c) for c in job['colours']]
    with ProcessPoolExecutor(min(4, os.cpu_count() or 1)) as pool:
        for name in pool.map(one, [(p['name'], p, colours, p['source'], p['out']) for p in job['photos']]): pass
