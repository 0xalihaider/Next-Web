---
name: "woetech-images"
description: "Makes WoeTech images without any API: draws flat brand graphics with code as PNG and SVG, and writes Midjourney or Google Flow prompts when a photograph is needed. Use for any WoeTech image, graphic, social card or artwork."
---

# WoeTech images

Make real image files on this computer by drawing them with code. Never call an image API, ask for an API key, or send anything to an online generator. Do not change the website unless asked.

## Choose the route

| The request needs | Do this |
|---|---|
| A flat graphic: lines, shapes, a diagram, a social card, a service image | **Draw it** (part A). This is the default |
| Something that must look photographed: paper texture, light, depth | **Write a prompt** (part B). Say plainly that code cannot draw a photograph |
| A genuine screenshot, or a photo of real people | Say it must be captured for real, and stop |

## Brand rules for both routes

If the project has the design system (`tokens/tokens.json`, `docs/brand/`) or `VISUAL_STYLE_BIBLE.md`, read the relevant parts first. The design system wins over this file.

WoeTech's pictures are parts of one drawing, the running chart.

| Element | Means |
|---|---|
| Ink line slanting down to the right at 60 degrees | Software moving work |
| Flat coral line, three times thicker | Work waiting for a person to decide |
| Square, in ink | An AI agent |
| White circle with an ink edge | A person |
| Bands or sheets | Separate tools or systems |
| Page outline with solid bars | A web application. Never letters or invented screens |
| Slanted piece filling an opening | Custom software |

- Coral only where a person decides, once per image. The one exception is a full coral ground.
- About 85% light ground, 12% ink, 3% coral.
- No gradients, shadows, glows, blur, glass, rounded cards, robots, brains, circuits, gears, factories, stock scenes or invented people.
- No made-up numbers, clients, quotes or dashboards.
- Never redraw, recolour, rotate or crop the logo. Place the supplied PNG only.
- Text only when asked for. Funnel Display, sentence case, left aligned, one colour.

# Part A. Draw it

## Steps

1. State the one message of the image in a sentence. Pick the size.
2. Save the helper below as `wt.py` in a temporary folder, exactly as written. It needs Python 3.10 or newer and Chrome, Chromium or Edge. It installs nothing.
3. Write a short script that uses it. Start from the nearest recipe and change it to fit the message. Do not return an unchanged recipe unless it already says the right thing.
4. Run it. It writes a `.svg` and a `.png`.
5. **Open the PNG and look at it.** Fix it and run again until it passes the checks.
6. Save to the folder the user names, or `woetech-images/`. Use a new lower-case name starting `woetech-`. Never overwrite a file without asking.
7. Reply with the file paths, one line on what the image says, and alt text.

If no browser is found, ask for its location and set `CHROME_PATH`. The SVG is still saved and usable.

## Helper

```python
"""WoeTech drawing helper. Standard library only. No network."""
import base64, os, re, shutil, struct, subprocess, tempfile, zlib
from xml.sax.saxutils import escape

PAPER, WHITE, QUIET, BLUSH = '#F7F3F5', '#FFFFFF', '#F0EBEE', '#FFE3E4'
AUBERGINE, INK, CORAL = '#2E1624', '#1E0B16', '#FF3752'
SLANT = 0.57735  # sideways travel for each unit down: 60 degrees

class Drawing:
    def __init__(self, w, h, ground=PAPER, title='', unit=None):
        self.w, self.h, self.ground, self.title = w, h, ground, title
        self.u = unit or max(1, min(w, h) / 810)  # 1 unit = 1 CSS px at 1440 x 810
        self.ink = PAPER if ground == AUBERGINE else INK
        self.hold_colour = WHITE if ground == CORAL else CORAL
        self.b, self.fonts = [], {}

    def line(self, x, y, *steps, colour=None):
        """Steps: ('down', dy) slants at 60 degrees; ('hold', dx) is a wait for a person;
        ('flat', dx) is work standing still. Returns the end point."""
        c = colour or self.ink
        for kind, n in steps:
            if n <= 0: raise ValueError('Work only moves down and to the right')
            nx, ny = (x + n * SLANT, y + n) if kind == 'down' else (x + n, y)
            hold = kind == 'hold'
            self.b.append((1 if hold else 0, f'<path d="M{x:.2f} {y:.2f}L{nx:.2f} {ny:.2f}" stroke="{self.hold_colour if hold else c}" stroke-width="{(6 if hold else 2) * self.u:.2f}"/>'))
            x, y = nx, ny
        return x, y

    def shape(self, points, fill=None, stroke=None):
        p = ' '.join(f'{x:.2f},{y:.2f}' for x, y in points)
        self.b.append((0, f'<polygon points="{p}" fill="{fill or "none"}" stroke="{stroke or "none"}" stroke-width="{2 * self.u:.2f}"/>'))

    def rect(self, x, y, w, h, fill=None, stroke=None, cut=0):
        """cut slices the lower right corner at 60 degrees; cut is its height."""
        self.shape([(x, y), (x + w, y), (x + w, y + h - cut), (x + w - cut * SLANT, y + h), (x, y + h)], fill, stroke)

    def agent(self, cx, cy, size):
        self.b.append((2, f'<rect x="{cx - size / 2:.2f}" y="{cy - size / 2:.2f}" width="{size}" height="{size}" fill="{self.ink}"/>'))

    def person(self, cx, cy, size):
        self.b.append((2, f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{size / 2}" fill="{WHITE}" stroke="{INK}" stroke-width="{2 * self.u:.2f}"/>'))

    def font(self, family, path):
        self.fonts[family] = base64.b64encode(open(path, 'rb').read()).decode()

    def text(self, x, y, lines, size, family='Funnel Display', weight=500, colour=None):
        """Left aligned. y is the first baseline. lines is a list: break lines yourself."""
        if family not in self.fonts: raise ValueError(f'Load {family} with font() first')
        for i, t in enumerate(lines):
            self.b.append((3, f'<text x="{x}" y="{y + i * size * 1.03:.2f}" font-family="{family}" font-weight="{weight}" font-size="{size}" letter-spacing="{-0.026 * size:.2f}" fill="{colour or self.ink}">{escape(t)}</text>'))

    def logo(self, x, y, height, path):
        """Places a supplied logo PNG unchanged, in its own proportions."""
        raw = open(path, 'rb').read()
        if raw[:8] != b'\x89PNG\r\n\x1a\n': raise ValueError('Use the supplied PNG')
        w, h = struct.unpack('>II', raw[16:24])
        self.b.append((3, f'<image x="{x}" y="{y}" width="{height * w / h:.2f}" height="{height}" href="data:image/png;base64,{base64.b64encode(raw).decode()}"/>'))

    def svg(self):
        faces = ''.join(f"@font-face{{font-family:'{f}';src:url(data:font/woff2;base64,{d}) format('woff2');font-weight:300 800}}" for f, d in self.fonts.items())
        body = '\n'.join(s for _, s in sorted(self.b, key=lambda e: e[0]))
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" role="img" aria-label="{escape(self.title, {chr(34): "&quot;"})}">\n'
                f'<title>{escape(self.title)}</title>\n' + (f'<style>{faces}</style>\n' if faces else '') +
                f'<rect width="{self.w}" height="{self.h}" fill="{self.ground}"/>\n<g fill="none" stroke-linecap="butt">\n{body}\n</g>\n</svg>\n')

    def save(self, name, scale=1):
        """Writes name.svg and name.png. Returns the PNG path."""
        name = os.path.abspath(name)
        os.makedirs(os.path.dirname(name), exist_ok=True)
        svg = self.svg()
        with open(name + '.svg', 'w', encoding='utf-8') as f: f.write(svg)
        return render(svg, name + '.png', self.w, self.h, scale)

def find_browser():
    names = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'msedge', 'chrome']
    paths = [os.environ.get('CHROME_PATH', ''),
             '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
             '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
             r'C:\Program Files\Google\Chrome\Application\chrome.exe',
             r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
             r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe']
    return next((p for p in paths + [shutil.which(n) or '' for n in names] if p and os.path.exists(p)), None)

def render(svg, png, w, h, scale=1):
    browser = find_browser()
    if not browser: raise RuntimeError('No Chrome, Chromium or Edge found. Set CHROME_PATH. The SVG is saved.')
    if os.path.exists(png): os.remove(png)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        page = os.path.join(d, 'page.html')
        with open(page, 'w', encoding='utf-8') as f:
            f.write('<!doctype html><meta charset="utf-8"><style>html,body{margin:0;overflow:hidden}svg{display:block}</style>' + svg)
        cmd = [browser, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
               f'--user-data-dir={os.path.join(d, "profile")}', f'--force-device-scale-factor={scale}',
               f'--window-size={w},{h + 200}', '--virtual-time-budget=3000', f'--screenshot={os.path.join(d, "full.png")}',
               'file:///' + page.replace(os.sep, '/').lstrip('/')]
        if hasattr(os, 'geteuid') and os.geteuid() == 0: cmd.insert(1, '--no-sandbox')
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=90)
        full = os.path.join(d, 'full.png')
        if not os.path.exists(full): raise RuntimeError('Rendering failed: ' + r.stderr[-400:])
        crop(full, png, round(h * scale))
    return png

def crop(src, dst, rows):
    """Keeps the first rows of a PNG. Headless Chrome can lose the bottom of a window, so we render taller."""
    raw = open(src, 'rb').read(); pos, head, data, keep = 8, None, b'', []
    while pos < len(raw):
        n = struct.unpack('>I', raw[pos:pos + 4])[0]; kind = raw[pos + 4:pos + 8]; body = raw[pos + 8:pos + 8 + n]; pos += 12 + n
        if kind == b'IHDR': head = body
        elif kind == b'IDAT': data += body
        elif kind != b'IEND': keep.append((kind, body))
    w, h, depth, ctype = struct.unpack('>IIBB', head[:10])
    stride = 1 + (w * depth * {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}[ctype] + 7) // 8
    if h < rows: raise RuntimeError(f'Rendered {h} rows, needed {rows}')
    chunk = lambda k, b: struct.pack('>I', len(b)) + k + b + struct.pack('>I', zlib.crc32(k + b))
    out = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>II', w, rows) + head[8:]) + b''.join(chunk(k, b) for k, b in keep)
    out += chunk(b'IDAT', zlib.compress(zlib.decompress(data)[:rows * stride], 9)) + chunk(b'IEND', b'')
    with open(dst, 'wb') as f: f.write(out)
```

## Recipes

Starting points, one per service. Each scales to other sizes.

```python
from wt import *
S = SLANT

def agents(name, ground=PAPER, w=1440, h=810):
    d = Drawing(w, h, ground, 'Work reaches an agent. It sends two lines on and holds one for a person.')
    size, tx, ty = h * .3, w * .3, h * .36
    for k in (0, 1, 2):                                   # incoming work
        x = tx - size * .3 + k * size * .3
        d.line(x - (ty + 20) * S, -20, ('down', ty + 20))
    d.agent(tx, ty, size)
    y0 = ty + size / 2
    d.line(tx - size * .4, y0, ('down', h))               # outgoing work
    d.line(tx, y0, ('down', h))
    x, y = d.line(tx + size * .4, y0, ('down', h * .16), ('hold', w * .24))
    d.person(x - w * .12, y - h * .075, h * .11)
    d.line(x, y, ('down', h))
    return d.save(name)

def automations(name, w=1440, h=810):
    d = Drawing(w, h, WHITE, 'Lines of work cross four systems without a break. One waits for a person.')
    band = h / 4
    for i in (1, 3): d.rect(0, i * band, w, band, QUIET)
    for i in range(-3, 9):
        x = w * (.02 + i * .12)
        if i in (4, 5): continue                          # room for the hold
        if i == 3: d.line(x - 20 * S, -20, ('down', band * 2.5 + 20), ('hold', w * .24), ('down', h))
        else: d.line(x - 20 * S, -20, ('down', h + 40))
    return d.save(name)

def web(name, w=1080, h=1350):
    d = Drawing(w, h, QUIET, 'One page, shaped for a desktop, a tablet and a phone.')
    def page(x, y, pw, ph, main=False):
        d.rect(x, y, pw, ph, WHITE, INK)
        m = w * .035
        d.rect(x + m, y + m, pw - 2 * m, h * .05, INK)
        for i, f in enumerate((.86, .64, .74)): d.rect(x + m, y + m + h * .08 + i * h * .03, (pw - 2 * m) * f, h * .012, INK)
        if main: d.rect(x + m, y + ph - m - h * .042, w * .26, h * .042, CORAL, cut=h * .025)
    page(w * .07, h * .1, w * .98, h * .42, True)
    page(w * .07, h * .57, w * .46, h * .5)
    page(w * .6, h * .57, w * .26, h * .5)
    return d.save(name)

def custom(name, w=1440, h=810):
    d = Drawing(w, h, PAPER, 'A part cut to fit an unusual opening, with work running through it.')
    top, deep, left, wide = h * .3, h * .4, w * .3, w * .3
    d.rect(0, top, w, deep, INK)
    g = h * .012
    d.shape([(left, top), (left + wide, top), (left + wide + deep * S, top + deep), (left + deep * S, top + deep)], PAPER)
    d.shape([(left + g, top), (left + wide - g, top), (left + wide - g + deep * S, top + deep), (left + g + deep * S, top + deep)], WHITE, INK)
    for k in (.25, .5, .75):
        x = left + wide * k - top * S
        d.line(x - 20 * S, -20, ('down', h + 40))
    return d.save(name)
```

With words and the logo:

```python
d = Drawing(1200, 630, PAPER, 'Software moves the work. Your people keep the decisions.')
d.font('Funnel Display', FONT_FILE)      # the Latin .woff2
d.logo(64, 56, 34, LOGO_FILE)            # woetech-horizontal-on-light.png
d.text(64, 430, ['Software moves the work.', 'Your people keep the decisions.'], 58)
for x in (980, 1120): d.line(x, -10, ('down', 700))
d.line(760, -10, ('down', 150), ('hold', 170), ('down', 600))
d.save('woetech-social-card', scale=2)
```

- **Font file:** look for `funnel-display-latin-wght-normal.woff2` in the project's `node_modules/@fontsource-variable/funnel-display/files/`. If it is missing, ask before downloading it. Never substitute another typeface.
- **Logo file:** in the design system's `public/brand/`. Use `on-light` on paper, white and quiet; `on-dark` on aubergine; the black monogram on coral. Leave clear space of a quarter of the mark's height.
- On an aubergine ground, lines turn paper-white by themselves. On coral, holds turn white.

## Composition

- Lines run off the edge. Start above the top edge and end below the bottom.
- Parallel lines keep even gaps, at least 4% of the width, and never touch, cross or nearly merge.
- One clear focus, off centre. Leave a large calm area.
- Be bold: main shapes take at least a quarter of the height.
- A flat ink line means work standing still. Do not use one as a connector.
- Text must not touch a line.

## Sizes

| Use | Drawing size | Scale |
|---|---|---|
| Social card | 1200 x 630 | 2 |
| Wide image, 16:9 | 1440 x 810 | 2 |
| Service image, 4:5 | 1080 x 1350 | 2 |
| Square post | 1080 x 1080 | 2 |
| Full-width plate, 21:9 | 1920 x 823 | 2 |

Pass `scale` to `save()`. The recipes save at scale 1 for quick checks; save finals at 2.

## Check the picture

- Can you tell what it says without the title?
- Is coral used once, for a decision?
- Is every slant 60 degrees, falling to the right?
- Is nothing cut off by accident, crowded or overlapping?
- Would it still read at 300 px wide?
- Is it free of invented facts?

# Part B. Write a prompt for a photograph

The user pastes these into Midjourney or Google Flow by hand. The scene is the same drawing, built as a real paper model on a table: ink in channels pressed into cotton paper, a flat matte coral bar, a square ink tile, a round white porcelain disc. Light comes from one window at upper left.

Rules: one frozen moment, no camera moves; describe every object in full so the prompt works alone; no people, text, logos, devices or interfaces.

**Midjourney** (V9 was the default on 22 December 2026; check if that is more than two months ago)

```text
[Subject, fully described]. [Composition]. [Camera angle], [lens]. [Light and shadow direction]. Editorial still-life photograph of a real handmade paper model, cool-white cotton paper with a faint pink undertone, aubergine-black ink, restrained colour, matte surfaces, shadows lifted to deep aubergine, fine film grain, medium format --ar [ratio] --v 9 --raw --s 75 --hd --sref [approved style image URL] --sw 100 --no text, letters, numbers, logo, watermark, person, hands, face, robot, circuit, gears, machinery, screen, glow, neon, lens flare, colour gradient, glass, gold, wood grain, cream paper, clutter
```

Leave out `--sref` and `--sw` if there is no approved style image. If the scene has no coral, add `red, pink, coral, orange` to `--no`.

**Google Flow**

```text
Create one [ratio] photograph of a real handmade paper model.

Subject: [fully described]
Setting: A plain studio table covered in cool-white cotton paper; nothing else in the room is visible.
Composition: [placement and empty area]
Camera: [angle, lens]. Focus: [what is sharp]
Light: [height and time], from a window at upper left, shadows falling to the lower right.
Materials: Thick cotton paper with visible tooth; matte aubergine ink; [others in the scene]; no shine.
Colour: Paper #F7F3F5 as white, shadows lifted to aubergine #2E1624 and never black, coral #FF3752 the only saturated colour, fine grain.
Every slanted line on the paper falls from upper left to lower right at 60 degrees from horizontal, measured on the paper itself.
No text, logos, people, hands, robots, machinery, devices, screens, glow, gradients, glass or glossy plastic. No cream cast. No extra objects.
```

To hold the angle, draw the scene with part A and tell the user to attach that PNG in Flow with: "Use this drawing only for the position and angle of the lines."

Prefer Flow when objects must match an earlier image, and for edits. For an edit, write: "Edit the attached image. Keep everything exactly as it is. Change only this: [the finished state]."

Give the prompts in code blocks, then the filename, ratio, what to attach and alt text.