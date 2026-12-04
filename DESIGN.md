# BESTON design system

The platform demo (`/`, `/search`, `/property`, `/checkout`, `/admin`) and the proposal (`/proposal`) share one system in `assets/css/beston.css`.

## Color
- Brown `#3D1B11` (brand, buttons, prices), deep brown `#2A120B` (footer, demo bar), brown 3 `#5A2A1B`.
- Gold `#C9973F`, light `#E8C47C`, dark `#9C6F24` (text-safe gold); gold gradient only on the emblem and primary "gold" buttons, never on text.
- Ivory `#FBF8F3` page, sand `#F3ECE2` alternate sections, line `#E7DED3`, ink `#1F1510`, muted `#6F625A`, success `#1F7A52`.

## Type
- Cormorant Garamond (self-hosted, 500/600 + italic) for display headings and the wordmark; Manrope (variable) for UI and body.
- Display headings sentence case; no eyebrow/kicker labels above headings; emphasis by serif italic in brown/gold solid color, never gradient text.
- Prices: Manrope 700, tabular numerals.

## Components
- Pills (radius 999px) for buttons, tabs and chips; cards radius 16px with soft offset shadow; panels radius 18–20px.
- Booking-style search box with a 2px gold frame; AI search row with dashed gold border and spark icon.
- Score badge (brown, asymmetric radius) for ratings, as on booking sites.
- Floating AI assistant (bottom right), compare bar (bottom center), modals for compare/gallery.

## Motion
- Ease `cubic-bezier(.2,.7,.2,1)`; one authored moment per page (hero Ken Burns + search box rise). Hover lift on cards only.
- Respect `prefers-reduced-motion`.

## Icons
Inline SVG, 1.8 stroke, round caps (see `ICON` in assets/js/app.js). No emojis.
