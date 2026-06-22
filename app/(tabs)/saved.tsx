import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../src/lib/theme';

const TABS = ['Saved Drinks', 'Want to Try', 'Saved Cafés'];

const SAVED_DRINKS = [
  { id: '1', name: 'Pistachio Latte', cafe: 'Foxtrot Coffee', rating: 4.7, reviews: 120, emoji: '🍵' },
  { id: '2', name: 'Strawberry Cloud Matcha', cafe: 'Ascension Coffee', rating: 4.8, reviews: 212, emoji: '🍓' },
  { id: '3', name: 'Ube Matcha Latte', cafe: 'White Rhino Coffee', rating: 4.8, reviews: 156, emoji: '💜' },
  { id: '4', name: 'Iced Honey Oat Latte', cafe: 'Merit Coffee', rating: 4.7, reviews: 198, emoji: '🍯' },
];

const WANT_TO_TRY = [
  { id: '1', name: 'Mango Matcha', cafe: 'Foxtrot Coffee', emoji: '🥭' },
  { id: '2', name: 'Lavender Matcha', cafe: 'Ascension Coffee', emoji: '💜' },
  { id: '3', name: 'Dirty Chai Latte', cafe: 'Merit Coffee', emoji: '🍂' },
];

const SAVED_CAFES = [
  { id: '1', name: 'Ascension Coffee', city: 'Dallas, TX', emoji: '☕' },
  { id: '2', name: 'Merit Coffee', city: 'Dallas, TX', emoji: '🏆' },
  { id: '3', name: 'Foxtrot Coffee', city: 'Dallas, TX', emoji: '🦊' },
];

export default function SavedScreen() {
  const [activeTab, setActiveTab] = useState('Saved Drinks');

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Sipit</Text>
        <View style={styles.cityPill}><Text style={styles.cityText}>Dallas, TX</Text></View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {activeTab === 'Saved Drinks' && (
          <View style={styles.section}>
            {SAVED_DRINKS.map((drink) => (
              <TouchableOpacity key={drink.id} style={styles.drinkRow}>
                <View style={styles.drinkImage}>
                  <Text style={styles.drinkEmoji}>{drink.emoji}</Text>
                </View>
                <View style={styles.drinkInfo}>
                  <Text style={styles.drinkName}>{drink.name}</Text>
                  <Text style={styles.drinkCafe}>{drink.cafe}</Text>
                  <View style={styles.drinkMeta}>
                    <Ionicons name="star" size={10} color={colors.gold} />
                    <Text style={styles.drinkRating}>{drink.rating} ({drink.reviews})</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.heartBtn}>
                  <Ionicons name="heart" size={22} color={colors.caramel} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'Want to Try' && (
          <View style={styles.section}>
            {WANT_TO_TRY.map((drink) => (
              <TouchableOpacity key={drink.id} style={styles.drinkRow}>
                <View style={[styles.drinkImage, { backgroundColor: '#FFF3E0' }]}>
                  <Text style={styles.drinkEmoji}>{drink.emoji}</Text>
                </View>
                <View style={styles.drinkInfo}>
                  <Text style={styles.drinkName}>{drink.name}</Text>
                  <Text style={styles.drinkCafe}>{drink.cafe}</Text>
                </View>
                <TouchableOpacity style={styles.tryBtn}>
                  <Text style={styles.tryBtnText}>+ Try</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'Saved Cafés' && (
          <View style={styles.section}>
            {SAVED_CAFES.map((cafe) => (
              <TouchableOpacity key={cafe.id} style={styles.cafeCard}>
                <View style={styles.cafeImage}>
                  <Text style={styles.cafeEmoji}>{cafe.emoji}</Text>
                </View>
                <View style={styles.cafeInfo}>
                  <Text style={styles.cafeName}>{cafe.name}</Text>
                  <Text style={styles.cafeCity}>{cafe.city}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.warmGray} />
              </TouchableOpacity>
            ))}
          </View>
        )}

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
  tabsRow: { flexDirection: 'row', paddingHorizontal: spacing.md, gap: 8, marginBottom: spacing.md },
  tab: { flex: 1, paddingVertical: 9, borderRadius: radius.full, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  tabActive: { backgroundColor: colors.espresso, borderColor: colors.espresso },
  tabText: { fontSize: 11, fontWeight: '600', color: colors.espresso },
  tabTextActive: { color: colors.white },
  section: { paddingHorizontal: spacing.md, gap: 10 },
  drinkRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.lg, padding: 12, borderWidth: 1, borderColor: colors.border },
  drinkImage: { width: 52, height: 52, borderRadius: radius.md, backgroundColor: colors.lightCream, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  drinkEmoji: { fontSize: 26 },
  drinkInfo: { flex: 1 },
  drinkName: { fontSize: 13, fontWeight: '700', color: colors.espresso },
  drinkCafe: { fontSize: 11, color: colors.warmGray, marginTop: 2 },
  drinkMeta: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  drinkRating: { fontSize: 10, color: colors.warmGray },
  heartBtn: { padding: 4 },
  tryBtn: { backgroundColor: colors.espresso, borderRadius: radius.full, paddingHorizontal: 12, paddingVertical: 6 },
  tryBtnText: { fontSize: 12, fontWeight: '700', color: colors.white },
  cafeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.lg, padding: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 10 },
  cafeImage: { width: 60, height: 60, borderRadius: radius.md, backgroundColor: colors.lightCream, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cafeEmoji: { fontSize: 28 },
  cafeInfo: { flex: 1 },
  cafeName: { fontSize: 14, fontWeight: '700', color: colors.espresso },
  cafeCity: { fontSize: 12, color: colors.warmGray, marginTop: 2 },
});
