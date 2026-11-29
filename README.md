# FlavorDash

A bilingual (English/Arabic) after-hours bistro ordering demo. Everything runs client-side — there is no backend, payment processor, or real delivery. Built as a portfolio-ready front-end showcase.

## Features

- **Bilingual by design:** one EN/AR dictionary, full RTL mirroring via logical CSS properties, and locale-aware page title/description.
- **Original food art:** 18 dishes, each with a hand-built inline SVG illustration and reusable palette/garnish system — no stock imagery.
- **Dish quick view:** open any dish image or title to see ingredients, nutrition, prep time, dietary badges, quick customization chips, and add-to-cart with notes.
- **Discovery:** diacritic/tatweel-tolerant bilingual search, category and dietary filters, saved dishes, and sorting (Featured, Price ↑/↓, Fastest Prep).
- **Smart helpers:** "Suggest a Meal" with four moods and deterministic rotation, plus cart-side drink/dessert pairing suggestions.
- **Cart & checkout:** per-line notes, quantities, delivery/pickup switching, promo codes, free-delivery progress, tax/totals, validated checkout, order reference, status timeline, and order history with reorder.
- **Accessibility:** native `<dialog>` drawers with focus handling, backdrop/Escape close, live regions for errors and confirmations, keyboard shortcuts (`/` search, `C` cart, `Esc` close), skip link, and reduced-motion support.
- **Build notes:** a discreet footer modal summarizing the engineering highlights for portfolio reviewers.
- **Persistence:** versioned `localStorage` keys for locale, cart, favorites, promo, mode, and orders. Customer contact details are never stored.

Demo promo codes: `DASH10` (10% off) and `FREESHIP` (free delivery).

## Tech stack

- React 19 + Vite 8 (JavaScript/JSX)
- Tailwind CSS 4 via `@tailwindcss/vite`
- `lucide-react` icons and `@fontsource` variable fonts
- Vitest for unit tests, oxlint for linting
- No backend or external services

## Run locally

Requires Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). Use the language toggle in the header to switch EN/AR and RTL.

## Verify

```bash
npm run lint   # oxlint
npm test       # Vitest unit tests
npm run build  # production bundle in dist/
npm run preview
```

Unit tests cover pricing and promos, bilingual search normalization, sorting, meal suggestions, smart pairing, cart/order reducer behavior, translation key + placeholder parity, and phone validation.

## Project layout

- `src/components/` — UI, drawers, modals, and SVG food art
- `src/data/` — menu content, categories, and promo codes
- `src/i18n/` — EN/AR dictionaries, locale provider, and parity tests
- `src/state/` — cart/order reducer and persistence provider
- `src/utils/` — pure helpers for pricing, search, sorting, suggestions, pairing, formatting, and validation
