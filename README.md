# PACE — Running Club Website

## Stack
- **Next.js 15** (App Router) + **TypeScript** strict
- **Tailwind CSS v4** with custom design tokens
- **Shadcn/ui** for components
- **Three.js** via @react-three/fiber (ready for 3D sections)
- **Framer Motion** for animations
- **GSAP** for scroll-driven sequences
- **Lenis** for buttery smooth scrolling

## Design Tokens
From the palette image — all defined in `styles/globals.css`:

| Token | Hex | Usage |
|---|---|---|
| `--color-void` | `#0A0A0A` | Page background |
| `--color-onyx` | `#141210` | Card bg |
| `--color-asphalt` | `#1E1C19` | Elevated surfaces |
| `--color-chalk` | `#F5F0E8` | Primary text / headings |
| `--color-signal` | `#FF4757` | Buttons, CTAs, accent |
| `--color-volt` | `#C8FF3E` | Stats, badges, secondary |
| `--color-dust` | `#7A7269` | Body text |

## Fonts
- **Bebas Neue** → `--font-editorial` — display/headlines
- **DM Sans** → `--font-grotesk` — body/UI
- **DM Mono** → `--font-mono-custom` — labels/meta

## Setup

```bash
npm install
npm run dev
```

## Add your hero video

Drop your file at:
```
/public/hero.mp4
```

The video is wired to fill the entire viewport, autoplay muted, loop.
Optionally add a WebM version for browser compatibility:
```
/public/hero.webm
```

## Project Structure

```
app/
  layout.tsx          # fonts, metadata, lenis wrapper
  page.tsx            # home page
  components/
    Nav.tsx           # transparent → frosted glass nav
    Hero.tsx          # fullscreen video hero
    Teaser.tsx        # first content section below fold
    SmoothScroll.tsx  # Lenis provider

styles/
  globals.css         # design tokens, base styles, utilities

lib/
  utils.ts            # cn() helper for shadcn

public/
  hero.mp4            # ← drop your video here
```

## Next Sessions
- [ ] About / Manifesto section with parallax
- [ ] Runs / Schedule page
- [ ] Members gallery
- [ ] Three.js atmospheric particle scene
- [ ] Join / Contact form
- [ ] Strava integration
