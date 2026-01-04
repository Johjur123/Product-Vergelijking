# SolarGuide - Technisch Rapport

## 1. Overzicht

**SolarGuide** is een Italiaanstalige website voor het vergelijken van zonnebrandproducten. De applicatie volgt een utility-focused, trust-based designfilosofie geïnspireerd door Wirecutter en Consumer Reports. Het doel is gebruikers te helpen bij het maken van een weloverwogen keuze voor zonnebrandcrème.

### 1.1 Kernfuncties

- **Productfiltering**: Filter op SPF-niveau, producttype, gebruiksdoel en prijsklasse
- **Vergelijkingsweergave**: Kaarten op mobiel, tabel op desktop
- **Uitklapbare details**: Pro's, contra's, ingrediënten en waarschuwingen per product
- **Methodologie sectie**: Transparantie over selectiecriteria
- **FAQ sectie**: Accordion met veelgestelde vragen

---

## 2. Architectuur

### 2.1 Dual Architecture Setup

Het project heeft momenteel twee parallelle systemen:

| Systeem | Directory | Status | Doel |
|---------|-----------|--------|------|
| React SPA Prototype | `client/` + `server/` | Actief op port 5000 | Ontwikkeling & preview |
| Astro Static Site | `src/` | Production-ready | SEO-geoptimaliseerde deployment |

### 2.2 Astro Islands Architecture

De Astro-versie gebruikt een "Islands Architecture" benadering:

**Statische Componenten** (Server-rendered, geen JavaScript):
- `HeroSection.astro` - Hero banner met trust badges
- `MethodologySection.astro` - Hoe we producten evalueren
- `Footer.astro` - Links en affiliate disclosure

**React Islands** (Interactief met JavaScript):
- `ProductComparison.tsx` - Filter state en expand/collapse logica
- `FilterPanel.tsx` - Multi-select filters
- `ProductCard.tsx` / `ProductTable.tsx` - Productweergave
- `FAQSection.tsx` - Accordion functionaliteit

### 2.3 Waarom deze architectuur?

| Voordeel | Uitleg |
|----------|--------|
| SEO | Statische HTML voor zoekmachines |
| Performance | Minimale JavaScript, snelle laadtijden |
| Interactiviteit | React alleen waar nodig |
| Schaalbaarheid | Makkelijk nieuwe producten toevoegen |

---

## 3. Bestandsstructuur

```
solarguide/
├── src/                          # Astro productie-versie
│   ├── pages/
│   │   └── index.astro           # Homepage
│   ├── layouts/
│   │   └── BaseLayout.astro      # Basis HTML structuur
│   ├── components/
│   │   ├── HeroSection.astro     # Hero sectie
│   │   ├── MethodologySection.astro
│   │   ├── Footer.astro
│   │   ├── ProductComparison.tsx # React island
│   │   ├── FilterPanel.tsx       # React island
│   │   ├── ProductCard.tsx       # Mobiele weergave
│   │   ├── ProductTable.tsx      # Desktop weergave
│   │   ├── ProductDetail.tsx     # Uitklapbare details
│   │   ├── FAQSection.tsx        # React island
│   │   └── ui/                   # shadcn/ui componenten
│   ├── lib/
│   │   ├── db.ts                 # PostgreSQL queries
│   │   ├── utils.ts              # Hulpfuncties
│   │   └── product-utils.ts      # Badge/type labels
│   ├── types/
│   │   └── database.ts           # TypeScript types
│   ├── data/
│   │   └── mockData.ts           # Fallback data
│   └── styles/
│       └── global.css            # Tailwind configuratie
├── client/                       # React SPA prototype
│   └── src/
│       ├── App.tsx               # Main SPA entry
│       ├── pages/                # Pagina's
│       ├── components/           # UI componenten
│       └── lib/                  # Utilities
├── server/                       # Express backend
│   ├── index.ts                  # Server entry
│   ├── routes.ts                 # API endpoints
│   └── storage.ts                # In-memory storage
├── shared/
│   └── schema.ts                 # Gedeelde types
└── docs/
    └── architecture-plan.md      # Architectuur documentatie
```

---

## 4. Technische Stack

### 4.1 Frontend

| Technologie | Versie | Doel |
|-------------|--------|------|
| **Astro** | 5.x | Static Site Generation |
| **React** | 18 | Interactieve islands |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.x | Styling |
| **shadcn/ui** | - | Component library |
| **Radix UI** | - | Accessible primitives |
| **Lucide React** | - | Iconen |

### 4.2 Backend

| Technologie | Doel |
|-------------|------|
| **Express.js** | REST API server (prototype) |
| **PostgreSQL** | Database (Replit built-in) |
| **pg** | PostgreSQL client library |
| **Drizzle ORM** | Database schema (prototype) |

### 4.3 Build Tools

| Tool | Doel |
|------|------|
| **Vite** | Development server & bundling |
| **esbuild** | Production bundling |
| **PostCSS** | CSS processing |

---

## 5. Database Schema

### 5.1 Tabelstructuur

```sql
-- Producten tabel (feitelijke data)
products (
  id UUID PRIMARY KEY,
  slug VARCHAR(255),
  name VARCHAR(255),
  brand VARCHAR(255),
  image_url TEXT,
  spf_level ENUM('30', '50', '50+'),
  type ENUM('mineral', 'chemical', 'hybrid'),
  use_cases TEXT[],
  price_range ENUM('€', '€€', '€€€'),
  current_price DECIMAL(10,2),
  affiliate_url TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Reviews tabel (redactionele content)
product_reviews (
  id UUID PRIMARY KEY,
  product_id UUID REFERENCES products(id),
  status ENUM('draft', 'published'),
  pros TEXT[],
  cons TEXT[],
  why_we_like_it TEXT,
  when_not_suitable TEXT,
  key_ingredients TEXT[],
  warnings TEXT,
  source_url TEXT,
  badge ENUM('best_quality', 'best_price', 'sensitive_skin'),
  reviewer VARCHAR(255),
  last_reviewed_at TIMESTAMP
)

-- FAQ tabel
faqs (
  id UUID PRIMARY KEY,
  slug VARCHAR(255),
  question TEXT,
  answer TEXT,
  sort_order INTEGER,
  created_at TIMESTAMP
)
```

### 5.2 Data Scheiding

De architectuur scheidt **objectieve feiten** van **redactionele meningen**:

| Tabel | Type Data | Voorbeelden |
|-------|-----------|-------------|
| `products` | Feiten | Naam, merk, SPF, prijs, type |
| `product_reviews` | Meningen | Pro's, contra's, "waarom we het leuk vinden" |

**Voordeel**: Reviews kunnen onafhankelijk worden bijgewerkt zonder productdata te wijzigen.

---

## 6. API Endpoints (Prototype)

| Endpoint | Methode | Beschrijving |
|----------|---------|--------------|
| `/api/products` | GET | Alle producten met reviews |
| `/api/products/:id` | GET | Enkel product met details |
| `/api/faqs` | GET | FAQ items gesorteerd op volgorde |

---

## 7. Inhoud & Content Strategie

### 7.1 Huidige Producten (Sample Data)

| Product | Merk | SPF | Type | Prijs |
|---------|------|-----|------|-------|
| Ultra Protect SPF 50+ | La Roche-Posay | 50+ | Chemisch | €24,90 |
| Mineral Baby SPF 50 | Avène | 50 | Mineraal | €32,50 |
| Sport Active SPF 50+ | Eucerin | 50+ | Hybride | €19,90 |
| Budget Sun SPF 30 | Garnier | 30 | Chemisch | €8,90 |
| Face Fluid SPF 50 | Bioderma | 50 | Chemisch | €21,90 |
| Kids Play SPF 50+ | Mustela | 50+ | Mineraal | €28,50 |

### 7.2 Badges Systeem

| Badge | Italiaanse Label | Betekenis |
|-------|------------------|-----------|
| `best_quality` | Miglior Qualità | Beste kwaliteit overall |
| `best_price` | Miglior Prezzo | Beste prijs-kwaliteit |
| `sensitive_skin` | Pelli Sensibili | Geschikt voor gevoelige huid |

### 7.3 Filter Opties

**SPF Niveau**:
- SPF 30
- SPF 50
- SPF 50+

**Product Type**:
- Minerale (fysieke filters)
- Chimico (chemische filters)
- Ibrido (hybride)

**Gebruiksdoel**:
- Viso (gezicht)
- Corpo (lichaam)
- Bambini (kinderen)
- Sport

**Prijsklasse**:
- € (budget)
- €€ (gemiddeld)
- €€€ (premium)

---

## 8. Design Filosofie

### 8.1 Kernprincipes

| Principe | Uitleg |
|----------|--------|
| **Trust-based** | Transparante methodologie, geen gesponsorde content claims |
| **Utility-first** | Functioneel boven visueel |
| **Mobile-first** | Kaarten op mobiel, tabel op desktop |
| **Calm interactions** | Subtiele hover effecten, geen afleidingen |

### 8.2 Kleurenpalet

De applicatie gebruikt een neutraal, vertrouwenwekkend kleurenpalet:

- **Primair**: Neutrale blauwtinten voor trust
- **Secundair**: Warm grijs voor leesbaarheid
- **Accenten**:
  - Groen voor positieve elementen (pro's, "Miglior Qualità")
  - Blauw voor informatie ("Miglior Prezzo")
  - Amber voor waarschuwingen
  - Paars voor "Pelli Sensibili"

### 8.3 Typografie

- Minimale tekstgrootte: 16-18px
- Genereuze witruimte
- Maximum 2-3 accentkleuren

---

## 9. Toekomstige Visie

### 9.1 Korte Termijn (1-3 maanden)

- [ ] Productafbeeldingen toevoegen
- [ ] Meer producten in database
- [ ] Affiliate links configureren
- [ ] Prijsgeschiedenis tracking activeren

### 9.2 Middellange Termijn (3-6 maanden)

- [ ] Gebruikersreviews toevoegen
- [ ] Vergelijkingstool (2-3 producten naast elkaar)
- [ ] Email nieuwsbrief integratie
- [ ] Analytics dashboard

### 9.3 Lange Termijn (6-12 maanden)

- [ ] Uitbreiding naar andere cosmetica categorieën
- [ ] Meertalige versies (Engels, Frans, Duits)
- [ ] Partner API's voor real-time prijzen
- [ ] PWA functionaliteit

---

## 10. Deployment & Hosting

### 10.1 Huidige Status

- **Prototype**: Draait op Replit met Express + Vite op port 5000
- **Database**: Replit's ingebouwde PostgreSQL (Neon-backed)

### 10.2 Production Deployment

Voor publicatie kan de Astro-versie worden gedeployed via Replit's publishing systeem:

1. `npm run build:astro` - Bouwt statische bestanden
2. Replit Publish - Automatische hosting met TLS

### 10.3 Environment Variables

| Variabele | Doel |
|-----------|------|
| `DATABASE_URL` | PostgreSQL connectie string |
| `SESSION_SECRET` | Session encryptie |

---

## 11. Conclusie

SolarGuide is een goed gestructureerde applicatie met een duidelijke scheiding tussen:

1. **Presentatie** (Astro statische componenten)
2. **Interactiviteit** (React islands)
3. **Data** (PostgreSQL met feit/mening scheiding)

De architectuur is schaalbaar, SEO-vriendelijk, en klaar voor productie-deployment. De trust-based designfilosofie zorgt voor een betrouwbare gebruikerservaring die aansluit bij de doelgroep: consumenten die op zoek zijn naar objectieve informatie over zonnebrandproducten.
