# Christian Fryksten — Portfolio

A developer portfolio built with Next.js. The homepage combines editorial content, selected project work, a procedural WebGL sculpture, and scroll choreography. `/labs` is a text-led project page about Home Assistant, with four focused accounts of custom interfaces, task management, Windows integration and error handling. The browser experiments and Monkeytype metric load only when the visitor opens them.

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
- `src/app/data/labs.js` contains the Swedish and English public project summaries. Keep these focused on accomplishments: no household details, device identifiers, network addresses, floor plan images or private source documents.
- `src/app/components/playground/` contains the Labs page and its optional browser experiments.
- `src/app/lib/motion.js` holds shared motion timing and the reduced motion check.
- `src/app/globals.css` defines the visual system and responsive layouts.

GSAP and ScrollTrigger control the pinned hero and desktop project sequence. Lenis connects its scroll updates to ScrollTrigger on desktop. The React Three Fiber sculpture is excluded from `/labs`, which uses native scrolling. The material study loads separately when the optional experiments are opened. On mobile and for reduced motion preferences, scrolling stays native and major pinned motion is removed.

The Monkeytype metric shows the 15, 30, 60 and 120 second personal bests. It uses `/api/monkeytype` and needs `MONKEYTYPE_API_KEY` in `.env.local` locally or the host's server-side environment variables. If it is unavailable, the experiments keep a link to the public profile without displaying fabricated numbers. No other browser experiment needs credentials. Never prefix the key with `NEXT_PUBLIC_`.

The language switch sets one first-party `site-language` cookie for up to 12 months. `/cookies` explains its purpose and duration. The site does not currently load analytics or marketing cookies.
