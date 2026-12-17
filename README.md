<div align="center">

# KAIRO

**A bold 3D sneaker store with a live customizer, an exploded tech view, timed drops and a full checkout.**

React · Three.js · Framer Motion · Tailwind CSS

![Kairo preview](public/thumbnail.png)

</div>

---

## Overview

Kairo is a portfolio concept for a sneaker label. The centrepiece is a **procedural 3D sneaker built entirely in code**: shaped midsole with heel stack and toe spring, outsole, insole, a swept knit upper with six colour zones, laces, eyelets, tongue and heel tab. Every colourway and every custom design renders from that one model.

> Frontend only. Catalogue data is in `src/data/shoes.js`. The bag is stored in `localStorage`. Ready to connect to Shopify or a custom backend.

## 3D

| Scene | Where | What it does |
|---|---|---|
| **Hero sneaker** | Home | Spins as you scroll, leans toward the cursor, swaps colourways live |
| **Exploded layers** | Home, `/tech` | Scroll pulls the outsole, midsole, insole, upper, tongue and laces apart |
| **Product viewer** | Product page | Drag to rotate, one-click explode |
| **Customizer** | `/customize` | Six zones, any colour, heel initials, shuffle, undo, all rendered instantly |

Cards, the bag and drops use a matching generated SVG side profile.

## Features

- **Shop:** category tabs (synced to the URL), size, colour and price filters, sort, search, wishlist, mobile filter drawer
- **Product:** 3D viewer, colourway switcher, size grid with sold-out sizes, size guide, size-required validation
- **Customizer:** start from any colourway, six zones, 12-colour palette plus a free colour picker, heel initials (+$15), undo and shuffle
- **Drops:** live countdowns and notify-me signups (saved locally)
- **Bag drawer, then a 4-step checkout:** details, delivery, payment (card formatting, demo only), review, confirmation
- Smooth scroll, velocity marquee, tilt cards, magnetic buttons, fully responsive

## Tech stack

| Layer | Tools |
|---|---|
| Framework | React 19, Vite 8, React Router 7 |
| 3D | Three.js, @react-three/fiber, @react-three/drei (local lightformer studio, no HDR download) |
| Motion | Framer Motion, Lenis |
| Styling | Tailwind CSS v4 (off-white, ink black, blaze orange, volt) |
| Fonts and icons | Anton, Inter, Lucide |

## Pages

`/` · `/shop` · `/shoe/:id` · `/customize` · `/drops` · `/tech` · `/checkout` · `404` · `/showcase` (thumbnail layout)

## Run

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

Deploys to Vercel or Netlify as-is (SPA rewrites included).

## Scope and next steps

**Done:** complete responsive storefront with a 3D product, customizer, drops, bag and checkout UI.
**If a client needs it:** Stripe or Shopify checkout, inventory and order backend, saved designs, real drop raffles.

---

<div align="center">

Designed and developed by **Khizar Amin**, portfolio project. Kairo is a fictional brand. Photo from Unsplash.

</div>
