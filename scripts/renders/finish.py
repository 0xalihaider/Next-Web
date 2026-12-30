"""Develops the scenes: glow round the lights, a film curve, the brand's ink as the darkest tone, a dark top on the cards
for their words, and fine grain. Reads JSON on stdin: {ink, ground, jobs: [{name, source, out, width, height}]}."""
import json, sys
import numpy as np
from PIL import Image

rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], dtype=np.float32) / 255
job = json.load(sys.stdin)
ink = rgb(job['ink'])


def blur(a, r):
    """Gaussian blur, done small and enlarged: a glow has no detail to lose."""
    h, w, _ = a.shape
    k = max(1, int(r / 4))
    size = (max(1, w // k), max(1, h // k))
    small = np.stack([np.asarray(Image.fromarray(a[..., c]).resize(size, Image.BOX)) for c in range(3)], -1)
    n = max(1, int(r / k * 3))
    g = np.exp(-.5 * (np.arange(-n, n + 1) / (r / k)) ** 2)
    g = (g / g.sum()).astype(np.float32)
    for axis in (0, 1):
        pad = [(n, n) if i == axis else (0, 0) for i in range(3)]
        p = np.pad(small, pad, mode='edge')
        small = sum(np.take(p, range(i, i + small.shape[axis]), axis) * v for i, v in enumerate(g))
    return np.stack([np.asarray(Image.fromarray(small[..., c].astype(np.float32)).resize((w, h), Image.BICUBIC)) for c in range(3)], -1)


for j in job['jobs']:
    a = np.nan_to_num(np.load(j['source'])).astype(np.float32).clip(0, 12)
    h, w, _ = a.shape
    s = h / 1600 if h > w else h / 1160
    lit = np.clip(a - .55, 0, 4)
    a = a * 1.25 + sum(blur(lit, r * s) * k for r, k in ((5, .30), (22, .24), (90, .34), (260, .34)))
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    a *= (1 - .42 * np.clip(np.hypot((xx / w - .5) * 1.5, (yy / h - .56) * 1.25), 0, 1) ** 2)[..., None]
    if h > w:  # a quiet wine light behind the subject
        d = np.hypot((xx / w - .5) * 1.25, (yy / h - .68) * 1.35)
        a += np.exp(-(d / .34) ** 2)[..., None] * np.array([.040, .0045, .013], dtype=np.float32)
        t = np.clip((yy / h - .27) / .20, 0, 1)
        a *= (.10 + .90 * t * t * (3 - 2 * t))[..., None]
    a = a * (2.51 * a + .03) / (a * (2.43 * a + .59) + .14)  # ACES film curve
    a = np.clip(a, 0, 1) ** (1 / 2.2)
    grain = np.random.default_rng(7).normal(0, 1, (h, w, 1)).astype(np.float32)
    a = ink + (1 - ink) * a + grain * .006
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype('uint8'))
    if im.size != (j['width'], j['height']): im = im.resize((j['width'], j['height']), Image.LANCZOS)
    im.save(j['out'])
