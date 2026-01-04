import { getSupabaseClient } from '../lib/supabase';
import { mockFaqs } from './mockData';
import type { FAQ } from '../types/database';

export async function getFaqs(): Promise<FAQ[]> {
  const supabase = getSupabaseClient();
  
  if (!supabase) {
    console.log('Using mock FAQ data');
    return mockFaqs;
  }

  const { data, error } = await supabase
    .from('faqs')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching FAQs:', error);
    return mockFaqs;
  }

  return data || mockFaqs;
}
