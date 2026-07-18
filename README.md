# Musa Khan — Portfolio

A cinematic personal portfolio for **Musa Khan**, Flutter Developer & Automation Engineer.

Built with Next.js (App Router), a talking-head video hero, a Three.js bokeh layer, and GSAP scroll choreography.

## Tech stack

- **Next.js** (App Router, Turbopack) + React
- **Three.js** — custom bokeh particle field with additive blending and mouse parallax
- **GSAP** + ScrollTrigger — entrance and scroll-scrubbed animations
- CSS Modules
- Fonts: Manrope + Playfair Display (`next/font`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Notes

- Site content and links live in [`lib/site.js`](lib/site.js).
- The hero serves compressed video variants (`hero-1080.mp4` / `hero-720.mp4`); the Three.js layer is skipped on low-end devices, reduced-motion users, and Data-Saver connections.
