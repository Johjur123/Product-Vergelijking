# Design Guidelines: Italian Product Comparison Page (Sunscreen)

## Design Approach
**Utility-focused, trust-based design** inspired by Wirecutter and Consumer Reports. Prioritize clarity, credibility, and calm decision-making over visual flair.

## Core Design Principles
- **Minimalism over decoration**: Maximum 1 idea per screen
- **Mobile-first**: Design for small screens, enhance for desktop
- **Trust before conversion**: Transparency builds credibility
- **Breathing room**: Generous whitespace, wide margins
- **Scannable content**: Users understand purpose in 3 seconds

## Typography
- **Title (H1)**: 28-36px, bold, clear hierarchy
- **Body text**: 16-18px minimum (mobile readability)
- **Line height**: Generous spacing (1.6-1.8)
- **Max text width**: 720-800px for optimal readability
- **Font families**: 2 maximum - one for headings, one for body

## Layout System
**Spacing**: Use Tailwind units of 4, 6, 8, 12, 16 for consistency
- Section padding: py-12 to py-16
- Card spacing: p-6 to p-8
- Element gaps: gap-4 to gap-8

**Container widths**:
- Full sections: max-w-7xl
- Text content: max-w-3xl
- Table/comparison: max-w-6xl

## Color Strategy
- **Primary**: 1 accent color for CTAs and highlights
- **Secondary**: 1 supporting color for badges/trust elements
- **Neutrals**: Extensive use of white and subtle grays
- **Borders**: Light gray (#e5e7eb or similar) for gentle separation

## Page Structure

### 1. Hero Section (Above-the-fold)
- **H1**: "Le migliori creme solari del 2026 (testate e confrontate)"
- 2-3 lines explanation about comparison methodology
- **Trust badges** (horizontal row): ✔️ Fonti citate | ✔️ Aggiornato: gennaio 2026 | ✔️ Nessuna affermazione medica
- **Two secondary CTAs** (not aggressive): "Vai al confronto" + "Come scegliamo"
- Background: Clean white, no hero image (trust over style)

### 2. Filter Panel (Sticky on mobile)
**Maximum 4 filter categories in clean grid**:
- SPF level (30/50/50+)
- Type (mineral/chemical)
- Use case (children/face/sport)
- Price range (€/€€/€€€)
- Single "Applica" button, clear reset option

**Mobile**: Collapsible accordion or drawer
**Desktop**: Horizontal filter bar at top

### 3. Comparison Table
**Desktop**: Traditional table layout
**Mobile**: Stacked cards (no horizontal scroll)

**Columns/Card fields**:
- Product image (small, square)
- Product name
- SPF rating
- Type badge
- Pros (2-3 bullets)
- Cons (2-3 bullets)
- Price (from database)
- "Vai al negozio" button

**Special badges** (subtle, not overwhelming):
- ⭐ Miglior qualità
- 💸 Miglior prezzo  
- 🌿 Pelli sensibili

### 4. Product Detail Sections (Expandable)
Each product has collapsible accordion with:
- "Perché ci piace" (why we like it)
- "Quando NON è adatto" (when not suitable)
- Key ingredients (neutral tone)
- Warnings with source links
- Bullet point format, max 3-4 lines per section

### 5. Methodology Block
**Transparent trust-building section** with:
- How data is collected
- How risks are evaluated
- Limitations disclaimer (non siamo medici)
- Affiliate disclosure (clear, honest)
- Simple icon + text layout

### 6. FAQ Section
3-6 questions in accordion format:
- "Meglio SPF 30 o 50?"
- "Le creme minerali sono più sicure?"
- Neutral answers, no fear-mongering

### 7. Footer
- Author attribution
- Last update date
- Contact link
- Privacy policy link
- Disclaimer: "Informazioni solo a scopo informativo"

## Component Library

### Buttons
- **Primary**: Soft corners, medium size, clear labels
- **Secondary**: Outlined or subtle background
- **Minimum height**: 44px for accessibility
- No aggressive colors, calm interaction

### Cards (for mobile comparison)
- White background
- Subtle shadow or 1px border
- Generous padding (p-6)
- Clear visual hierarchy inside

### Badges/Labels
- Small, rounded
- Minimal color (subtle backgrounds)
- Clear icons where appropriate

### Tables
- Clean borders (1px light gray)
- Alternating row backgrounds (very subtle)
- Adequate cell padding
- Responsive collapse to cards

## Interaction Guidelines
- **Animations**: Light and quick (150-200ms)
- **Hover states**: Subtle, not dramatic
- **Filters**: Immediate visual feedback when applied
- **Expandables**: Smooth accordion transitions
- Everything feels clickable but doesn't scream for attention

## Accessibility
- **Contrast**: AA minimum
- **Alt texts**: All product images
- **Button size**: 44px minimum tap target
- **Keyboard navigation**: Full support for filters and accordions

## Images
**No large hero image** - trust through content, not visuals
- Product images: Small squares (80-120px), WebP format
- Icons: Consistent library (Heroicons or similar)
- No decorative images - every visual serves a purpose

## Content Formatting
- **Short paragraphs**: Max 3-4 lines
- **Bullet points**: Preferred over long text
- **Conclusion first**: Key info upfront, details below
- **No marketing fluff**: Transparent, factual tone
- **Price transparency**: "Prezzi aggiornati periodicamente"

## Critical Don'ts
❌ Too much text (users drop off)
❌ Busy tables (creates chaos)
❌ Aggressive affiliate tactics (destroys trust)
❌ Excessive filters (decision paralysis)
❌ Unfounded claims (credibility loss)
❌ Fake scarcity or discounts