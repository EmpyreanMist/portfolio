# Christian Fryksten — Portfolio

A developer portfolio built with Next.js. The homepage combines editorial content, selected project work, a procedural WebGL sculpture, and scroll choreography. `/labs` is a Playground with three browser native experiments and a small Monkeytype metric.

## Run locally

```bash
npm install
npm run dev
```

For a production check:

```bash
npm run build
npm run start
```

## Structure

- `src/app/data/portfolio.js` keeps the project, experience, contact and CV links together.
- `src/app/data/copy.js` contains the English and Swedish interface copy. The first request uses the browser's preferred language; the EN/SV switch stores a cookie for future visits.
- `src/app/components/experience/` contains the navigation, shared Kinetic Core and home scroll sequences.
- `src/app/components/playground/` contains the three experiments.
- `src/app/lib/motion.js` holds shared motion timing and the reduced motion check.
- `src/app/globals.css` defines the visual system and responsive layouts.

GSAP and ScrollTrigger control the pinned hero and desktop project sequence. Lenis connects its scroll updates to ScrollTrigger on desktop. The same React Three Fiber sculpture remains mounted across routes, while the material study in Playground loads separately. On mobile and for reduced motion preferences, scrolling stays native and major pinned motion is removed.

The Monkeytype metric shows the 15, 30, 60 and 120 second personal bests. It uses `/api/monkeytype` and needs `MONKEYTYPE_API_KEY` in `.env.local` locally or the host's server-side environment variables. If it is unavailable, the Playground keeps a link to the public profile without displaying fabricated numbers. No other Playground experiment needs credentials. Never prefix the key with `NEXT_PUBLIC_`.

The language switch sets one first-party `site-language` cookie for up to 12 months. `/cookies` explains its purpose and duration. The site does not currently load analytics or marketing cookies.

## Before publishing

- Set `MONKEYTYPE_API_KEY` only in the deployment's server environment if you want the metric. The endpoint returns only rounded WPM and accuracy; it does not return the key or upstream response.
- Confirm `fryksten.dev` is the deployment domain, or update the canonical URLs, sitemap, and robots file.
- Replace both public CV PDFs with current versions. They do not yet mention the Tullverket role shown on the site. Anything in `public/`, including CV contact details, is publicly downloadable.
- Review the visible project and work descriptions for employer confidentiality before publishing.
- Run `npm audit` and `npm run build` as part of deployment checks. Review GitHub secret scanning alerts for historical leaks.
