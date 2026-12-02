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

1. **WhatsApp contact.** The site links to WhatsApp from the contact page, the same behaviour as the old site's chat button (it opens the Managing Director's personal number). Suggested replacement: a WhatsApp Business number with a short enquiry form in front of it (product, quantity, drawing available or not) that pre-fills the first message and can also route to the sales inbox. Decision pending with the owner.
2. **Enquiry form delivery.** The form opens the visitor's email app. A form backend (for example Web3Forms, Formspree, or a Cloudflare Pages Function with email) would let enquiries arrive without an email app and allow file uploads for drawings.
3. **MIS login.** The old site serves an internal MIS at `/pstb_mis` on the same domain. It must move to a subdomain (for example `mis.ueiindia.com`) before DNS for `ueiindia.com` points here.
4. **Photography and logo.** Imagery comes from the 2015 company film and small photos from the old site. New product photos and a vector logo would lift the site.
