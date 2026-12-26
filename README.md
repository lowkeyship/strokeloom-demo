# Strokeloom — AI & Developer Icon Catalog · Live Demo

Interactive live catalog for **Strokeloom**, a 24×24 icon system built for AI, agents and developer products: 160 icons across 8 categories in stroke 1.5, stroke 2.0 and duotone.

- `index.html` — single self-contained file with embedded fonts, the 24 free icons' SVG data and rasterised preview sprites for the other 136 icons. No build step, no external dependencies, works offline.
- `svg-optimizer/` — free Strokeloom **SVG Optimizer** browser tool (`index.html` + `assets/base.css`, `assets/site.js`): https://lowkeyship.github.io/strokeloom-demo/svg-optimizer/ . Built from `business/svg-icon-pack/tools/` by `build_deploy.py`, runs 100% in the browser.
- **Copy & download are enabled for the 24 free icons only.** The other 136 icons are shown as locked preview images (no SVG paths in the page payload) and ship in the Pro and Team packs.
- In this gated build (staged 2026-12-24): paid previews are pre-rendered WebP sprites, so the client payload contains only the 24 free icons' SVG path strings.

## Get Strokeloom

- Starter (24 icons, free): https://strokeloom.gumroad.com/l/strokeloom-icons-starter
- Pro (160 icons × 3 styles, $29): https://strokeloom.gumroad.com/l/strokeloom-icons
- Team (160 + Figma & components, $49): https://strokeloom.gumroad.com/l/strokeloom-icons-team

Preview catalog only — full icon files, design-system sprites and Figma sheets ship with the licensed packs.
