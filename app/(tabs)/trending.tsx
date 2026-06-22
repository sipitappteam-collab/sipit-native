import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../src/lib/theme';
import { supabase, buildPhotoUrl } from '../../src/lib/supabase';

const TABS = ['Trending Now', 'Most Saved', 'Matcha Trending'];

export default function TrendingScreen() {
  const [activeTab, setActiveTab] = useState('Trending Now');
  const [cafes, setCafes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadCafes(); }, []);

  async function loadCafes() {
    try {
      const { data } = await supabase
        .from('cafe_cache')
        .select('place_id, name, city, rating, user_rating_count, quality_score')
        .eq('city', 'Dallas')
        .eq('is_hard_excluded', false)
        .order('rating', { ascending: false })
        .limit(10);

      if (!data) return;
      const ids = data.map(c => c.place_id);
      const { data: photos } = await supabase
        .from('cafe_photos')
        .select('cafe_id, url')
        .in('cafe_id', ids)
        .eq('is_primary', true);

      const photoMap: Record<string, string> = {};
      photos?.forEach(p => { photoMap[p.cafe_id] = p.url; });
      setCafes(data.map(c => ({ ...c, photoUrl: photoMap[c.place_id] ? buildPhotoUrl(photoMap[c.place_id], 300) : null })));
    } finally {
      setLoading(false);
    }
  }

  const featured = cafes[0];
  const trending = cafes.slice(0, 5);
  const mostSaved = cafes.slice(5, 8);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.logo}>Sipit</Text>
        <View style={styles.cityPill}><Text style={styles.cityText}>Dallas, TX</Text></View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
        {TABS.map(tab => (
          <TouchableOpacity key={tab} style={[styles.tab, activeTab === tab && styles.tabActive]} onPress={() => setActiveTab(tab)}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <ActivityIndicator color={colors.brown} style={{ marginTop: 40 }} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* Trending List */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>TRENDING NOW 🔥</Text>
            {trending.map((cafe, i) => (
              <TouchableOpacity key={cafe.place_id} style={styles.trendingRow}>
                <Text style={styles.rank}>#{i + 1}</Text>
                {cafe.photoUrl
                  ? <Image source={{ uri: cafe.photoUrl }} style={styles.trendingImage} />
                  : <View style={styles.trendingImagePlaceholder}><Text style={{ fontSize: 24 }}>☕</Text></View>
                }
                <View style={styles.trendingInfo}>
                  <Text style={styles.trendingName} numberOfLines={1}>{cafe.name}</Text>
                  <Text style={styles.trendingCity}>{cafe.city}</Text>
                  <View style={styles.trendingMeta}>
                    <Ionicons name="star" size={10} color={colors.gold} />
                    <Text style={styles.trendingRating}>{cafe.rating ?? '—'} {cafe.user_rating_count ? `(${cafe.user_rating_count})` : ''}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.heartBtn}>
                  <Ionicons name="heart-outline" size={20} color={colors.warmGray} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>

          {/* Most Saved */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>MOST SAVED ❤️</Text>
              <TouchableOpacity><Text style={styles.seeAll}>See all</Text></TouchableOpacity>
            </View>
            {mostSaved.map((cafe) => (
              <TouchableOpacity key={cafe.place_id} style={styles.savedRow}>
                {cafe.photoUrl
                  ? <Image source={{ uri: cafe.photoUrl }} style={styles.savedImage} />
                  : <View style={styles.savedImagePlaceholder}><Text style={{ fontSize: 22 }}>☕</Text></View>
                }
                <View style={styles.savedInfo}>
                  <Text style={styles.savedName} numberOfLines={1}>{cafe.name}</Text>
                  <Text style={styles.savedCity}>{cafe.city}</Text>
                </View>
                <View style={styles.savesCount}>
                  <Ionicons name="heart" size={12} color={colors.caramel} />
                  <Text style={styles.savesText}>{Math.floor(Math.random() * 900 + 100)}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Featured Sip */}
          {featured && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { paddingHorizontal: spacing.md }]}>FEATURED SIP ⭐</Text>
              <TouchableOpacity style={styles.featuredCard} activeOpacity={0.9}>
                {featured.photoUrl
                  ? <Image source={{ uri: featured.photoUrl }} style={styles.featuredImage} />
                  : <View style={styles.featuredImagePlaceholder}><Text style={{ fontSize: 60 }}>☕</Text></View>
                }
                <View style={styles.featuredOverlay}>
                  <Text style={styles.featuredName}>{featured.name}</Text>
                  <Text style={styles.featuredCity}>{featured.city}</Text>
                  <TouchableOpacity style={styles.featuredBtn}>
                    <Text style={styles.featuredBtnText}>Get this today →</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </View>
          )}

          <View style={{ height: 40 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingTop: spacing.md, paddingBottom: spacing.sm },
  logo: { fontSize: 26, fontWeight: '800', color: colors.espresso },
  cityPill: { backgroundColor: colors.white, borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: colors.border },
  cityText: { fontSize: 12, color: colors.brown, fontWeight: '600' },
  tabsRow: { paddingHorizontal: spacing.md, gap: 8, paddingBottom: spacing.sm },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: radius.full, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  tabActive: { backgroundColor: colors.espresso, borderColor: colors.espresso },
  tabText: { fontSize: 13, fontWeight: '600', color: colors.espresso },
  tabTextActive: { color: colors.white },
  section: { marginBottom: spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.md, marginBottom: spacing.sm },
  sectionTitle: { fontSize: 11, fontWeight: '800', color: colors.warmGray, letterSpacing: 1, paddingHorizontal: spacing.md, marginBottom: spacing.sm },
  seeAll: { fontSize: 12, color: colors.brown, fontWeight: '600' },
  trendingRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: spacing.md, marginBottom: 8, backgroundColor: colors.white, borderRadius: radius.lg, padding: 10, borderWidth: 1, borderColor: colors.border },
  rank: { fontSize: 16, fontWeight: '800', color: colors.espresso, width: 28 },
  trendingImage: { width: 52, height: 52, borderRadius: radius.md, marginRight: 10 },
  trendingImagePlaceholder: { width: 52, height: 52, borderRadius: radius.md, backgroundColor: colors.lightCream, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  trendingInfo: { flex: 1 },
  trendingName: { fontSize: 13, fontWeight: '700', color: colors.espresso },
  trendingCity: { fontSize: 11, color: colors.warmGray, marginTop: 2 },
  trendingMeta: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  trendingRating: { fontSize: 10, color: colors.warmGray },
  heartBtn: { padding: 4 },
  savedRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: spacing.md, marginBottom: 8, backgroundColor: colors.white, borderRadius: radius.lg, padding: 10, borderWidth: 1, borderColor: colors.border },
  savedImage: { width: 48, height: 48, borderRadius: radius.md, marginRight: 10 },
  savedImagePlaceholder: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.lightCream, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  savedInfo: { flex: 1 },
  savedName: { fontSize: 13, fontWeight: '700', color: colors.espresso },
  savedCity: { fontSize: 11, color: colors.warmGray, marginTop: 2 },
  savesCount: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  savesText: { fontSize: 12, fontWeight: '700', color: colors.caramel },
  featuredCard: { marginHorizontal: spacing.md, height: 200, borderRadius: radius.xl, overflow: 'hidden' },
  featuredImage: { width: '100%', height: '100%', position: 'absolute' },
  featuredImagePlaceholder: { width: '100%', height: '100%', backgroundColor: colors.espresso, alignItems: 'center', justifyContent: 'center', position: 'absolute' },
  featuredOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', padding: spacing.md, justifyContent: 'flex-end', gap: 4 },
  featuredName: { fontSize: 20, fontWeight: '800', color: colors.white },
  featuredCity: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  featuredBtn: { backgroundColor: colors.gold, borderRadius: radius.full, paddingHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start', marginTop: 6 },
  featuredBtnText: { fontSize: 13, fontWeight: '700', color: colors.espresso },
});
