# Media asset plan

Updated 23 December 2026, when the home page took back version 1's opening and gained five rendered scenes.

## The campaign

Ten real photographs in `public/images/photos/`, graded so that they read as one shoot. `npm run photos` makes them again from the originals, or `npm run photos -- <name>` one of them. Sources, crops and grades are in `src/content/photos.json`; the grade itself is `scripts/photos/grade.py`.

**The treatment.** Shadows settle on the site's ink ground, highlights on its paper. Blue, green and purple light turns to wine. Skin, wood and lamplight keep their warmth. One pool of light holds the subject. Fine grain ties the set together. Nothing is generated, drawn or added.

**The tool.** The `woetech-images` skill was read first. It draws flat graphics and writes prompts for outside generators; it cannot edit a photograph. The work was done with ordinary local tools: Pillow, NumPy and sharp.

**Choosing one.** It must show software being used, designed or built, and suit the words beside it. People are seen from behind, cropped or out of focus. No maker's or product's name in view, no figures that could be taken for a client's results. If nothing fits, use no picture.

**Honesty.** None of these shows WOETECH's staff, offices, clients or products, and no page may say or suggest so.

## Rendered scenes

One original scene for the home page's opening, in `public/images/renders/`. The `woetech-images` skill was read first: it draws flat graphics and writes prompts for outside generators, so it cannot make a cinematic picture itself. It keeps the skill's vocabulary (a square is an agent, light is work moving, coral is a person deciding, once) and is modelled and lit in `scripts/renders/scenes.py`, to be rendered on this computer with Blender's Python module. No generation service, prompt or stock image is involved. `npm run renders` makes it; the file says what it needs.

| File | Where | Size | What it shows |
|---|---|---|---|
| `woetech-hero.webp` | Home, opening | 2880 × 1160 | A row of application windows with work passing through them. One line waits, in coral, for a person |

**The file in place now is a plain burgundy placeholder. Do not publish until it is replaced.** The windows hold plain blocks, not invented screens. They must never be presented as WOETECH's work.

**Drawn in code.** The home page's technical grid (`src/components/grid/`; described in `MOTION_ASSET_MAP.md`) and the About opening's line drawing (`src/components/figure/`, taken unchanged from version 1) are built in the page.

## Photographs

Every source page and set of terms below was opened on 22 December 2026.

| File | Where | Service | What it says there | Creator and source | Licence | Original | Final | What was done |
|---|---|---|---|---|---|---|---|---|
| `woetech-checking-the-work.webp` | AI agent development, opening. Products, agent and automation systems | AI agents | A person checking what software is about to do: supervision | Shopify Partners, Burst, [photograph](https://www.shopify.com/stock-photos/photos/finger-pointing-at-javascript-code) | [Burst Some Rights Reserved](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) | 5760 × 3840 | 1600 × 1200 | Cropped to 4:3. Blue code turned to wine, light on the hand |
| `woetech-two-machines.webp` | AI automation, opening | Automation | Work passing between two machines on one desk | Freestocks, Freestocks, [photograph](https://freestocks.org/photo/man-working-two-notebooks/) | [CC0](https://freestocks.org/about/) | 5081 × 3387 | 1600 × 1200 | Cropped to 4:3, close in, which leaves both makers’ names out. Blue light on the skin neutralised |
| `woetech-app-in-hand.webp` | Home, service card (custom web applications). Web applications, opening | Web applications | A real application in use on a phone. Not presented as our work | Joanna Malinowska, Freestocks, [photograph](https://freestocks.org/photo/iphone-x-female-hands-3/) | [CC0](https://freestocks.org/about/) | 5472 × 3648 | 1600 × 1200 | Cropped to 4:3, food and cup left out. Darkened, light on the hands |
| `woetech-writing-software.webp` | Home, service card (custom software development). Custom software, opening. Products, internal software | Custom software | Code being written, seen over the shoulder | Sarah Pflug, Burst, [photograph](https://www.shopify.com/stock-photos/photos/software-developer-on-php-code) | [Burst Some Rights Reserved](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) | 5760 × 3840 | 1600 × 1200 | Cropped to 4:3. Darkened, light on the screen and hands |
| `woetech-one-entry.webp` | Home, "One request, passed along". Business process automation, opening | Process automation | Something typed in once | Shotstash, ISO Republic, [photograph](https://isorepublic.com/photo/web-design-on-computer/) | [CC0](https://isorepublic.com/license/) | 2100 × 1402 | 2000 × 1500 | Cropped to 4:3. Lamp light kept, screen light turned to wine |
| `woetech-code-and-documentation.webp` | Home, service card (AI agent development). AI integrations, opening | AI integrations | Code on one screen, another system’s documentation on the other | Sarah Pflug, Burst, [photograph](https://www.shopify.com/stock-photos/photos/developer-reviewing-javascript) | [Burst Some Rights Reserved](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) | 5760 × 3840 | 1600 × 1200 | Cropped to 4:3, most of the face left out. The laptop’s page thrown out of focus, so that the product’s name cannot be read |
| `woetech-designing-the-product.webp` | SaaS development, opening. Products, SaaS products | SaaS | A product page being laid out | Shotstash, ISO Republic, [photograph](https://isorepublic.com/photo/woman-web-designer-on-macbook/) | [CC0](https://isorepublic.com/license/) | 2100 × 1402 | 1600 × 1200 | Cropped to 4:3. Lamp light kept, screen light turned to wine |
| `woetech-drawing-the-plan.webp` | Consulting, opening | Consulting | How a system fits together, drawn before it is built | Sarah Pflug, Burst, [photograph](https://www.shopify.com/stock-photos/photos/software-programming-plan) | [Burst Some Rights Reserved](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) | 5760 × 3840 | 1600 × 1200 | Cropped to 4:3. Darkened, light on the notebook |
| `woetech-lit-screen.webp` | Home, service card (AI automation solutions). Services, opening | All | Technology, at its most striking | Matthew Henry, Burst, [photograph](https://www.shopify.com/stock-photos/photos/portrait-of-illuminated-laptop) | [Burst Some Rights Reserved](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) | 4247 × 6370 | 2000 × 1500 | Cropped to 4:3 from an upright original. Edges fade into ink. The red and pink are in the original |
| `woetech-engineers-reviewing.webp` | Custom software, "Rules you can check" | Engineering | Engineers checking code together, seen from behind | Sarah Pflug, Burst, [photograph](https://www.shopify.com/stock-photos/photos/programmers-reviewing-code-on-computer) | [Burst Some Rights Reserved](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) | 5760 × 3840 | 2880 × 1680 | Set to the right of a wider dark frame. Darkened, left side fades into ink |

## Licences

| Library | Terms | What they ask |
|---|---|---|
| Burst (Shopify) | Free for commercial use, copying and adapting. No credit needed | Do not sell the photographs, build a competing library from them or claim to have taken them |
| ISO Republic | CC0, stated on each photograph's page | Do not claim to have taken them |
| Freestocks | CC0, stated for the whole site on its About page, not on each photograph's page | Nothing further |

A licence covers the photographer's rights. None of the libraries promises a signed release from the people pictured, which is another reason to keep faces out. Unsplash, Pexels and Pixabay refused automated visits, so their photographs could not be checked and none is used.

**Left without pictures on purpose:** home (task chooser, applications, process), the opening of Products, Contact, the 404 page, and every comparison, process and question section.

## Removed on 22 December 2026

| What | Why | Kept in |
|---|---|---|
| Ten drawn pictures | Looked like cartoons; photography was asked for | `next-web-removed-visuals-2026-12-22/drawn-scenes/` |
| Code and test-output backgrounds, a tilted form and email, this website on a laptop and phone, six ungraded stock photographs | Decoration, fake-looking or unrelated | `next-web-removed-visuals-2026-12-22/photos-and-renders/` |

Both folders are beside this one. On 23 December the home page's opening photograph (engineer at work) was replaced; it and the site as it was are in `next-web-before-refinement-2026-12-23/`. Nothing in the site refers to them. Social cards (`public/images/og/`) were kept: they are the page title on a brand drawing, and appear only on shared links.

## Adding WOETECH's own footage

1. Put the file in `public/media/` at the path below. A video also needs its poster and captions.
2. In `src/content/media.ts`, set `ready: true` on that entry. Correct `width`, `height` and `alt` if the real file differs.
3. Run `npm run check`. It fails if a published file is missing, or if a file is present but not published.

No page needs editing. An entry used on two pages is replaced on both. To keep a certain part when a picture is cropped, set `focus`, for example `'50% 20%'`.

## Assets needed from the business

Pages do not show a placeholder for these: each service page is complete without them, and the asset joins the example section once `ready` is true.

| Entry | Where it appears | Type | Ratio and size | Recommended content | Path |
|---|---|---|---|---|---|
| `ai-agent` | AI agent development, with the example | Video, 30 to 60 s | 16:9, 1920 × 1080 | One request: the agent reads it, looks things up, prepares an action, and a person approves it | `/media/ai-agent.mp4` |
| `ai-automation` | AI automation, with the example. Products, agent and automation systems | Video, 30 to 60 s | 16:9, 1920 × 1080 | A document arriving, being read and checked, and landing in the next system. Include one exception. | `/media/ai-automation.mp4` |
| `process-automation` | Business process automation, with the example | Video, 30 to 60 s | 16:9, 1920 × 1080 | A request submitted, routed, approved and recorded | `/media/process-automation.mp4` |
| `ai-integration` | AI integrations, with the example | Screen recording, 20 to 40 s | 16:9, 1920 × 1080 | The feature inside the tool people already use, with its sources visible | `/media/ai-integration.mp4` |
| `custom-software` | Custom software, with the example. Products, internal software | Screenshot | 16:10, 1600 × 1000 | The main working screen of a real internal system | `/media/custom-software.webp` |
| `web-app-desktop` | Web applications, with the example | Screenshot | 16:10, 1600 × 1000 | A real application, wide view | `/media/web-app-desktop.webp` |
| `web-app-phone` | Beside the desktop view | Screenshot | 1:2, 780 × 1560 | The same screen of the same application on a phone | `/media/web-app-phone.webp` |
| `saas-product` | SaaS development, with the example. Products, SaaS | Screenshot | 16:10, 1600 × 1000 | Accounts, plan or usage screen of a real product | `/media/saas-product.webp` |
| `about-team` | About, above "What we hold ourselves to". Nothing shows there until it is supplied | Photograph | 2:1, 2400 × 1200 | The team at work, in their real workplace. No stock photography. | `/media/about-team.webp` |

- **Component:** `src/components/media/Media.tsx` (`Screens` pairs the two application views).
- **Video files:** MP4 (H.264), ideally under 15 MB, with a WebP poster of the same size at `<name>-poster.webp` and WebVTT captions at `<name>.vtt`. A silent recording still needs captions that say what happens.
- **Before publishing a client system:** get written permission, and replace real names, amounts and addresses.
- **Case studies:** there is no case study page, because no project has been approved for publication. Each one needs permission, two or three real screenshots (1600 × 1000) and facts the client has confirmed.

- **Photographs that step aside:** on Products, a photograph stands in until the asset is supplied. Setting `ready: true` replaces it. No page needs editing.
