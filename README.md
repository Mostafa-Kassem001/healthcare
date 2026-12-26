# Clinicy website — React build

Marketing site for Clinicy, built from the Figma page **"Website Redesign 2026"**.

- **Stack:** Next.js 15 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · GSAP 3 + ScrollTrigger
- **Fonts:** Rethink Sans (display) + Alexandria (body), self-hosted via Fontsource — no request to Google at runtime
- **Icons:** in-repo SVG set (`src/components/ui/Icon.tsx`), no icon dependency

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run typecheck
```

Node 20 or newer.

## Structure

```
src/
  app/                    routes: Home, About, Products, Products/[slug] ×16, Success Stories,
                          News, News/[slug], Start for Free (lead form), 404
  content/                ALL copy and data — check it against the source line by line
    products.ts           16 product pages
    site.ts               navigation, footer, Home, Products index
    pages.ts              About, Success Stories, News articles, Start for Free
  components/
    motion/               the animation system (see below)
    layout/               Header (menu inside the pill + mobile menu), Footer, Dock
    sections/             page sections
    ui/                   Button, Icon, Logo, primitives
  app/globals.css         design tokens (@theme): colour, type, radius, shadow, motion
public/img, public/brand  exported from Figma; public/img/glass is rendered (see below)
```

## Design direction

Final version (26 Dec 2026): the framed panels of the Figma redesign and the glass-and-line language of the healthus.ai
study, merged into one system.

| From the Figma version | From the glass version |
| --- | --- |
| Clinic photo in the first screen, ZATCA / NPHIES card | Glass emblem, now refracting that same photo |
| Page-wide rounded panels, brand gradient, 3D arcs | Two-weight headlines with a mint glow |
| Logo-first header, menu cards with gradient chips | Header hides on scroll down; menu opens inside the pill |
| Engagement bento, photo testimonials, arrow buttons | Scroll line, client honeycomb, platform diagram |
| Ink footer with the cut-off wordmark | Letters rising one by one, dot field in the call to action |

Rules: white icons on the gradient; ink text on mint; gradient panels only for heroes, one feature card and the call to
action; ink only for the footer and photo cards.

## Motion system

One curve everywhere: `cubic-bezier(.16, 1, .3, 1)` (GSAP `expo.out`). Values marked * were read from the reference's CSS.

| Move | Where | Spec |
|---|---|---|
| Intro curtain | first load per session | logo fades up .8s, holds, curtain lifts .9s |
| Glass emblem | home hero | 12s pre-rendered loop, turns 100° and back; pauses off screen; still poster under reduced motion / data saver |
| First screen | every hero | `[data-reveal]` rise 24px + fade, 1.1s, stagger .09s; photo settles from 1.14 (`[data-hero-media]`); emblem drifts on scroll (`[data-drift]`) |
| Photo zoom | `[data-zoom]` | 1.16 → 1 while the frame scrolls in |
| Headline | `Headline` | rise .45em + fade 1.05s*, glow sweeps in 1.25s* |
| Scroll line | `data-line` on any section | follows the live layout; drawn up to 60% of the screen with a glowing dot; bends through `[data-line-bend]`, ends at `[data-line-stop]` |
| Reveal on scroll | `[data-scroll-reveal]` | rise 28px + fade, 1s, batched |
| Staged groups | `[data-inview]` + `[data-step]` | pop / rise / draw / letter, delay = `--i` × `--gap` |
| Focus rows | Products | the row at the reading position (or hovered / focused) turns to colour, .5–.7s |
| Header | every page | slides away −120%* on scroll down, returns on scroll up; Products opens inside the pill, page blurs 24px* |
| Buttons | all | arrow turns 45°, lift 2px* .5s, light sheen crosses once .9s*, outline fills from below .55s* |
| Suite tabs | Home | pill travels, device turns in 3D |
| Navigation | header | label rolls up, .55s |
| Platform diagram | Home | light travels along the wires, 5s loop |
| Dot field | call to action | canvas, ~30fps, swells near the pointer, paused off screen |
| Count-up | Value Metrics | 0 → value, 2s, once |

Everything animates transform / opacity only, and is off (page complete) under `prefers-reduced-motion`.

## Regenerating the glass emblem

`tools/glass-logo/film.sh` (needs Python with OpenCV + Pillow, gcc with OpenMP, ffmpeg). It reads the emblem path from
`src/components/ui/Logo.tsx`, extrudes it and path-traces the glass with the hero photo standing behind it. `pack.py film` then
writes `public/img/glass/`: `logo.mp4` holds colour (top half) and transparency (bottom half) for `GlassLogo.tsx`. About 30 minutes on two cores.

## Not done yet / needs input

- **Lead form (Start for Free):** step 2 fields (full name, mobile, clinic name) are an assumption — the design and live site don't define them. There is **no submission endpoint**: set `LEAD_ENDPOINT` in `src/components/sections/LeadForm.tsx` (JSON POST). Until then the form validates and shows the thank-you state but sends nothing.
- **Arabic / RTL:** layout already uses logical properties (`ps/pe/start/end`) and RTL-aware icon rotation; the Arabic dictionary and `/ar` routes are not built.
- **Missing from the design, marked `TODO` in code:** ZATCA logo (vector), login URL, social and executive LinkedIn URLs, WhatsApp number, legal pages, Pricing / Academy / Partner / Patient App / Loyalty destinations (shown as non-links).
- **Content to confirm:** carried-over issues listed at the top of `src/content/products.ts` and `NOTE`s in `src/content/pages.ts` (About typo correction, Rance "Scheduling and became…" wording).

## GitHub Pages

- Quick preview: upload only `ready-site/index.html`, then Settings > Pages > Deploy from a branch > main, / (root).
- From this source: push the contents of this folder to the root of the repository, set Settings > Pages > Source to
  "GitHub Actions", and `.github/workflows/deploy.yml` builds and publishes it. The sub-path (`/repo-name`) is handled by
  `NEXT_PUBLIC_BASE_PATH`; leave it unset on a normal domain.
