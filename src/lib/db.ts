import pg from 'pg';
import type { ProductWithReview, FAQ } from '../types/database';

const { Pool } = pg;

let pool: pg.Pool | null = null;

function getPool(): pg.Pool | null {
  if (!process.env.DATABASE_URL) {
    return null;
  }
  
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }
  
  return pool;
}

export interface DataResult<T> {
  data: T;
  isFromDatabase: boolean;
}

export async function getProductsWithReviews(): Promise<DataResult<ProductWithReview[]>> {
  const db = getPool();
  
  if (!db) {
    const { mockProducts } = await import('../data/mockData');
    return { data: mockProducts, isFromDatabase: false };
  }

  try {
    const result = await db.query(`
      SELECT 
        p.*,
        r.id as review_id,
        r.status,
        r.pros,
        r.cons,
        r.why_we_like_it,
        r.when_not_suitable,
        r.key_ingredients,
        r.warnings,
        r.source_url,
        r.badge,
        r.reviewer,
        r.last_reviewed_at
      FROM products p
      LEFT JOIN product_reviews r ON p.id = r.product_id AND r.status = 'published'
      ORDER BY p.created_at DESC
    `);

    const products = result.rows.map(row => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      brand: row.brand,
      image_url: row.image_url,
      spf_level: row.spf_level,
      type: row.type,
      use_cases: row.use_cases,
      price_range: row.price_range,
      current_price: parseFloat(row.current_price) || null,
      affiliate_url: row.affiliate_url,
      created_at: row.created_at,
      updated_at: row.updated_at,
      review: row.review_id ? {
        id: row.review_id,
        product_id: row.id,
        status: row.status,
        pros: row.pros,
        cons: row.cons,
        why_we_like_it: row.why_we_like_it,
        when_not_suitable: row.when_not_suitable,
        key_ingredients: row.key_ingredients,
        warnings: row.warnings,
        source_url: row.source_url,
        badge: row.badge,
        reviewer: row.reviewer,
        last_reviewed_at: row.last_reviewed_at,
      } : null,
    }));
    
    return { data: products, isFromDatabase: true };
  } catch (error) {
    console.error('Database error:', error);
    const { mockProducts } = await import('../data/mockData');
    return { data: mockProducts, isFromDatabase: false };
  }
}

export async function getFaqs(): Promise<DataResult<FAQ[]>> {
  const db = getPool();
  
  if (!db) {
    const { mockFaqs } = await import('../data/mockData');
    return { data: mockFaqs, isFromDatabase: false };
  }

  try {
    const result = await db.query(`
      SELECT * FROM faqs ORDER BY sort_order ASC
    `);

    return { data: result.rows, isFromDatabase: true };
  } catch (error) {
    console.error('Database error:', error);
    const { mockFaqs } = await import('../data/mockData');
    return { data: mockFaqs, isFromDatabase: false };
  }
}
