# SEO implementation

## Per page

Titles and descriptions come from `src/content/site.ts` and `services.ts`, which also drive the sitemap. Tests require them to be unique, titles at most 62 characters including the brand, and descriptions 70 to 160. Every page sets a canonical URL, Open Graph and Twitter card tags, and one `h1`.

## Site level

| Item | Implementation |
|---|---|
| Base URL | `NEXT_PUBLIC_SITE_URL`, default `https://woetech.com` |
| Sitemap | `/sitemap.xml`, 13 URLs, no invented `lastmod` dates |
| Robots | `/robots.txt`, all allowed, links the sitemap |
| Manifest and icons | `/manifest.webmanifest` and app icon files |
| 404 | Real 404 status, `noindex` |

## Structured data

| Type | Where |
|---|---|
| Organization and WebSite | All pages. Name, URL, logo, description only |
| BreadcrumbList | Every page below home, generated with the visible trail |
| Service | Eight service pages |
| FAQPage | Eight service pages, identical to the visible answers |

Google stopped showing FAQ rich results in May 2026, so that markup is there to describe the content, not to win a search feature. No Product, Review, LocalBusiness, address, phone or profile data, because none is verified.

## Checked

Browser QA confirmed on all routes: canonical, description, `og:title`, unique titles, JSON-LD that parses, resolving internal links and anchors. Lighthouse SEO scored 100 on the four routes measured.

## Not done

- Validation in Google's Rich Results Test or validator.schema.org (needs the site online).
- Keyword research. Page intents are reasoned, not backed by search volume data.
- No analytics or Search Console.

## At launch

1. Set the domain, redirect `http` and `www` to the canonical host.
2. Verify in Search Console and Bing Webmaster Tools and submit the sitemap.
3. Run the structured data validators on one page of each type.
4. Add `sameAs` profiles and a contact point to Organization only when they exist.
