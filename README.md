# Musa Khan — Portfolio

An editorial portfolio for Musa Khan, Flutter Developer & AI Automation Engineer.
Built with Next.js 16, React 19, Manrope, CSS Modules, and restrained GSAP reveals.

## Run

```sh
npm install
npm run dev
```

## Validate

```sh
npm run build
node scripts/check-portfolio.mjs
```

The browser check uses the installed `playwright-core` and a local Chrome installation.
Start the site first. Set `PORTFOLIO_URL` to test another local port and `CHROME_PATH`
to override the default macOS Chrome path. It covers video controls, reduced motion,
mobile menu keyboard behavior, layout overflow, project links, CV, and SEO endpoints.
There is no lint script configured.

## Content and media

- Personal links: `lib/site.js`
- Projects, services, skills, and education: `components/Sections.jsx`
- Video hero and controls: `components/VideoIntro.jsx`
- Original video assets remain in `public/video/`; mobile uses the 720p variant.
- Reduced motion and Data Saver prevent automatic playback. Explicit playback remains available.
- Project visuals are labelled workflow illustrations, not product screenshots.
- The previous Three.js layer is no longer imported or rendered.

## Design tools

The frontend-design skill is installed in `.agents/skills/frontend-design`.
`.mcp.json` contains the requested Claude 21st.dev MCP configuration. Set
`API_KEY_21ST` in the environment and restart Claude to activate it. No key is stored
in this repository. The redesign was implemented without retrieving 21st.dev components.

## Interactive automation workshop

The Services section is followed by a lazily loaded Agentic Factory scene.
The supplied component lives in `components/ui/agentic-factory-3d.tsx`;
`components/AutomationFactory.jsx` provides the portfolio heading and keyboard-accessible
station controls. `components/ui` keeps the imported reusable component separate from
page-specific sections. The scene uses the existing Three.js dependency, scoped CSS,
and the TypeScript configuration in `tsconfig.json` (which replaces `jsconfig.json`).

Source: [Agentic Factory by Evgeny Shilov](https://21st.dev/@eugeneshilow/components/agentic-factory-3d),
listed under the MIT license. Original attribution is preserved in the component.
This is an illustrative third-party demonstration, not a claimed client project.

```sh
node scripts/check-factory.mjs
npx tsc --noEmit
```

The scene does not use Tailwind utilities or shadcn primitives, so neither is required
for this integration. If adding shadcn components later, run `npx shadcn@latest init`
and use `components/ui` as the component destination. For manual Tailwind v4 setup,
install `tailwindcss`, `@tailwindcss/postcss`, and `postcss`; register
`@tailwindcss/postcss` in `postcss.config.mjs`, then add `@import "tailwindcss";` to
`app/globals.css`. Review its base styles against the existing CSS before enabling it.

### Horizon scroll journey

`components/ui/horizon-hero-section.tsx` adapts the camera travel and layered landscape from [Scott Clayton's Horizon](https://21st.dev/@lovesickfromthe6ix/components/horizon-hero-section). It sits after the video introduction and uses the existing GSAP/Three.js dependencies, TypeScript, and a colocated CSS module. It deliberately keeps the portfolio's neutral palette instead of the source's neon sky. Three.js loads near the section; rendering is driven by scroll, with no continuous idle loop. Reduced motion and unavailable WebGL display static text panels. No new assets, Tailwind utilities, or shadcn initialization are required for this adaptation.

Run `node scripts/check-horizon.mjs` with Chrome installed to check scroll transitions, reverse scrolling, mobile overflow, reduced motion and hydration.

### Flow buttons

`components/ui/flow-button.tsx` uses `lucide-react` arrows and a colocated CSS module. The shared component preserves native email/download links for Get In Touch, Download CV and the navigation Résumé. Hover and keyboard focus use the same fill/arrow effect; reduced motion removes transitions. TypeScript and the `@/components/ui` path already exist. Tailwind/shadcn setup is unnecessary for this CSS-module adaptation. For future Tailwind-based components, initialize via `npx shadcn@latest init` and follow its Next.js setup before copying utility classes.

### Navigation letter swap

`components/ui/random-letter-swap.tsx` supplies the missing base component from the navigation snippet using the installed Motion library. Existing navigation destinations and the Résumé FlowButton remain in `components/Navbar.jsx`; styling stays in CSS Modules. Letters roll into a second copy in randomized order on mouse hover or keyboard focus, without changing the accessible label or link width. Randomization happens only on interaction; reduced motion keeps static text. Verify with `node scripts/check-nav-swap.mjs`.

### Theme selection

The navigation offers Light, Dark and System (default). `portfolio-theme` in localStorage saves the choice; System follows live OS changes. A small pre-paint script sets only the root theme attribute to avoid a light flash. The root hydration escape hatch covers that intentional attribute change only. `ThemeSelect` synchronizes tabs and tolerates unavailable storage. CSS variables theme the page; cinematic scenes and light workflow illustrations retain their deliberate palettes. Run `node scripts/check-theme.mjs` for preference, mobile and hydration checks.

### Spotlight cards

`components/ui/spotlight-card.tsx` adapts the supplied GlowCard to the site's existing TypeScript/CSS Modules structure. It is used by the four stats, three services, five project previews and six skill cards. Cards keep content-driven sizes and theme variables; pointer coordinates are local to the hovered card, with no global pointer listeners or touch-scroll blocking. Reduced motion disables the moving spotlight. No new dependencies or image assets are needed. Verify with `node scripts/check-spotlight.mjs`.

### Scroll word reveal

`components/ui/motion-scroll-word-reveal.tsx` adapts the supplied Motion example to the six portfolio section headings. It uses the page's scroll (no nested scroll frame) and reveals words between 90% and 50% of the viewport. The existing Motion dependency and CSS Modules are reused; the missing demo stylesheet and Tailwind setup are not required. Headings retain accessible names, static SSR text and fully opaque reduced-motion rendering. Run `node scripts/check-word-reveal.mjs` to verify forward/reverse scroll, sequencing, mobile and hydration.

### Beam wordmark footer

`components/ui/beam-wordmark-footer.tsx` integrates the supplied Beam Wordmark Footer (Kedhar) with the portfolio's real links, a fitted Musa Khan wordmark, and a charcoal/bronze palette. The footer remains a dark closing section in both themes. It includes pointer light, letter hover/click effects, entry reveals, reduced-motion support and offscreen/hidden-tab animation pausing. React is its only dependency; the supplied styles are scoped to `.bwf`, so no Tailwind installation or stock assets are required. Run `node scripts/check-footer.mjs` for links, animation, responsive sizing and hydration checks.
