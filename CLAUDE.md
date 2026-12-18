# arpanPortfolio

Arpan's personal portfolio site. Next.js 15 (App/Pages Router via `src/pages`), React 19, TypeScript, Tailwind v4, GSAP for motion, React Three Fiber + drei + three for 3D/WebGL sections.

## Stack conventions
- `next dev --turbopack` / `next build --turbopack` — keep Turbopack-compatible; avoid webpack-only config hacks.
- Components live in `src/components/{layout,sections,three}`; pages in `src/pages`.
- Styling: Tailwind v4 utility classes first; only drop to `globals.css` for things Tailwind can't express (custom fonts, CSS vars, keyframes).
- Animation: GSAP (with ScrollTrigger) for scroll/DOM motion, R3F/drei for 3D scenes. Don't mix in a second animation library.
- Type-check (`tsc --noEmit` or `npm run build`) before considering any change done — no `any` casts to silence errors; fix the actual type.

## Design direction
- Premium electric-blue / black / white / grey palette (no leftover Clash-of-Clans theme assets or copy).
- Typography: Archivo Black for display headings, Corinthia or similar accent serif/script sparingly, body in a clean sans.
- Reference inspiration: paulfey.me-style illustrated/narrative scroll portfolios — but build Arpan's own distinct visual identity, not a clone.
- Copy (headline/about/project text) needs Arpan's explicit approval before going live — don't invent bio claims or project descriptions.

## Three.js / R3F specifics
- Keep scenes performant: dispose geometries/materials/textures on unmount, avoid re-creating objects every render (`useMemo`/refs), prefer instancing over many meshes.
- Gate expensive 3D on `dynamic(..., { ssr: false })` or a mount-check — avoid SSR/hydration mismatches with canvas-based content.
- Procedural textures/assets belong under `public/models` or `public/images/story`; don't commit huge unoptimized binaries.

## Workflow
- Branch in use: `redesign-arc` off `main`.
- Never commit/push without explicit go-ahead (see global CLAUDE.md).
- Verify UI changes by actually running the dev server and checking in-browser, not just type-check — this is a visual/motion-heavy site.
