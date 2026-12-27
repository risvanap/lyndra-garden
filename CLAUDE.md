# Lyndra Garden — Figma MCP Design System Rules

This document captures the design system, architecture, and implementation conventions of **Lyndra Garden** (an indoor plant e-commerce storefront) to keep Figma-to-code and code-to-Figma workflows consistent via the Model Context Protocol (MCP).

---

## 1. Token Definitions

All design tokens are defined as **CSS Custom Properties** directly inside `src/styles/main.css`. There is no separate JSON token file or transformation pipeline (no Style Dictionary / PostCSS token compiler).

### Format & Structure
- Light theme tokens ("Light Sanctuary Mode"): `:root` (`src/styles/main.css`, lines 5–59)
- Dark theme tokens ("Velvet Night Mode"): `[data-theme="dark"]` (`src/styles/main.css`, lines 61–84)
- Theme switching is controlled by `document.documentElement.setAttribute('data-theme', this.theme)` inside `src/state/store.js`.

```css
/* src/styles/main.css */
:root {
  /* Surfaces & Borders */
  --bg-primary: #FAF8F5;
  --bg-secondary: #F3EFE9;
  --bg-card: #FFFFFF;
  --bg-surface-glass: rgba(255, 255, 255, 0.85);
  --border-subtle: #E6DFD5;
  --border-strong: #D5CBBE;

  /* Text */
  --text-primary: #18261F;
  --text-secondary: #57675C;
  --text-muted: #84968B;
  --text-inverse: #FAF8F5;

  /* Brand Greens */
  --forest-900: #0C1E16;
  --forest-800: #122B20;
  --forest-700: #1B3C2D;
  --forest-600: #295741;
  --sage-500: #5E7E6A;
  --sage-400: #8BA894;
  --sage-300: #B7CDC0;
  --sage-100: #E9EFEA;

  /* Accents & Semantic */
  --gold-500: #C5A059;
  --gold-400: #D8B775;
  --gold-300: #EBD49E;
  --gold-glow: rgba(216, 183, 117, 0.25);
  --terracotta: #C86D51;
  --terracotta-light: #F7EDE9;
  --danger: #B33939;
  --success: #2E7D32;

  /* Typography */
  --font-serif: 'Playfair Display', Georgia, serif;
  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;

  /* Elevations */
  --shadow-sm: 0 2px 8px rgba(18, 43, 32, 0.04);
  --shadow-md: 0 8px 24px rgba(18, 43, 32, 0.08);
  --shadow-lg: 0 16px 40px rgba(18, 43, 32, 0.12);
  --shadow-xl: 0 24px 60px rgba(18, 43, 32, 0.16);

  /* Radii */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-full: 9999px;

  /* Motion */
  --transition-fast: 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  --transition-normal: 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  --transition-slow: 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
```

### Typography Loading
Google Fonts are loaded in `index.html`:
- Display / headings: `Playfair Display` (weights 400–800, normal & italic)
- Body / UI: `Plus Jakarta Sans` (weights 300–800)

> **Figma Rule:** Map every Figma color variable to the exact CSS custom property above (never hardcode hex values when translating Figma screens into code). Create matching Light and Dark modes for `[data-theme="light"]` and `[data-theme="dark"]`.

---

## 2. Component Library

UI components live in `src/components/` as **vanilla ES module render functions** (no React/Vue/Web Components). Each module queries a dedicated mount container in `index.html`, injects template-literal HTML, and binds DOM event listeners directly.

There is currently **no Storybook** or separate component documentation site.

| File | Mount Container (`index.html`) | Responsibility |
| :--- | :--- | :--- |
| `src/components/Header.js` | `#site-header` | Announcement bar, logo, search, currency picker, theme toggle, wishlist/cart badges, category sub-nav |
| `src/components/Hero.js` | `#hero-section` | Full-bleed botanical hero banner and key perks |
| `src/components/PlantQuiz.js` | `#quiz-section` | Botanical matcher quiz banner and interactive quiz modal |
| `src/components/ProductCatalog.js` | `#catalog-section` | Category chips, pet-safe/difficulty filters, sorting, and product grid |
| `src/components/ProductModal.js` | `#product-modal-container` | Product detail view, pot selector, care specs, reviews |
| `src/components/CartDrawer.js` | `#cart-drawer-container` | Slide-over shopping bag with quantity, promo code, free shipping progress |
| `src/components/WishlistDrawer.js` | `#wishlist-drawer-container` | Saved plants slide-over drawer |
| `src/components/CheckoutModal.js` | `#checkout-modal-container` | Multi-field checkout flow |
| `src/components/PlantDoctor.js` | `#plant-doctor-container` | Floating botanical FAQ / care assistant chat widget |
| `src/components/CareGuides.js` | `#guides-section` | Editorial botanical care guides grid |
| `src/components/ReviewsSection.js` | `#reviews-section` | Customer reviews section |
| `src/components/Footer.js` | `#site-footer` | Multi-column site footer |

### Component Pattern
```js
// src/components/Header.js
import { store } from '../state/store.js';
import { CATEGORIES } from '../data/plants.js';

export function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  header.innerHTML = `
    <div class="announcement-bar">...</div>
    <div class="main-header">...</div>
  `;

  header.querySelector('#global-search-input')?.addEventListener('input', (e) => {
    store.setSearchQuery(e.target.value);
  });
}
```

---

## 3. Frameworks & Libraries

From `package.json`:
- **UI Framework:** Vanilla JavaScript (ES Modules, `"type": "module"`) — zero runtime UI dependencies.
- **Styling:** Plain CSS3 with Custom Properties (`src/styles/main.css`, ~2,098 lines).
- **Build System / Bundler:** Vite `^6.2.0` (`vite.config.js`, dev server on port `5173`, `host: true`).
- **State Management:** Custom pub/sub `Store` class in `src/state/store.js` with `localStorage` persistence (`lyndra_cart`, `lyndra_wishlist`, `lyndra_currency`, `lyndra_theme`).

---

## 4. Asset Management

- **Storage:** Static photography lives in `public/images/` and is copied to `dist/images/` on build.
- **Referencing:** Absolute root paths (e.g., `/images/monstera-albo.jpg`) in `src/data/plants.js`.
- **Current Image Inventory (`public/images/`):**
  - `hero-sanctuary.jpg`
  - `monstera-albo.jpg`
  - `pink-princess.jpg`
  - `anthurium-clarinervium.jpg`
  - `bird-of-paradise.jpg`
  - `calathea-orbifolia.jpg`
  - `fiddle-leaf-fig.jpg`
  - `juniper-bonsai.jpg`
  - `sansevieria-moonshine.jpg`
  - `white-orchid.jpg`
  - `ceramic-planters.jpg`
  - `plant-care-set.jpg`
- **Optimization & CDN:** No CDN or automated image optimization plugin is configured yet. Base styling sets `max-width: 100%; height: auto; display: block;` on `img`. Images are large JPGs (~550 KB – 1.1 MB each); WebP/AVIF conversion and responsive `srcset` are recommended for production.

---

## 5. Icon System

- **Storage & Usage:** Inline `<svg>` elements authored directly inside component template literals (Feather/Lucide-style outline icons with `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"` to `"2.5"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
- **Favicon:** Inline SVG data URI in `index.html`.
- **No external icon library** (no `lucide`, `heroicons`, or icon sprite sheet) and **no strict file naming convention** for icons.

```html
<!-- src/components/Header.js -->
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="11" cy="11" r="8"></circle>
  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
</svg>
```

> **Figma Rule:** Export or generate UI icons as clean 24×24 outline SVGs using `stroke="currentColor"` so they adapt automatically to Light and Velvet Night themes.

---

## 6. Styling Approach

- **Methodology:** Global semantic class names organized into commented sections inside a single stylesheet (`src/styles/main.css`). No CSS Modules, Tailwind, or CSS-in-JS.
- **Global Reset & Container:**
  - Universal `box-sizing: border-box; margin: 0; padding: 0;`
  - `.container` uses `max-width: 1280px; margin: 0 auto; padding: 0 24px;`
  - Glassmorphic sticky header using `backdrop-filter: blur(14px)`
- **Responsive Breakpoints (`src/styles/main.css`, lines 2077–2098):**
  - Desktop default: `> 1024px`
  - Tablet: `@media (max-width: 1024px)` (2-column grids for perks, guides, reviews, footer; single-column product modal)
  - Mobile: `@media (max-width: 768px)` (single-column product/guides/reviews/footer/checkout grids; scrollable `.sub-nav`; search bar hidden in header)
- **Animations:** Keyframes `@keyframes pulse` and `@keyframes slideInLeft`, plus cubic-bezier transitions via `--transition-fast`, `--transition-normal`, and `--transition-slow`.

---

## 7. Project Structure

```text
Lyndra Garden/
├── index.html              # App shell, Google Fonts, mount containers
├── package.json            # Vite dev/build/preview scripts
├── vite.config.js          # Vite server configuration (port 5173)
├── CLAUDE.md               # Figma MCP design system rules (this file)
├── public/
│   └── images/             # Static product & hero photography
├── dist/                   # Production build output
└── src/
    ├── main.js             # Entry point; mounts all components & overlays
    ├── styles/
    │   └── main.css        # Design tokens, dark mode, component & responsive styles
    ├── data/
    │   └── plants.js       # Exports: PRODUCTS, CATEGORIES, QUIZ_QUESTIONS, CARE_GUIDES, PLANT_DOCTOR_FAQ
    ├── state/
    │   └── store.js        # Singleton Store with pub/sub, currency, filters, cart, wishlist
    └── components/         # Feature-oriented ES module render functions
        ├── Header.js
        ├── Hero.js
        ├── PlantQuiz.js
        ├── ProductCatalog.js
        ├── ProductModal.js
        ├── CartDrawer.js
        ├── WishlistDrawer.js
        ├── CheckoutModal.js
        ├── PlantDoctor.js
        ├── CareGuides.js
        ├── ReviewsSection.js
        └── Footer.js
```

### Feature Organization Conventions
- **Data:** Keep catalog, quiz, guide, and FAQ seed data centralized in `src/data/plants.js`.
- **State:** Route all state mutations through `store` in `src/state/store.js` and notify subscribers via `store.subscribe(event, cb)`.
- **Components:** One file per section or overlay in `src/components/`, exporting `render<ComponentName>()`.
- **Figma Integration:** When implementing Figma frames, reuse existing CSS custom properties from `src/styles/main.css`, follow the `1280px` container width, and ensure both Light and Dark themes plus `1024px`/`768px` breakpoints are supported.
