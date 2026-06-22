import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView, TextInput, Dimensions, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../src/lib/theme';
import { supabase, buildPhotoUrl } from '../../src/lib/supabase';

const { width } = Dimensions.get('window');
const CARD_W = (width - spacing.md * 2 - spacing.sm) / 2;

const FILTER_TABS = ['All Drinks', 'Matcha', 'Coffee', 'Sweet', 'Iced', 'More'];
const POPULAR = ['Strawberry Matcha', 'Pistachio Latte', 'Ube Matcha', 'Vanilla Latte', 'Brown Sugar Latte', 'Honey Oat Latte'];
const MOODS = [
  { label: 'Need Energy', emoji: '⚡' },
  { label: 'Treat Yourself', emoji: '✨' },
  { label: 'Study Fuel', emoji: '📚' },
  { label: 'Refreshing', emoji: '🌊' },
  { label: 'Cozy Vibes', emoji: '🍂' },
];

export default function SearchScreen() {
  const [activeTab, setActiveTab] = useState('All Drinks');
  const [query, setQuery] = useState('');
  const [cafes, setCafes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadCafes(); }, []);

  async function loadCafes() {
    try {
      const { data } = await supabase
        .from('cafe_cache')
        .select('place_id, name, city, rating, quality_score')
        .eq('city', 'Dallas')
        .eq('is_hard_excluded', false)
        .order('quality_score', { ascending: false })
        .limit(12);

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

  const filtered = cafes.filter(c => !query || c.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.logo}>Sipit</Text>
        <View style={styles.cityPill}><Text style={styles.cityText}>Dallas, TX</Text></View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={colors.warmGray} />
          <TextInput style={styles.searchInput} placeholder="Search drinks, flavors, moods..." placeholderTextColor={colors.warmGray} value={query} onChangeText={setQuery} />
          {query ? <TouchableOpacity onPress={() => setQuery('')}><Ionicons name="close-circle" size={18} color={colors.warmGray} /></TouchableOpacity> : null}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterTabsRow}>
          {FILTER_TABS.map(tab => (
            <TouchableOpacity key={tab} style={[styles.filterTab, activeTab === tab && styles.filterTabActive]} onPress={() => setActiveTab(tab)}>
              <Text style={[styles.filterTabText, activeTab === tab && styles.filterTabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>POPULAR SEARCHES</Text>
          <View style={styles.popularWrap}>
            {POPULAR.map(term => (
              <TouchableOpacity key={term} style={styles.popularPill} onPress={() => setQuery(term)}>
                <Text style={styles.popularPillText}>{term}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>BROWSE BY MOOD</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: spacing.md }}>
            {MOODS.map(mood => (
              <TouchableOpacity key={mood.label} style={styles.moodCard}>
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text style={styles.moodLabel}>{mood.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>CAFÉS NEAR YOU</Text>
            <Text style={styles.sortText}>Sort ↕</Text>
          </View>
          {loading ? (
            <ActivityIndicator color={colors.brown} style={{ marginTop: 20 }} />
          ) : (
            <View style={styles.grid}>
              {filtered.map(cafe => (
                <TouchableOpacity key={cafe.place_id} style={styles.card}>
                  {cafe.photoUrl
                    ? <Image source={{ uri: cafe.photoUrl }} style={styles.cardImage} />
                    : <View style={styles.cardImagePlaceholder}><Text style={{ fontSize: 40 }}>☕</Text></View>
                  }
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardName} numberOfLines={2}>{cafe.name}</Text>
                    <Text style={styles.cardCity}>{cafe.city}</Text>
                    <View style={styles.cardRating}>
                      <Ionicons name="star" size={10} color={colors.gold} />
                      <Text style={styles.cardRatingText}>{cafe.rating ?? '—'}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingTop: spacing.md, paddingBottom: spacing.sm },
  logo: { fontSize: 26, fontWeight: '800', color: colors.espresso },
  cityPill: { backgroundColor: colors.white, borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: colors.border },
  cityText: { fontSize: 12, color: colors.brown, fontWeight: '600' },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: spacing.md, marginBottom: spacing.sm, backgroundColor: colors.white, borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: 12, borderWidth: 1, borderColor: colors.border },
  searchInput: { flex: 1, fontSize: 14, color: colors.espresso },
  filterTabsRow: { paddingHorizontal: spacing.md, gap: 8, paddingBottom: spacing.sm },
  filterTab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: radius.full, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  filterTabActive: { backgroundColor: colors.espresso, borderColor: colors.espresso },
  filterTabText: { fontSize: 13, fontWeight: '600', color: colors.espresso },
  filterTabTextActive: { color: colors.white },
  section: { marginBottom: spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.md, marginBottom: spacing.sm },
  sectionLabel: { fontSize: 11, fontWeight: '800', color: colors.warmGray, letterSpacing: 1, paddingHorizontal: spacing.md, marginBottom: spacing.sm },
  sortText: { fontSize: 13, color: colors.brown, fontWeight: '600' },
  popularWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: spacing.md },
  popularPill: { backgroundColor: colors.white, borderRadius: radius.full, paddingHorizontal: 14, paddingVertical: 7, borderWidth: 1, borderColor: colors.border },
  popularPillText: { fontSize: 13, color: colors.espresso, fontWeight: '500' },
  moodCard: { width: 90, marginRight: spacing.sm, backgroundColor: colors.white, borderRadius: radius.lg, padding: spacing.sm, alignItems: 'center', gap: 6, borderWidth: 1, borderColor: colors.border },
  moodEmoji: { fontSize: 28 },
  moodLabel: { fontSize: 11, fontWeight: '700', color: colors.espresso, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, paddingHorizontal: spacing.md },
  card: { width: CARD_W, backgroundColor: colors.white, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  cardImage: { width: '100%', height: 120 },
  cardImagePlaceholder: { width: '100%', height: 120, backgroundColor: colors.lightCream, alignItems: 'center', justifyContent: 'center' },
  cardInfo: { padding: 10, gap: 3 },
  cardName: { fontSize: 12, fontWeight: '700', color: colors.espresso, lineHeight: 16 },
  cardCity: { fontSize: 11, color: colors.warmGray },
  cardRating: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  cardRatingText: { fontSize: 10, color: colors.warmGray },
});
