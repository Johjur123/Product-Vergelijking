# SolarGuide - Technisch Architectuurplan

## Overzicht

Dit document beschrijft de migratie van SolarGuide van de huidige React SPA + Express + MemStorage setup naar een **content-first, SEO-geoptimaliseerde** architectuur met:

- **Astro** voor server-side rendering (SSG/SSR)
- **Supabase** als database en API-laag
- **Gescheiden datamodel** (feiten vs. redactionele content)

---

## 1. Database Schema (Supabase/Postgres)

### 1.1 Tabel: `products` (Productfeiten)

Bevat alleen **objectieve, feitelijke data** die zelden verandert.

| Kolom | Type | Beschrijving |
|-------|------|-------------|
| `id` | UUID | Primary key, auto-generated |
| `slug` | TEXT UNIQUE | URL-vriendelijke identifier (bijv. "la-roche-posay-ultra-protect-spf50") |
| `name` | TEXT NOT NULL | Productnaam |
| `brand` | TEXT NOT NULL | Merknaam |
| `image_url` | TEXT | URL naar productafbeelding |
| `spf_level` | ENUM | '30', '50', '50+' |
| `type` | ENUM | 'mineral', 'chemical', 'hybrid' |
| `use_cases` | TEXT[] | Array: ['viso', 'corpo', 'bambini', 'sport'] |
| `price_range` | ENUM | '€', '€€', '€€€' |
| `current_price` | NUMERIC(6,2) | Huidige prijs in euro |
| `affiliate_url` | TEXT | Link naar webshop |
| `created_at` | TIMESTAMPTZ | Aanmaakdatum |
| `updated_at` | TIMESTAMPTZ | Laatste wijziging |

**Indexes:**
- `idx_products_slug` op `slug` (voor snelle page lookups)
- `idx_products_type` op `type` (voor filtering)
- `idx_products_use_cases` GIN index op `use_cases` (voor array filtering)

---

### 1.2 Tabel: `product_reviews` (Redactionele Content)

Bevat **subjectieve, redactionele content** die door het team wordt beheerd.

| Kolom | Type | Beschrijving |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `product_id` | UUID FK | Verwijzing naar `products.id` (ON DELETE CASCADE) |
| `status` | ENUM | 'draft', 'published' |
| `pros` | TEXT[] | Array van voordelen |
| `cons` | TEXT[] | Array van nadelen |
| `why_we_like_it` | TEXT | Waarom we dit product aanraden |
| `when_not_suitable` | TEXT | Wanneer dit product niet geschikt is |
| `key_ingredients` | TEXT[] | Belangrijke ingrediënten |
| `warnings` | TEXT | Waarschuwingen (optioneel) |
| `source_url` | TEXT | Bron van onderzoek (optioneel) |
| `badge` | ENUM | 'best_quality', 'best_price', 'sensitive_skin', NULL |
| `reviewer` | TEXT | Naam van de reviewer |
| `last_reviewed_at` | TIMESTAMPTZ | Datum laatste review |

**Constraints:**
- Composite unique index op `(product_id, status)` waar `status = 'published'` → slechts één gepubliceerde review per product

**Relatie:**
```
products (1) ←→ (N) product_reviews
```

---

### 1.3 Tabel: `faqs`

| Kolom | Type | Beschrijving |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `slug` | TEXT UNIQUE | URL-vriendelijke identifier |
| `question` | TEXT NOT NULL | De vraag (Italiaans) |
| `answer` | TEXT NOT NULL | Het antwoord |
| `sort_order` | INTEGER | Volgorde in de lijst |
| `created_at` | TIMESTAMPTZ | Aanmaakdatum |

---

### 1.4 Toekomstige Tabel: `product_prices` (Prijshistorie)

Voor het bijhouden van prijsveranderingen over tijd.

| Kolom | Type | Beschrijving |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `product_id` | UUID FK | Verwijzing naar `products.id` |
| `price` | NUMERIC(6,2) | Prijs op dat moment |
| `vendor` | TEXT | Webshop naam |
| `captured_at` | TIMESTAMPTZ | Moment van prijsopname |

---

### 1.5 SQL Migratie Script

```sql
-- Enums
CREATE TYPE spf_level AS ENUM ('30', '50', '50+');
CREATE TYPE product_type AS ENUM ('mineral', 'chemical', 'hybrid');
CREATE TYPE price_range AS ENUM ('€', '€€', '€€€');
CREATE TYPE review_status AS ENUM ('draft', 'published');
CREATE TYPE product_badge AS ENUM ('best_quality', 'best_price', 'sensitive_skin');

-- Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  image_url TEXT,
  spf_level spf_level NOT NULL,
  type product_type NOT NULL,
  use_cases TEXT[] NOT NULL DEFAULT '{}',
  price_range price_range NOT NULL,
  current_price NUMERIC(6,2),
  affiliate_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_type ON products(type);
CREATE INDEX idx_products_use_cases ON products USING GIN(use_cases);

-- Product reviews table
CREATE TABLE product_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  status review_status NOT NULL DEFAULT 'draft',
  pros TEXT[] NOT NULL DEFAULT '{}',
  cons TEXT[] NOT NULL DEFAULT '{}',
  why_we_like_it TEXT,
  when_not_suitable TEXT,
  key_ingredients TEXT[] DEFAULT '{}',
  warnings TEXT,
  source_url TEXT,
  badge product_badge,
  reviewer TEXT,
  last_reviewed_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX idx_one_published_review 
  ON product_reviews(product_id) 
  WHERE status = 'published';

-- FAQs table
CREATE TABLE faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Future: Price history
CREATE TABLE product_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  price NUMERIC(6,2) NOT NULL,
  vendor TEXT,
  captured_at TIMESTAMPTZ DEFAULT now()
);
```

---

## 2. Bestandsstructuur (Astro)

```
solarguide-astro/
├── astro.config.mjs          # Astro configuratie
├── tailwind.config.mjs       # Tailwind configuratie
├── package.json
│
├── src/
│   ├── components/           # UI Componenten (React/TSX)
│   │   ├── ui/               # shadcn/ui basis componenten
│   │   │   ├── button.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── card.tsx
│   │   │   ├── accordion.tsx
│   │   │   └── ...
│   │   │
│   │   ├── HeroSection.astro        # Statisch (geen JS nodig)
│   │   ├── MethodologySection.astro # Statisch
│   │   ├── Footer.astro             # Statisch
│   │   │
│   │   ├── FilterPanel.tsx          # React Island (interactief)
│   │   ├── ProductComparison.tsx    # React Island (interactief)
│   │   ├── ProductCard.tsx          # React component
│   │   ├── ProductTable.tsx         # React component
│   │   ├── ProductDetail.tsx        # React component
│   │   └── FAQSection.tsx           # React Island (accordion)
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro  # Basis HTML layout met head, meta tags
│   │
│   ├── pages/
│   │   ├── index.astro       # Homepage (SSG)
│   │   ├── prodotti/
│   │   │   └── [slug].astro  # Product detail pagina (SSG)
│   │   ├── metodologia.astro # Methodologie pagina
│   │   └── api/
│   │       └── products.ts   # API endpoint voor dynamische filtering
│   │
│   ├── lib/
│   │   ├── supabase.ts       # Supabase client configuratie
│   │   └── product-utils.ts  # Gedeelde helper functies
│   │
│   ├── data/
│   │   ├── getProducts.ts    # Query: producten + reviews ophalen
│   │   ├── getFaqs.ts        # Query: FAQs ophalen
│   │   └── getProductBySlug.ts
│   │
│   ├── types/
│   │   └── database.ts       # TypeScript types (gegenereerd via Supabase CLI)
│   │
│   └── styles/
│       └── global.css        # Tailwind imports + custom CSS
│
├── public/
│   └── images/               # Statische afbeeldingen
│
└── supabase/
    └── migrations/           # SQL migratie bestanden
        └── 001_initial_schema.sql
```

---

## 3. Data Flow

### 3.1 Build-time Data Fetching (SSG)

```
┌─────────────────┐    Build time    ┌─────────────────┐
│   Astro Build   │ ────────────────►│    Supabase     │
│                 │                  │    (Postgres)   │
│  getProducts()  │ ◄────────────────│                 │
└─────────────────┘    JSON data     └─────────────────┘
        │
        ▼
┌─────────────────┐
│  Static HTML    │  ← SEO-ready, geen JS nodig
│  + Hydrated     │
│    Islands      │  ← Alleen waar interactief nodig
└─────────────────┘
```

### 3.2 Pagina Voorbeeld: `index.astro`

```astro
---
// Server-side code (runs at build time)
import BaseLayout from '../layouts/BaseLayout.astro';
import HeroSection from '../components/HeroSection.astro';
import MethodologySection from '../components/MethodologySection.astro';
import Footer from '../components/Footer.astro';

// React Islands (interactief)
import ProductComparison from '../components/ProductComparison.tsx';
import FAQSection from '../components/FAQSection.tsx';

// Data ophalen
import { getProductsWithReviews } from '../data/getProducts';
import { getFaqs } from '../data/getFaqs';

const products = await getProductsWithReviews();
const faqs = await getFaqs();
---

<BaseLayout title="SolarGuide - Confronto Creme Solari">
  <HeroSection />
  
  <!-- React Island: alleen dit deel wordt gehydreerd -->
  <ProductComparison 
    client:load 
    products={products} 
  />
  
  <MethodologySection />
  
  <FAQSection 
    client:visible 
    faqs={faqs} 
  />
  
  <Footer />
</BaseLayout>
```

### 3.3 Waar Filtering Gebeurt

| Scenario | Waar | Waarom |
|----------|------|--------|
| **Initiële productlijst** | Server (build-time) | SEO, snelle eerste load |
| **Filter interactie** | Client (React state) | Instant feedback, geen server round-trip |
| **Grote datasets (>100 producten)** | Server API | Performance, database kan filteren |
| **Prijshistorie** | Server API | Te veel data voor client |

### 3.4 Client-side Filtering

De `ProductComparison` component ontvangt alle producten bij build-time en filtert client-side:

```tsx
// ProductComparison.tsx
export function ProductComparison({ products }) {
  const [filters, setFilters] = useState<FilterState>({...});
  
  // Filtering gebeurt in de browser
  const filteredProducts = useMemo(() => 
    products.filter(p => matchesFilters(p, filters)),
    [products, filters]
  );
  
  return (
    <>
      <FilterPanel filters={filters} onChange={setFilters} />
      {/* ... render producten ... */}
    </>
  );
}
```

### 3.5 Revalidatie Strategie

| Trigger | Actie |
|---------|-------|
| Content update in Supabase | Webhook triggert Astro rebuild |
| Dagelijkse prijsupdate | Scheduled rebuild (bijv. 06:00) |
| Handmatige deploy | Volledige rebuild |

---

## 4. Migratie Plan

### 4.1 Componenten Analyse

| Component | Status | Actie |
|-----------|--------|-------|
| **HeroSection** | Statisch | Converteer naar `.astro` (geen JS) |
| **MethodologySection** | Statisch | Converteer naar `.astro` (geen JS) |
| **Footer** | Statisch | Converteer naar `.astro` (geen JS) |
| **FilterPanel** | Interactief | Behoud als React, gebruik als Island |
| **ProductComparison** | Interactief | Behoud als React, gebruik als Island |
| **ProductCard** | Child component | Behoud als React (onderdeel van Island) |
| **ProductTable** | Child component | Behoud als React (onderdeel van Island) |
| **ProductDetail** | Child component | Behoud als React (onderdeel van Island) |
| **FAQSection** | Interactief | Behoud als React (accordion state) |

### 4.2 shadcn/ui Componenten

Alle basis UI componenten (`button.tsx`, `badge.tsx`, `card.tsx`, etc.) kunnen **ongewijzigd** worden overgenomen.

### 4.3 Stapsgewijze Migratie

```
Week 1: Setup & Database
├── 1. Nieuw Astro project initialiseren
├── 2. Tailwind + shadcn/ui configureren
├── 3. Supabase project aanmaken
├── 4. SQL migraties uitvoeren
└── 5. Sample data seeden (split in products + reviews)

Week 2: Statische Componenten
├── 6. BaseLayout.astro maken
├── 7. HeroSection migreren naar .astro
├── 8. MethodologySection migreren naar .astro
└── 9. Footer migreren naar .astro

Week 3: Interactieve Componenten
├── 10. Supabase client configureren
├── 11. Data fetching functies schrijven
├── 12. ProductComparison + children migreren
├── 13. FilterPanel migreren
└── 14. FAQSection migreren

Week 4: Integratie & Testing
├── 15. Homepage assembleren
├── 16. Productdetail pagina's maken ([slug].astro)
├── 17. SEO meta tags toevoegen
├── 18. Performance testing
└── 19. Deploy naar productie
```

### 4.4 Code Voorbeelden: Migratie

**Voorheen (React SPA):**
```tsx
// Gebruikt useQuery voor data fetching
const { data: products } = useQuery({ queryKey: ['/api/products'] });
```

**Nieuw (Astro):**
```astro
---
// Data wordt opgehaald bij build-time
const products = await getProductsWithReviews();
---

<ProductComparison client:load products={products} />
```

---

## 5. Risico's en Toekomstige Beslissingen

### 5.1 Technische Afwegingen

| Afweging | Optie A | Optie B | Aanbeveling |
|----------|---------|---------|-------------|
| **Rendering strategie** | Full SSG (rebuild bij elke change) | ISR (incremental) | Start met SSG, evalueer ISR later |
| **Filter implementatie** | Client-side (huidige aanpak) | Server API | Client-side tot >100 producten |
| **Afbeeldingen** | Zelf hosten | Supabase Storage | Supabase Storage (CDN inbegrepen) |
| **Admin interface** | Supabase Studio | Custom dashboard | Supabase Studio voor nu |

### 5.2 Beslissingen voor Later

1. **Authenticatie/Autorisatie**
   - Wie mag content bewerken?
   - Supabase RLS policies nodig?
   - Overweeg: Supabase Auth + Row Level Security

2. **CMS Integratie**
   - Directe Supabase toegang vs. CMS layer (Notion, Contentful)?
   - Aanbeveling: Start met Supabase Studio, evalueer later

3. **Affiliate Link Management**
   - UTM parameters automatisch toevoegen?
   - Click tracking implementeren?
   - Opslaan in `product_prices` tabel per vendor

4. **Meertaligheid**
   - Alleen Italiaans voor nu
   - Later: i18n implementeren met Astro's built-in support

### 5.3 Potentiële Uitdagingen

| Uitdaging | Mitigatie |
|-----------|-----------|
| **Island hydration overhead** | Minimaliseer aantal islands, gebruik `client:visible` |
| **Build tijd bij veel producten** | Gebruik incremental builds, cache Supabase queries |
| **Data consistentie** | Webhook triggert rebuild na Supabase updates |
| **Type safety** | Gebruik `supabase gen types typescript` voor type generation |

---

## 6. Volgende Stappen

Zodra dit plan is goedgekeurd:

1. **Supabase project aanmaken** (via Replit integratie of handmatig)
2. **SQL migraties uitvoeren** met bovenstaand script
3. **Nieuw Astro project initialiseren** in deze repository
4. **Componenten migreren** volgens het stappenplan
5. **Testing & deployment** configureren

---

## Appendix: Type Definities (TypeScript)

```typescript
// Gegenereerd via: supabase gen types typescript

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  image_url: string | null;
  spf_level: 'Thirty' | 'Fifty' | 'FiftyPlus';
  type: 'mineral' | 'chemical' | 'hybrid';
  use_cases: string[];
  price_range: '€' | '€€' | '€€€';
  current_price: number | null;
  affiliate_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductReview {
  id: string;
  product_id: string;
  status: 'draft' | 'published';
  pros: string[];
  cons: string[];
  why_we_like_it: string | null;
  when_not_suitable: string | null;
  key_ingredients: string[];
  warnings: string | null;
  source_url: string | null;
  badge: 'best_quality' | 'best_price' | 'sensitive_skin' | null;
  reviewer: string | null;
  last_reviewed_at: string;
}

export interface FAQ {
  id: string;
  slug: string;
  question: string;
  answer: string;
  sort_order: number;
  created_at: string;
}

// Gecombineerd type voor frontend
export interface ProductWithReview extends Product {
  review: ProductReview | null;
}
```

---

## 7. Toekomstige Features (Visie)

### 7.1 Prijssynchronisatie (Later)

**Doel:** Automatisch prijzen bijwerken vanuit meerdere webshops.

**Aanpak:**
```
┌─────────────────┐    Scheduled    ┌─────────────────┐
│  Price Scraper  │ ──────────────► │   Supabase      │
│  (Edge Function │    Dagelijks    │ product_prices  │
│   of externe    │                 │                 │
│   service)      │                 └─────────────────┘
└─────────────────┘                          │
                                             ▼
                                    ┌─────────────────┐
                                    │ Webhook trigger │
                                    │ → Astro rebuild │
                                    └─────────────────┘
```

**Opties voor implementatie:**
1. **Supabase Edge Functions** - Serverless functies die scheduled draaien
2. **Externe scraping service** - (bijv. Apify, ScrapingBee) die naar Supabase pusht
3. **Affiliate netwerk API** - Directe integratie met Awin, TradeDoubler, etc.

**Database design (voorbereid):**
- `product_prices` tabel met `vendor`, `price`, `captured_at`
- Historische data voor prijstrends en "laagste prijs ooit" features
- Automatische `current_price` update in `products` via database trigger

**Aandachtspunten:**
- Rate limiting bij scraping
- Fallback naar laatst bekende prijs bij errors
- Alerting bij significante prijswijzigingen

---

### 7.2 Multi-Source Evidence (Later)

**Doel:** Onderbouw productreviews met meerdere bronnen voor geloofwaardigheid.

**Conceptueel model:**
```
products (1) ←→ (N) product_sources
                    ├── source_type: 'scientific_study' | 'user_review' | 'lab_test' | 'expert_opinion'
                    ├── source_url: TEXT
                    ├── source_title: TEXT
                    ├── credibility_score: INTEGER (1-5)
                    └── summary: TEXT
```

**Toekomstige tabel: `product_sources`**

| Kolom | Type | Beschrijving |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `product_id` | UUID FK | Verwijzing naar product |
| `source_type` | ENUM | Type bron (studie, review, test, expert) |
| `source_url` | TEXT | Link naar originele bron |
| `source_title` | TEXT | Titel/naam van de bron |
| `publication_date` | DATE | Publicatiedatum |
| `credibility_score` | INTEGER | 1-5 schaal voor betrouwbaarheid |
| `key_finding` | TEXT | Belangrijkste bevinding |
| `added_by` | TEXT | Wie heeft dit toegevoegd |

**UI integratie (later):**
- "Bronnen" sectie in ProductDetail
- Trust indicators gebaseerd op aantal/kwaliteit bronnen
- Filter op "wetenschappelijk onderbouwd"

---

### 7.3 Webhook Strategie voor Rebuilds (Bevestigd)

**Trigger → Actie Matrix:**

| Trigger | Webhook Endpoint | Actie |
|---------|------------------|-------|
| Product toegevoegd/gewijzigd | `/api/webhook/rebuild` | Full site rebuild |
| Review gepubliceerd | `/api/webhook/rebuild` | Full site rebuild |
| FAQ gewijzigd | `/api/webhook/rebuild` | Full site rebuild |
| Prijs geüpdatet | `/api/webhook/rebuild` | Full site rebuild |

**Supabase Database Webhooks:**

```sql
-- Webhook trigger voor products tabel
CREATE OR REPLACE FUNCTION notify_content_change()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM net.http_post(
    url := 'https://[jouw-deploy-url]/api/webhook/rebuild',
    headers := '{"Content-Type": "application/json", "Authorization": "Bearer [SECRET]"}'::jsonb,
    body := jsonb_build_object(
      'table', TG_TABLE_NAME,
      'action', TG_OP,
      'timestamp', now()
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers op relevante tabellen
CREATE TRIGGER products_change AFTER INSERT OR UPDATE OR DELETE ON products
  FOR EACH ROW EXECUTE FUNCTION notify_content_change();

CREATE TRIGGER reviews_change AFTER INSERT OR UPDATE OR DELETE ON product_reviews
  FOR EACH ROW EXECUTE FUNCTION notify_content_change();

CREATE TRIGGER faqs_change AFTER INSERT OR UPDATE OR DELETE ON faqs
  FOR EACH ROW EXECUTE FUNCTION notify_content_change();
```

**Astro Webhook Endpoint:**

```typescript
// src/pages/api/webhook/rebuild.ts
export async function POST({ request }) {
  const authHeader = request.headers.get('Authorization');
  
  if (authHeader !== `Bearer ${import.meta.env.REBUILD_SECRET}`) {
    return new Response('Unauthorized', { status: 401 });
  }
  
  // Trigger rebuild via hosting platform API
  // (Vercel, Netlify, of Replit Deployments)
  await fetch(import.meta.env.DEPLOY_HOOK_URL, { method: 'POST' });
  
  return new Response('Rebuild triggered', { status: 200 });
}
```

**Debouncing:**
- Meerdere changes binnen 5 minuten → 1 rebuild
- Implementeer via queue (bijv. Supabase Edge Function met delay)

**Fallback:**
- Scheduled rebuild elke 6 uur als backup
- Manual rebuild knop in admin interface

---

*Document versie: 1.1*  
*Datum: Januari 2026*  
*Updates: Prijssynchronisatie visie, Multi-source evidence concept, Webhook strategie bevestigd*
