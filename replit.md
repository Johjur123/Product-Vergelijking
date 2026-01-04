# SolarGuide - Italian Sunscreen Comparison Platform

## Overview

SolarGuide is an Italian-language product comparison website focused on sunscreen products. The application follows a utility-focused, trust-based design philosophy inspired by Wirecutter and Consumer Reports, prioritizing clarity, credibility, and calm decision-making over visual flair.

The platform allows users to browse, filter, and compare sunscreen products based on SPF level, product type (mineral/chemical/hybrid), use case (children, face, sport, body), and price range. It features product cards with pros/cons, detailed product information, a methodology section for transparency, and an FAQ section.

## Project Status

**Current Phase**: Dual Architecture (React SPA Prototype + Astro Migration)

### Active Systems
1. **React SPA Prototype** (client/ + server/) - Currently running on port 5000
2. **Astro Static Site** (src/) - Ready for production deployment

### Architecture Migration Complete
- Astro project structure created in `src/` directory
- PostgreSQL database configured with production schema
- React islands for interactive components (filters, FAQ accordion)
- Static rendering for SEO-critical content (hero, methodology, footer)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Astro Architecture (Production - src/)

**Framework**: Astro 5.x with React Islands
- Static Site Generation (SSG) for SEO optimization
- React components with `client:load` / `client:visible` for interactivity
- TypeScript throughout

**Directory Structure**:
```
src/
├── pages/            # Astro pages (.astro)
│   └── index.astro   # Homepage
├── layouts/          # Astro layouts
│   └── BaseLayout.astro
├── components/       # Mixed Astro + React
│   ├── *.astro       # Static components (Hero, Methodology, Footer)
│   ├── *.tsx         # React islands (ProductComparison, FilterPanel, FAQSection)
│   └── ui/           # shadcn/ui components
├── lib/              # Utilities
│   ├── db.ts         # PostgreSQL data fetching
│   ├── utils.ts      # cn() and other utilities
│   └── product-utils.ts
├── types/            # TypeScript types
│   └── database.ts   # Product, Review, FAQ types
├── data/             # Mock data for fallback
│   ├── mockData.ts
│   ├── getProducts.ts
│   └── getFaqs.ts
└── styles/           # Global CSS
    └── global.css
```

**Static Components** (Server-rendered, no JS):
- `HeroSection.astro`: Trust badges, CTAs
- `MethodologySection.astro`: How we evaluate products
- `Footer.astro`: Links, affiliate disclosure

**React Islands** (Client-interactive):
- `ProductComparison.tsx`: Filter state, expand/collapse
- `FilterPanel.tsx`: Multi-select filters
- `ProductCard.tsx` / `ProductTable.tsx`: Product display
- `FAQSection.tsx`: Accordion

### React SPA Prototype (client/ + server/)

**Framework**: React 18 with Vite
- Express.js backend with in-memory storage
- Wouter routing, TanStack Query for data fetching
- Currently running for development/preview

**Key Files**:
- `client/src/App.tsx`: Main SPA entry
- `server/index.ts`: Express server
- `server/storage.ts`: In-memory storage implementation

### Database Architecture

**PostgreSQL** (Replit built-in):
- Connection via `DATABASE_URL` environment variable
- Direct `pg` library queries (no Supabase)

**Schema** (Created via SQL):
```sql
-- Enums
spf_level: '30' | '50' | '50+'
product_type: 'mineral' | 'chemical' | 'hybrid'
price_range: '€' | '€€' | '€€€'
product_badge: 'best_quality' | 'best_price' | 'sensitive_skin'
review_status: 'draft' | 'published'

-- Tables
products         # Factual product data
product_reviews  # Editorial content (one published per product)
faqs             # FAQ entries with sort order
product_prices   # Future: price history tracking
```

**Data Separation**:
- `products` table: Objective facts (name, brand, SPF, type, price)
- `product_reviews` table: Editorial opinions (pros, cons, why we like it)
- One-to-one constraint: Only one published review per product

### API Endpoints (Prototype)

- `GET /api/products` - All products with pros/cons
- `GET /api/products/:id` - Single product detail
- `GET /api/faqs` - FAQ list

### Build Configuration

**Astro Config** (`astro.config.mjs`):
- React integration for islands
- Tailwind integration
- Port 5000 for preview

**Workflows**:
- `npm run dev` - React prototype (Express + Vite)
- `npm run dev:astro` - Astro development server
- `npm run build:astro` - Production build

### Path Aliases

```typescript
// TypeScript / Vite (React SPA)
'@/*' → './client/src/*'
'@shared/*' → './shared/*'
'@assets/*' → './attached_assets/*'

// Astro (configured in astro.config.mjs)
Relative imports within src/
```

## External Dependencies

### Core Framework
- **Astro**: Static site generator with island architecture
- **React 18**: Interactive islands
- **TypeScript**: Type safety

### UI
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Component library (Card, Button, Badge)
- **Radix UI**: Accessible primitives
- **Lucide React**: Icons

### Data
- **pg**: PostgreSQL client
- **Zod**: Schema validation

### Build
- **Vite**: Development server
- **esbuild**: Production bundling

## Key Design Decisions

1. **Islands Architecture**: Only interactive components ship JS
2. **Data/Editorial Split**: Separate tables for facts vs. opinions
3. **SEO First**: Static rendering for content, hydration for filters
4. **Mobile First**: Cards on mobile, table on desktop
5. **Trust Focus**: Methodology section, no sponsored content claims

## Recent Changes

- 2026-01-04: Created Astro project structure
- 2026-01-04: Configured PostgreSQL database with production schema
- 2026-01-04: Migrated static components to Astro
- 2026-01-04: Created React islands for interactive features
- 2026-01-04: Added data fetching layer with mock fallback
