# BuiltByAngelo landing page

A single static marketing page for Agent Harness Setup, built with Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui and Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Where things live

- `content/landing.ts`: all page copy, typed. Text in `backticks` renders as inline code.
- `lib/links.ts`: booking, social, project and source URLs (the only place they're defined).
- `components/sections/*`: the ten sections, in page order in `app/page.tsx`. Sections are server components; only the diff, setup tabs, checklist, estimator, agent loop, FAQ, bar chart, timeline line and mobile nav are client components.
- `components/ui/*`: shadcn/ui components (new-york v4).
- `app/opengraph-image.tsx`, `app/twitter-image.tsx`: generated social preview.

## Before deploying

- Set `NEXT_PUBLIC_SITE_URL` (for example `https://builtbyangelo.com`). It sets the canonical URL and makes the Open Graph image URL absolute. Without it the build warns and uses localhost.
- Have a lawyer review the guarantee wording before it goes into a contract.

## Notes

- One light theme (warm off-white with dark terminal surfaces for the diff, guarantee band, final CTA and footer).
- Scroll reveals only hide content once JavaScript has run (`.js` class on `<html>`), so the page is fully readable without JS. Reduced-motion users see everything in its final state.
- The self-check keeps its state in memory only. The page has no forms, cookies, analytics or storage.
