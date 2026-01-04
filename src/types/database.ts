export type SpfLevel = '30' | '50' | '50+';
export type ProductType = 'mineral' | 'chemical' | 'hybrid';
export type PriceRange = '€' | '€€' | '€€€';
export type ReviewStatus = 'draft' | 'published';
export type ProductBadge = 'best_quality' | 'best_price' | 'sensitive_skin';

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  image_url: string | null;
  spf_level: SpfLevel;
  type: ProductType;
  use_cases: string[];
  price_range: PriceRange;
  current_price: number | null;
  affiliate_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductReview {
  id: string;
  product_id: string;
  status: ReviewStatus;
  pros: string[];
  cons: string[];
  why_we_like_it: string | null;
  when_not_suitable: string | null;
  key_ingredients: string[];
  warnings: string | null;
  source_url: string | null;
  badge: ProductBadge | null;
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

export interface ProductWithReview extends Product {
  review: ProductReview | null;
}

export interface FilterState {
  spf: string[];
  type: string[];
  useCase: string[];
  priceRange: string[];
}

export interface Database {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Product, 'id'>>;
      };
      product_reviews: {
        Row: ProductReview;
        Insert: Omit<ProductReview, 'id' | 'last_reviewed_at'>;
        Update: Partial<Omit<ProductReview, 'id'>>;
      };
      faqs: {
        Row: FAQ;
        Insert: Omit<FAQ, 'id' | 'created_at'>;
        Update: Partial<Omit<FAQ, 'id'>>;
      };
    };
  };
}
