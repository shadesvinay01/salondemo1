# MAISON ÉLAN — Luxury Hair, Beauty & Styling House

Editorial luxury salon website demonstration (*Optivra Flagship Website Concept 01*).

> **Beauty, composed differently.**
> An expression of individuality. A celebration of craftsmanship. A more considered approach to beauty.

## Highlights

- **Art-Directed Editorial System:** Warm Ivory (`#F0E9DC`), Espresso Ink (`#241A1D`), Deep Bordeaux (`#743347`), Terracotta (`#C66B50`), and Muted Taupe (`#A99B8C`), paired with *Cormorant Garamond* and *Manrope*.
- **Full-Screen Campaign Hero** with scroll-transitioning sticky navigation and accessible mobile drawer.
- **Six Signature Services** presented as alternating editorial spreads with detailed ritual drawers and booking pre-selection.
- **The Transformation Edit:** Interactive before-and-after comparison slider (labelled as an illustrative demo preview).
- **The Artists Behind the Art:** Four fictional specialists with portfolio drawers and direct artist-to-booking handoff.
- **6-Step Interactive Appointment Flow:** Service → Artist → Date (Mondays closed) → Time → Guest Details (validated) → Review & Demo Request confirmation.
- **The Journal:** Five magazine-style essays with full reading drawers.
- **Memberships, Gift Folios, Contact & Footer:** Validated enquiry, contact, and newsletter flows with Privacy & Terms modals.

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Static Export

```bash
npm run build
```

For GitHub Pages deployment under `/salondemo1`, set `NEXT_PUBLIC_BASE_PATH=/salondemo1` before running `npm run build` (automated via `.github/workflows/deploy.yml`).

## Demo Notes

All prices, artist profiles, guest reflections, salon addresses, contact details, and booking submissions are fictional front-end demonstration data. Live booking storage, notifications, and payment processing require backend integration.
