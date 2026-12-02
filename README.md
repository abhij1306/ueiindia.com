# ueiindia.com

Website for United Engineering Industries Pvt. Ltd., Bhopal. Static Astro site with Tailwind CSS 4.

## Commands

| Command        | What it does                                                      |
| -------------- | ----------------------------------------------------------------- |
| `pnpm dev`     | Dev server on http://localhost:3300                               |
| `pnpm build`   | Static build into `dist/`                                         |
| `pnpm preview` | Serve the build locally                                           |
| `pnpm verify`  | Type check, unit tests, build and build validation (what CI runs) |

## Where things live

- `src/data/`: all site content (products, capabilities, company facts, careers, contact details). Edit text here, not in pages.
- `src/pages/`: one file per route. `products/[slug].astro` renders every product from `src/data/products.ts`.
- `src/components/`, `src/styles/`: shared components, type roles and colour roles. Pages do not set their own sizes or colours.
- `src/lib/schema.ts`: JSON-LD (Organization, WebSite, BreadcrumbList, Product).
- `public/media/hero.mp4`: the 24 second hero cut from the company film. `public/certificates/`: approval PDFs.
- `ueiindia-website-export/`: the old site's content, kept locally as source material and ignored by git.

## Hosting

The build is plain static files, so it runs on any static host.

- Vercel: `vercel.json` holds redirects and headers.
- Cloudflare Pages: build command `pnpm build`, output directory `dist`. `public/_redirects` and `public/_headers` hold the same redirects and headers.

When a redirect or header changes, change it in both places. A unit test checks the old `.php` URLs are redirected on both.

## Open decisions

1. **WhatsApp number.** Decided by the owner on 2026-12-02: a floating "WhatsApp us" button on every page opens a short enquiry panel that pre-fills the first message, it uses the current number, and the Managing Director's mobile stays listed on the contact page. Still open: moving to a dedicated WhatsApp Business number (change `whatsappNumber` in `src/data/site.ts`).
2. **Enquiry form delivery.** The form opens the visitor's email app. A form backend (for example Web3Forms, Formspree, or a Cloudflare Pages Function with email) would let enquiries arrive without an email app and allow file uploads for drawings.
3. **MIS login.** The old site serves an internal MIS at `/pstb_mis` on the same domain. It must move to a subdomain (for example `mis.ueiindia.com`) before DNS for `ueiindia.com` points here.
4. **Photography and logo.** Imagery comes from the 2015 company film and small photos from the old site. New product photos and a vector logo would lift the site.
