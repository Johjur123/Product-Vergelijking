import { getSupabaseClient } from '../lib/supabase';
import { mockProducts } from './mockData';
import type { ProductWithReview } from '../types/database';

export async function getProductsWithReviews(): Promise<ProductWithReview[]> {
  const supabase = getSupabaseClient();
  
  if (!supabase) {
    console.log('Using mock product data');
    return mockProducts;
  }

  const { data: products, error: productsError } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (productsError) {
    console.error('Error fetching products:', productsError);
    return mockProducts;
  }

  const { data: reviews, error: reviewsError } = await supabase
    .from('product_reviews')
    .select('*')
    .eq('status', 'published');

  if (reviewsError) {
    console.error('Error fetching reviews:', reviewsError);
  }

  const reviewMap = new Map(reviews?.map(r => [r.product_id, r]) || []);

  return products.map(product => ({
    ...product,
    review: reviewMap.get(product.id) || null,
  }));
}

export async function getProductBySlug(slug: string): Promise<ProductWithReview | null> {
  const supabase = getSupabaseClient();
  
  if (!supabase) {
    const product = mockProducts.find(p => p.slug === slug);
    return product || null;
  }

  const { data: product, error: productError } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (productError || !product) {
    return null;
  }

  const { data: review } = await supabase
    .from('product_reviews')
    .select('*')
    .eq('product_id', product.id)
    .eq('status', 'published')
    .single();

  return {
    ...product,
    review: review || null,
  };
}
