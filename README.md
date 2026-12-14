# Whatbytes Store

A responsive Next.js App Router e-commerce storefront built for the **Whatbytes Frontend Assignment**, featuring URL-synced product filtering, search, dynamic product detail pages, and persistent shopping cart management.

## Live Demo

- **Live Vercel Deployment:** `[Add your live Vercel deployment URL here]` (e.g. `https://whatbytes-store-kohl.vercel.app/`)

## Features

- **Home / Product Listing (`/`)**
  - Sticky royal-blue header with brand logo, live search bar (`?q=...`), cart item badge, and profile icon.
  - Filter sidebar with category radio options (`All`, `Electronics`, `Clothing`, `Home`), interactive `0–1000` dual-thumb price range slider, brand radio filters, and max-price dropdown.
  - URL-based filter persistence (`/?category=...&brand=...&price=...&q=...`) supporting direct links and full page reloads.
  - Responsive 3-column desktop (`lg`), 2-column tablet (`sm`/`md`), and 1-column mobile grid with a featured `lg:col-span-2` Smartphone card and an empty-state reset view.
- **Product Detail Page (`/product/[id]`)**
  - Dynamic routing with static generation (`generateStaticParams`) and `notFound()` handling for invalid product IDs.
  - Interactive image thumbnail gallery, category badge, star ratings, brand info, quantity selector, add-to-cart action, and customer reviews.
- **Shopping Cart (`/cart`)**
  - Persistent `localStorage`-backed cart state via React `useSyncExternalStore` (hydration-safe across full page reloads).
  - Quantity increment/decrement, item removal, clear cart, dynamic subtotal/shipping/total calculation (free shipping at $200+), and checkout confirmation state.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) & `Inter` via `next/font/google`
- **Icons:** `lucide-react`

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint
npm run lint

# Run TypeScript check
npx tsc --noEmit

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```text
src/
├── app/
│   ├── cart/page.tsx           # Shopping cart & order summary page
│   ├── product/[id]/page.tsx   # Dynamic product detail route
│   ├── globals.css             # Tailwind v4 theme & range slider styles
│   ├── layout.tsx              # Root layout with Inter font, Header, Footer
│   └── page.tsx                # Home product listing route
├── components/
│   ├── Footer.tsx              # 3-column dark navy footer
│   ├── Header.tsx              # Sticky header with search & cart badge
│   ├── ProductCard.tsx         # Standard & featured product cards
│   ├── ProductDetailClient.tsx # Gallery, quantity selector, reviews
│   ├── ProductListingClient.tsx# URL filter state & responsive product grid
│   └── Sidebar.tsx             # Category, dual price slider, brand filters
├── context/
│   └── CartContext.tsx         # Hydration-safe localStorage cart store
├── data/
│   └── products.ts             # Product catalog, categories, and brands
└── types/
    └── product.ts              # Product, Review, Category, CartItem types
```
