import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: {
      getItem: (key: string) => SecureStore.getItemAsync(key),
      setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
      removeItem: (key: string) => SecureStore.deleteItemAsync(key),
    },
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Fetch top cafes for a city with their primary photo
export async function fetchCafesWithPhotos(city: string, limit = 10) {
  const { data: cafes } = await supabase
    .from('cafe_cache')
    .select('place_id, name, city, state, rating, user_rating_count, quality_score')
    .eq('city', city)
    .eq('is_hard_excluded', false)
    .order('quality_score', { ascending: false })
    .limit(limit);

  if (!cafes) return [];

  // Fetch primary photos for all cafes
  const ids = cafes.map(c => c.place_id);
  const { data: photos } = await supabase
    .from('cafe_photos')
    .select('cafe_id, url')
    .in('cafe_id', ids)
    .eq('is_primary', true);

  const photoMap: Record<string, string> = {};
  photos?.forEach(p => { photoMap[p.cafe_id] = p.url; });

  return cafes.map(c => ({
    ...c,
    photoUrl: photoMap[c.place_id] || null,
  }));
}

// Build a Google Places photo URL with API key
export function buildPhotoUrl(url: string, maxWidth = 400): string {
  const key = process.env.EXPO_PUBLIC_GOOGLE_MAPS_KEY;
  if (!url) return '';
  // lh3.googleusercontent.com URLs work directly
  if (url.includes('googleusercontent.com')) return `${url}=w${maxWidth}`;
  return url;
}
