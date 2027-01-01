# Mukesh Tools — Studio Website Preview

Modular static architecture ready for zero-config deployment on Vercel (`Framework Preset: Other`).

## Folder Structure
- `index.html` — Semantic markup entry point
- `css/tokens.css` — Light (Porcelain) & Dark (Obsidian) design tokens
- `css/styles.css` — Layout, typography, studio passage, finder & drawers
- `js/data.js` — Verified 8 divisions, 15 SKUs, 6 tool passage specs & hero chapters
- `js/state.js` — Shared state & `localStorage` persistence
- `js/theme.js` — Animated circular Light/Dark View Transition toggle
- `js/hero.js` — Scroll-scrubbed studio canvas & client-side MP4 frame extractor
- `js/passage.js` — 6-tool studio passage with pointer-reactive 3D tilt & drag
- `js/catalog.js` — 8-division index, Part + Application Finder, Quote Basket & CMS Studio
- `js/ui.js` — Drawer & toast helpers
- `js/main.js` — Application entry point & 60fps scroll loop
- `assets/brand/mukesh-emblem.svg` — Vector emblem
- `assets/images/hero/` — Studio hero plates
- `assets/images/tools/` — 6 transparent studio tool renders
- `assets/images/divisions/` — 8 division studio photographs
- `vercel.json` — Immutable CDN cache headers for `/assets/*`

## Push to GitHub & Auto-Deploy on Vercel
```bash
git clone https://github.com/Chaitanyakhande/mukesh-tools-preview.git
# Replace files in mukesh-tools-preview/ with the unzipped contents of this folder
cd mukesh-tools-preview
git add .
git commit -m "Organize into modular css, js, and assets folders"
git push
```
