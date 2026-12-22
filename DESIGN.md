# DESIGN.md

Portfolio of Til Stegmüller. Developer portfolio for recruiters and hiring teams.
Direction: Linear / Vercel-clean. Borrowed principles (not tokens) from `linear.app` and `vercel` in awesome-design-md.

Dials: `DESIGN_VARIANCE 6` / `MOTION_INTENSITY 5` / `VISUAL_DENSITY 4`.

## Color

One accent, used everywhere. Neutrals are cool, slightly blue-biased to match the accent.

| Token              | Light     | Dark      | Role                              |
| ------------------ | --------- | --------- | --------------------------------- |
| `--background`     | `#f7f8fa` | `#0a0b0d` | Page                              |
| `--card`           | `#ffffff` | `#111317` | Raised surfaces (cards, form)     |
| `--foreground`     | `#0d1117` | `#eceef2` | Primary text, primary button fill |
| `--muted-foreground` | `#59616e` | `#8b93a1` | Secondary text                  |
| `--border`         | `#e3e6eb` | `#22262d` | Hairlines, card borders           |
| `--primary`        | `#2563eb` | `#3b82f6` | Accent: links, focus, highlights  |

No gradients on text, no glows, no pure `#000` / `#fff`.

## Type

- Sans: Geist, self-hosted via `@fontsource-variable/geist` (imported in `src/main.jsx`, `font-display: swap`, no Google request)
- Mono: none for UI text. Labels, dates and tags use Geist (sans). Only real code (404 path) uses the system monospace
- Display: `font-semibold tracking-[-0.035em] leading-[1.02]`
- Section headings: `text-3xl md:text-4xl font-semibold tracking-tight`
- Body: `text-base leading-relaxed text-muted-foreground max-w-[65ch]`

## Shape

- Interactive (buttons, icon buttons, nav pills): full pill
- Cards and portrait: 24px (`rounded-3xl`), media inset inside cards: 16px (`rounded-2xl`)
- Inputs: 12px (`rounded-xl`)

## Motion

- Entry: fade + 16px rise, `ease [0.16, 1, 0.3, 1]`, 0.6s, once per element
- Hover: 150-200ms color / transform only
- Press: `scale(0.97)`
- One marquee on the page (skills). Everything honours `prefers-reduced-motion`.
- Hero layout: below `lg` (phone + tablet) a centred round headshot (`til-portrait-avatar.webp`: graded photo on a baked dark studio backdrop, 3px neutral ring (`foreground`/15) with 4px offset, backdrop fades into `--background`) above centred copy; from `lg` the copy sits left and the cut-out right, 76 % of the hero height, vertically centred.
- Hero portrait: fake-3D depth parallax (`DepthPortrait.jsx`, WebGL). Depth map `public/til-portrait-depth.png` is precomputed offline (Depth Anything V2), never in the browser. Desktop + fine pointer only; mobile, reduced motion and no-WebGL get the static image. Max shift 2.8 % of image size, pointer eased at 0.08 per frame, rAF stops when settled.

## Layout

- Container `max-w-6xl`, gutter `px-5 md:px-8`
- Sections `py-24 md:py-36`, separated by space only (no divider lines)
- Layout families: split hero, marquee, vertical timeline (experience + education), project index with preview, split contact

## Projects

- Index list left (name + one type label: Mobile app, Client website or School project), preview right. Active name `foreground`, others `muted-foreground`. Hover (110ms intent delay), click or keyboard switches; below `lg` it is an accordion under the name
- Every preview uses the same stage: 4:3, `bg-muted`, 24px radius, neutral border
  - Websites: plain window (88 % width, three neutral dots) with one 16:10 screenshot taken at 1440x900
  - Apps: one or two (overlapping) phone mockups left, app logo right with the app's own lettering, never the site heading style; no lettering when the logo already contains the name
- Colour comes only from the screenshots and app logos. Below the stage always: one or two sentences, up to four tags, links
- Switching: 300ms cross-fade, instant under reduced motion

## Texture

- Fixed film grain overlay (`body::after`), 3.5% light / 6% dark
- Hero portrait: cut-out (MODNet, offline) with only a light grade baked in (saturation 0.88, highlights −8 %, overall 0.97): natural colour, just a touch calmer than the source
- Outline-button borders stay neutral on hover (`foreground/30`), never blue
