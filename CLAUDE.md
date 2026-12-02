# ueiindia.com

Static Astro 7 site with Tailwind CSS 4, pnpm. See README.md for layout and commands.

- Content lives in `src/data/`. Do not invent facts about the company: every claim traces to `ueiindia-website-export/` (local, git-ignored) or to the owner.
- Output stays fully static so the same `dist/` deploys to Vercel and Cloudflare Pages. No adapters or server routes without the owner's say.
- Redirects and headers exist twice: `vercel.json` and `public/_redirects` plus `public/_headers`. Change both.
- Pages pick type and colour roles from `src/styles/`; they do not set their own sizes, weights or colours. No em dashes in copy (the build validator fails on them).
- Titles stay within 60 characters and descriptions within 160; `pnpm validate:build` checks this, the single h1, canonicals, JSON-LD and internal links.
- Hero video starts from script, never the `autoplay` attribute, so reduced-motion and save-data are respected.
