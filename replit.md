# SolarGuide - Italian Sunscreen Comparison Platform

## Overview

SolarGuide is an Italian-language product comparison website focused on sunscreen products. The application follows a utility-focused, trust-based design philosophy inspired by Wirecutter and Consumer Reports, prioritizing clarity, credibility, and calm decision-making over visual flair.

The platform allows users to browse, filter, and compare sunscreen products based on SPF level, product type (mineral/chemical/hybrid), use case (children, face, sport, body), and price range. It features product cards with pros/cons, detailed product information, a methodology section for transparency, and an FAQ section.

## Project Status

**Current Phase**: Prototype (React SPA + Express + MemStorage)
**Planned Migration**: Astro + Supabase (see `docs/architecture-plan.md`)

### Strategic Direction
- Current setup serves as proof-of-concept UI
- Migration planned to content-first stack for SEO and scalability
- Data model will be split: product facts vs. editorial content
- Target: Astro (SSG/SSR) + Supabase (Postgres)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript
- Single-page application using Vite as the build tool
- Client-side routing with Wouter (lightweight router)
- State management via TanStack React Query for server state
- Local component state with React hooks for UI state (filters, expanded cards)

**UI Component Library**: shadcn/ui with Radix UI primitives
- Pre-built accessible components configured in `components.json`
- New York style variant with neutral base colors
- CSS variables for theming with light/dark mode support
- Tailwind CSS for styling with custom configuration

**Design System**:
- Mobile-first responsive design
- Typography: 16-18px minimum for readability
- Generous whitespace and breathing room
- Maximum 2-3 accent colors
- Component-based architecture with reusable UI primitives

**Key Frontend Components**:
- `HeroSection`: Above-the-fold content with trust badges
- `FilterPanel`: Product filtering with collapsible mobile support
- `ProductComparison`: Orchestrates card/table view based on device
- `ProductCard`: Mobile-friendly product display
- `ProductTable`: Desktop table view
- `ProductDetail`: Expanded product information
- `MethodologySection`: Transparency about selection criteria
- `FAQSection`: Accordion-based FAQ display

### Backend Architecture

**Framework**: Express.js with TypeScript
- RESTful API design
- HTTP server with middleware for JSON parsing and logging
- Development mode uses Vite middleware for HMR
- Production serves static files from dist/public

**API Endpoints**:
- `GET /api/products` - Retrieve all products
- `GET /api/products/:id` - Retrieve single product
- `GET /api/faqs` - Retrieve FAQ items

**Storage Layer**: Abstracted via `IStorage` interface
- Current implementation: In-memory storage (`MemStorage`)
- Designed for easy swap to database storage (Postgres via Drizzle)
- Sample data seeded on initialization

### Data Storage

**Schema Definition**: Drizzle ORM with PostgreSQL dialect
- User table with UUID primary keys
- Type definitions for Products, FAQs, Filters
- Schema located in `shared/schema.ts` for full-stack type sharing

**Product Data Model**:
- Core fields: id, name, brand, imageUrl, spf, type, useCase, priceRange, price
- Content fields: pros, cons, whyWeLikeIt, whenNotSuitable, keyIngredients
- Optional: badge (best_quality/best_price/sensitive_skin), warnings, sourceUrl, affiliateUrl

**Database Configuration**: Drizzle Kit for migrations
- Configuration in `drizzle.config.ts`
- Requires `DATABASE_URL` environment variable
- Migrations output to `./migrations` directory

### Build System

**Development**: 
- `tsx` for TypeScript execution
- Vite dev server with HMR
- Replit-specific plugins for development (cartographer, dev-banner, error overlay)

**Production Build**:
- Custom build script (`script/build.ts`)
- Vite builds frontend to `dist/public`
- esbuild bundles server with selective dependency bundling
- Output: `dist/index.cjs`

### Path Aliases

Configured in both TypeScript and Vite:
- `@/*` → `./client/src/*`
- `@shared/*` → `./shared/*`
- `@assets/*` → `./attached_assets/*`

## External Dependencies

### UI Framework
- **Radix UI**: Full suite of accessible primitive components (accordion, dialog, select, tabs, etc.)
- **shadcn/ui**: Pre-styled component library built on Radix
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

### Data & State
- **TanStack React Query**: Server state management and caching
- **Zod**: Schema validation
- **Drizzle ORM**: TypeScript-first ORM for database operations
- **drizzle-zod**: Zod schema generation from Drizzle schemas

### Backend
- **Express.js**: Web framework
- **PostgreSQL**: Database (via `DATABASE_URL`)
- **connect-pg-simple**: Session storage for PostgreSQL

### Build Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: Server bundling
- **TypeScript**: Type checking and compilation
- **PostCSS/Autoprefixer**: CSS processing

### Utilities
- **wouter**: Lightweight client-side routing
- **class-variance-authority**: Component variant management
- **clsx/tailwind-merge**: Conditional className utilities
- **date-fns**: Date formatting
- **embla-carousel-react**: Carousel component
- **react-hook-form**: Form handling
- **vaul**: Drawer component