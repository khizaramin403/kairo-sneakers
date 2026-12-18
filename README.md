<div align="center">

# KAIRO

**A bold 3D sneaker store with a live customizer, an exploded tech view, timed drops and a full checkout.**

React · Three.js · Framer Motion · Tailwind CSS

![Kairo preview](public/thumbnail.png)

</div>

---

## Overview

Kairo is a portfolio concept for a sneaker label. The centrepiece is **one real sneaker photo taken apart in 3D**: its collar, upper, foam midsole and outsole are traced along the real seams, then pulled apart on scroll with a glowing carbon plate between them. The same photo powers the customiser, where each zone is recoloured on the real leather so the texture stays.

> Frontend only. Catalogue data is in `src/data/shoes.js`. The bag is stored in `localStorage`. Ready to connect to Shopify or a custom backend.

## 3D

| Scene | Where | What it does |
|---|---|---|
| **Torn-apart shoe** | Home, `/tech`, 404 | A real photo split into four traced layers that separate in 3D as you scroll, with tilt toward the cursor |
| **Layers view** | Product page | One click explodes the real shoe into its layers |
| **Real-photo customiser** | Home, `/customize` | Upper, collar and sole recoloured on the real leather, with 3D tilt and hotspots |

Product cards, galleries, drops and the bag use **real photos**. The home hero is a real photo on a WebGL plane that bulges and splits colour under the cursor, and the lookbook is a draggable curved 3D gallery of photos. The bag shows a generated side profile for custom pairs.

## Features

- **Shop:** category tabs (synced to the URL), size, colour and price filters, sort, search, wishlist, mobile filter drawer
- **Product:** photo gallery with hover zoom plus a Layers tab, colourway switcher, size grid with sold-out sizes, size guide, size-required validation
- **Customizer:** start from any colourway, three zones on the real photo, 12-colour palette plus a free colour picker, heel initials (+$15), undo and shuffle
- **Drops:** live countdowns and notify-me signups (saved locally)
- **Bag drawer, then a 4-step checkout:** details, delivery, payment (card formatting, demo only), review, confirmation
- Smooth scroll, velocity marquee, tilt cards, magnetic buttons, fully responsive

## Quality pass

- Real product photography (Unsplash, checked for visible third-party logos) with responsive `srcset`, lazy loading and a skeleton fade-in
- Every 3D canvas sits in an error boundary: if WebGL or a texture fails, the page falls back to photos instead of going blank
- `prefers-reduced-motion` turns off smooth scroll and renders 3D on demand instead of every frame
- Vendor code split into cached `react`, `motion` and `three` chunks (entry bundle ~25 kB)
- Open Graph and Twitter card tags, mobile layouts checked at 375px for horizontal overflow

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

Designed and developed by **Khizar Amin**, portfolio project. Kairo is a fictional brand. Photos from Unsplash.

</div>
