import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, Image, Dimensions, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../src/lib/theme';
import { supabase, buildPhotoUrl } from '../../src/lib/supabase';

const { width } = Dimensions.get('window');

const VIBES = [
  { label: 'Matcha Moment', emoji: '🍵', tag: 'CEREMONIAL' },
  { label: 'Coffee Run', emoji: '☕', tag: 'DAILY RITUAL' },
  { label: 'Self Care', emoji: '🌸', tag: 'SLOW MORNING' },
  { label: 'Work Session', emoji: '💻', tag: 'DEEP FOCUS' },
  { label: 'Date Night', emoji: '🕯️', tag: 'AFTER DARK' },
  { label: 'Girls Day', emoji: '👯', tag: 'TOGETHER' },
  { label: 'Study Spot', emoji: '📚', tag: 'LONG SESSIONS' },
  { label: 'Sunny Patio', emoji: '☀️', tag: 'OPEN AIR' },
  { label: 'Hidden Gem', emoji: '💎', tag: 'LOCAL SECRET' },
  { label: 'Weekend Treat', emoji: '🥐', tag: 'SLOW SATURDAY' },
  { label: 'Luxury Sip', emoji: '✨', tag: 'TREAT YOURSELF' },
];

type Cafe = {
  place_id: string;
  name: string;
  city: string;
  rating: number | null;
  photoUrl: string | null;
};

export default function HomeScreen() {
  const [greeting, setGreeting] = useState('');
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null);
  const [trendingCafes, setTrendingCafes] = useState<Cafe[]>([]);
  const [matchaCafes, setMatchaCafes] = useState<Cafe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
    loadData();
  }, []);

  async function loadData() {
    try {
      // Fetch top cafes
      const { data: cafes } = await supabase
        .from('cafe_cache')
        .select('place_id, name, city, rating, quality_score')
        .eq('city', 'Dallas')
        .eq('is_hard_excluded', false)
        .order('quality_score', { ascending: false })
        .limit(10);

      if (!cafes) return;

      const ids = cafes.map(c => c.place_id);
      const { data: photos } = await supabase
        .from('cafe_photos')
        .select('cafe_id, url')
        .in('cafe_id', ids)
        .eq('is_primary', true);

      const photoMap: Record<string, string> = {};
      photos?.forEach(p => { photoMap[p.cafe_id] = p.url; });

      const enriched = cafes.map(c => ({
        ...c,
        photoUrl: photoMap[c.place_id] ? buildPhotoUrl(photoMap[c.place_id], 300) : null,
      }));

      setTrendingCafes(enriched.slice(0, 5));
      setMatchaCafes(enriched.slice(5, 10));
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>Sipit</Text>
          <View style={styles.headerRight}>
            <View style={styles.cityPill}>
              <Ionicons name="location-outline" size={12} color={colors.brown} />
              <Text style={styles.cityText}>Dallas, TX</Text>
            </View>
            <TouchableOpacity style={styles.bellBtn}>
              <Ionicons name="notifications-outline" size={20} color={colors.espresso} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Drink of the Day */}
        <View style={styles.sectionLabelRow}>
          <Text style={styles.sectionLabel}>DRINK OF THE DAY ☀️</Text>
        </View>
        <TouchableOpacity style={styles.drinkOfDayCard} activeOpacity={0.9}>
          {trendingCafes[0]?.photoUrl ? (
            <Image source={{ uri: trendingCafes[0].photoUrl }} style={styles.drinkOfDayImage} />
          ) : (
            <View style={styles.drinkOfDayImagePlaceholder}>
              <Text style={{ fontSize: 52 }}>🍓</Text>
            </View>
          )}
          <View style={styles.drinkOfDayOverlay}>
            <View style={styles.drinkOfDayBadge}>
              <Text style={styles.drinkOfDayBadgeText}>#1 TODAY</Text>
            </View>
            <View style={styles.drinkOfDayBottom}>
              <Text style={styles.drinkOfDayName}>Iced Strawberry Matcha Latte</Text>
              <Text style={styles.drinkOfDayCafe}>{trendingCafes[0]?.name || 'Ascension Coffee'}</Text>
              <View style={styles.drinkOfDayMeta}>
                <Ionicons name="star" size={12} color={colors.gold} />
                <Text style={styles.drinkOfDayRating}>{trendingCafes[0]?.rating ?? '4.8'}</Text>
              </View>
              <TouchableOpacity style={styles.getThisBtn}>
                <Ionicons name="location-outline" size={13} color={colors.white} />
                <Text style={styles.getThisBtnText}>Get this today</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>

        {/* Game Cards */}
        <View style={styles.gameRow}>
          <TouchableOpacity style={styles.scratchCard} activeOpacity={0.85}>
            <Text style={styles.gameCardLabel}>Daily Sip{'\n'}Scratch-Off</Text>
            <Text style={styles.gameCardSub}>Reveal today's{'\n'}hidden sip!</Text>
            <View style={styles.scratchArea}>
              <Text style={{ fontSize: 30 }}>🎟️</Text>
            </View>
            <View style={styles.scratchBtn}>
              <Text style={styles.scratchBtnText}>Scratch Now</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.thisOrThatCard} activeOpacity={0.85}>
            <Text style={[styles.gameCardLabel, { color: colors.espresso }]}>This or That</Text>
            <Text style={[styles.gameCardSub, { color: colors.warmGray }]}>Would you pick?</Text>
            <View style={styles.thisOrThatVs}>
              <Text style={{ fontSize: 28 }}>☕</Text>
              <Text style={styles.vsText}>VS</Text>
              <Text style={{ fontSize: 28 }}>🍵</Text>
            </View>
            <View style={styles.playBtn}>
              <Text style={styles.playBtnText}>→ Play Now</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Trending Now */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>TRENDING NOW 🔥</Text>
            <TouchableOpacity><Text style={styles.seeAll}>See all</Text></TouchableOpacity>
          </View>
          {loading ? (
            <ActivityIndicator color={colors.brown} style={{ marginLeft: spacing.md }} />
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
              {trendingCafes.map((cafe) => (
                <TouchableOpacity key={cafe.place_id} style={styles.cafeCard}>
                  {cafe.photoUrl ? (
                    <Image source={{ uri: cafe.photoUrl }} style={styles.cafeCardImage} />
                  ) : (
                    <View style={styles.cafeCardImagePlaceholder}>
                      <Text style={{ fontSize: 36 }}>☕</Text>
                    </View>
                  )}
                  <View style={styles.cafeCardInfo}>
                    <Text style={styles.cafeCardName} numberOfLines={1}>{cafe.name}</Text>
                    <View style={styles.cafeCardRating}>
                      <Ionicons name="star" size={10} color={colors.gold} />
                      <Text style={styles.cafeCardRatingText}>{cafe.rating ?? '—'}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Matcha Corner */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>MATCHA CORNER 🍵</Text>
            <TouchableOpacity><Text style={styles.seeAll}>See all</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
            {(loading ? [] : matchaCafes).map((cafe) => (
              <TouchableOpacity key={cafe.place_id} style={styles.cafeCard}>
                {cafe.photoUrl ? (
                  <Image source={{ uri: cafe.photoUrl }} style={styles.cafeCardImage} />
                ) : (
                  <View style={[styles.cafeCardImagePlaceholder, { backgroundColor: '#E8F5E9' }]}>
                    <Text style={{ fontSize: 36 }}>🍵</Text>
                  </View>
                )}
                <View style={styles.cafeCardInfo}>
                  <Text style={styles.cafeCardName} numberOfLines={1}>{cafe.name}</Text>
                  <View style={styles.cafeCardRating}>
                    <Ionicons name="star" size={10} color={colors.gold} />
                    <Text style={styles.cafeCardRatingText}>{cafe.rating ?? '—'}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Vibes */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: spacing.md }]}>✨ What are you craving?</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
            {VIBES.map((vibe) => (
              <TouchableOpacity
                key={vibe.tag}
                style={[styles.vibePill, selectedVibe === vibe.tag && styles.vibePillActive]}
                onPress={() => setSelectedVibe(vibe.tag === selectedVibe ? null : vibe.tag)}
              >
                <Text style={{ fontSize: 16 }}>{vibe.emoji}</Text>
                <View>
                  <Text style={[styles.vibeTag, selectedVibe === vibe.tag && { color: colors.gold }]}>{vibe.tag}</Text>
                  <Text style={[styles.vibeLabel, selectedVibe === vibe.tag && { color: colors.white }]}>{vibe.label}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const GAME_W = (width - spacing.md * 2 - spacing.sm) / 2;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingTop: spacing.md, paddingBottom: spacing.sm },
  logo: { fontSize: 26, fontWeight: '800', color: colors.espresso },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cityPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.white, borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: colors.border },
  cityText: { fontSize: 12, color: colors.brown, fontWeight: '600' },
  bellBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },

  sectionLabelRow: { paddingHorizontal: spacing.md, marginBottom: 6 },
  sectionLabel: { fontSize: 11, fontWeight: '800', color: colors.warmGray, letterSpacing: 1 },
  section: { marginBottom: spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.md, marginBottom: spacing.sm },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: colors.espresso, letterSpacing: 0.5 },
  seeAll: { fontSize: 12, color: colors.brown, fontWeight: '600' },
  hScroll: { paddingLeft: spacing.md, paddingRight: spacing.sm },

  // Drink of the Day
  drinkOfDayCard: { marginHorizontal: spacing.md, height: 200, borderRadius: radius.xl, overflow: 'hidden', marginBottom: spacing.lg },
  drinkOfDayImage: { width: '100%', height: '100%', position: 'absolute' },
  drinkOfDayImagePlaceholder: { width: '100%', height: '100%', backgroundColor: '#3D2516', alignItems: 'center', justifyContent: 'center', position: 'absolute' },
  drinkOfDayOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', padding: spacing.md, justifyContent: 'space-between' },
  drinkOfDayBadge: { backgroundColor: colors.gold, borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start' },
  drinkOfDayBadgeText: { fontSize: 9, fontWeight: '800', color: colors.espresso, letterSpacing: 0.5 },
  drinkOfDayBottom: { gap: 3 },
  drinkOfDayName: { fontSize: 18, fontWeight: '800', color: colors.white },
  drinkOfDayCafe: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  drinkOfDayMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  drinkOfDayRating: { fontSize: 13, color: colors.white, fontWeight: '700' },
  getThisBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.caramel, borderRadius: radius.full, paddingHorizontal: 14, paddingVertical: 7, alignSelf: 'flex-start', marginTop: 4 },
  getThisBtnText: { fontSize: 12, fontWeight: '700', color: colors.white },

  // Game Cards
  gameRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.md, marginBottom: spacing.lg },
  scratchCard: { flex: 1, backgroundColor: colors.espresso, borderRadius: radius.xl, padding: spacing.md, gap: 6 },
  thisOrThatCard: { flex: 1, backgroundColor: colors.white, borderRadius: radius.xl, padding: spacing.md, gap: 6, borderWidth: 1, borderColor: colors.border },
  gameCardLabel: { fontSize: 14, fontWeight: '800', color: colors.white, lineHeight: 18 },
  gameCardSub: { fontSize: 11, color: '#C4A882', lineHeight: 15 },
  scratchArea: { backgroundColor: '#3D2516', borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', paddingVertical: 10, marginVertical: 4 },
  scratchBtn: { backgroundColor: colors.gold, borderRadius: radius.full, paddingVertical: 8, alignItems: 'center', marginTop: 2 },
  scratchBtnText: { fontSize: 12, fontWeight: '800', color: colors.espresso },
  thisOrThatVs: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 10, marginVertical: 4 },
  vsText: { fontSize: 12, fontWeight: '800', color: colors.warmGray },
  playBtn: { backgroundColor: colors.espresso, borderRadius: radius.full, paddingVertical: 8, alignItems: 'center', marginTop: 2 },
  playBtnText: { fontSize: 12, fontWeight: '800', color: colors.white },

  // Cafe Cards
  cafeCard: { width: 150, marginRight: spacing.sm, backgroundColor: colors.white, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  cafeCardImage: { width: '100%', height: 100 },
  cafeCardImagePlaceholder: { width: '100%', height: 100, backgroundColor: colors.lightCream, alignItems: 'center', justifyContent: 'center' },
  cafeCardInfo: { padding: 8, gap: 3 },
  cafeCardName: { fontSize: 12, fontWeight: '700', color: colors.espresso },
  cafeCardRating: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  cafeCardRatingText: { fontSize: 10, color: colors.warmGray },

  // Vibes
  vibePill: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.white, borderRadius: radius.lg, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, borderWidth: 1, borderColor: colors.border },
  vibePillActive: { backgroundColor: colors.espresso, borderColor: colors.espresso },
  vibeTag: { fontSize: 9, fontWeight: '700', color: colors.warmGray, letterSpacing: 0.5 },
  vibeLabel: { fontSize: 12, fontWeight: '700', color: colors.espresso },
});
