# Arpan Charola — Portfolio

A single-page scroll story: a 3D laptop (built in code, no model files) opens as you scroll, plays wallpapers on its screen, then shows each project's screenshot with the details beside it.

**Sections:** Hero · About · Stack (one skill group at a time) · Work (6 projects) · Contact · Footer

## Stack
Next.js 15 (Pages Router, Turbopack) · React 19 · TypeScript · Tailwind v4 · GSAP + ScrollTrigger · React Three Fiber + drei + three

## How it works
- One fixed R3F canvas behind the page; GSAP scrubs a shared `story` object that the render loop reads (`src/components/story/`).
- The laptop screen is a canvas texture painted from wallpapers (`public/images/wallpapers`) and project images.
- Responsive: laptop sits above the text on phones; respects `prefers-reduced-motion`.
- Contact form posts to FormSubmit.co (no backend).

## Run
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Wallpapers are from Unsplash (free to use).
