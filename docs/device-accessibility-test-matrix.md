# Device and accessibility test matrix

13 December 2026, production build, on one Linux machine. Statuses: Passed, Failed, Inconclusive, Not tested, Blocked.

Emulated widths are not phones, Playwright WebKit is not Safari, and axe is not a screen reader. Those rows are kept separate.

## Automated

| Environment | What ran | Status |
|---|---|---|
| Chrome 156, widths 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 | `npm run qa`: 13 routes, overflow, clipped content, small targets, console, axe, keyboard, menu, demo, form states (1,638 checks) | Passed |
| Chrome 156, production and `next dev` | `scripts/nav-check.mjs`: header at nine widths | Passed |
| Playwright WebKit 27.2 (Linux), widths 360, 375, 390, 430, 768, 1440 | 13 routes (overflow, font, images), menu, services panel, demo, comparison switch, sticky header, form validation, console (316 checks) | Passed |
| Chrome, 640×400 (200% zoom of 1280×800), 844×390, 320×640 | 5 routes for overflow and clipping; menu call to action and close button reachable | Passed after one fix (close button scrolled off screen) |
| Chrome and WebKit, widths 390, 1024, 1440 | Demo focus and content, services panel position and closing, products panels and labels (40 checks each) | Passed |
| Firefox | Playwright's Firefox download stalled at 0% | Blocked |

## Real devices and browsers

| Environment | Status | Why |
|---|---|---|
| iPhone, Safari | Not tested | No device |
| Android phone, Chrome | Not tested | No device |
| Safari on macOS | Not tested | No Mac |
| Firefox desktop | Not tested | See above |

## Screen readers

| Screen reader | Status | Why |
|---|---|---|
| VoiceOver (iOS, macOS) | Not tested | No Apple device |
| NVDA, JAWS (Windows) | Not tested | No Windows machine |
| Orca (Linux) | Not tested | Installed, but speech output cannot be heard or judged from this session |

axe reported no violations in Chrome. That covers markup rules only. Announcement order, live region timing and whether the illustrations make sense by ear are unverified.

## Risks to check first on real hardware

| Area | Risk |
|---|---|
| Services panel | Uses `popover`. Needs Safari 17 or later; on older versions the button does nothing. The same links are in the footer and on `/services`. |
| Mobile menu | `<dialog>` with scroll lock through `:has()` (Safari 15.4 or later). iOS Safari can still scroll the page behind an open dialog. |
| Sticky header | iOS address bar resizing |
| Contact form | iOS zoom on focus, keyboard covering the field, native select styling |
| Demo status | A `role="status"` region that also takes focus may be announced twice |

## Manual test plan

The steps for phones, Safari, VoiceOver and NVDA are in `.claude/skills/woetech-website-quality/references/device-and-screen-reader-tests.md`. Record each row with device, OS, browser and date. For the services panel add: open by touch, keyboard and pointer; close by Escape, outside tap and choosing a service.
