import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../src/lib/theme';

const BADGES = [
  { name: 'First Sip', emoji: '☕', unlocked: true },
  { name: 'Regular', emoji: '⭐', unlocked: true },
  { name: 'Explorer', emoji: '🗺️', unlocked: true },
  { name: 'Local', emoji: '📍', unlocked: false },
  { name: 'Mayor', emoji: '👑', unlocked: false },
];

const TASTE_TAGS = ['Matcha Lover', 'Sweet Tooth', 'Iced Drinks', 'Oat Milk Fan', 'Café Explorer'];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Sipit</Text>
        <View style={styles.cityPill}><Text style={styles.cityText}>Dallas, TX</Text></View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>👤</Text>
            </View>
            <View style={styles.explorerBadge}>
              <Text style={styles.explorerText}>Sip Explorer</Text>
            </View>
          </View>
          <Text style={styles.displayName}>Samantha</Text>
          <Text style={styles.profileSub}>Dallas, TX · Member since 2025</Text>
        </View>

        {/* Sip Passport */}
        <TouchableOpacity style={styles.passportCard} activeOpacity={0.9}>
          <View style={styles.passportHeader}>
            <Text style={styles.passportTitle}>SIP PASSPORT</Text>
            <Text style={styles.passportCity}>Dallas, TX</Text>
          </View>
          <View style={styles.passportProgress}>
            <View style={styles.passportNumbers}>
              <Text style={styles.passportCount}>4</Text>
              <Text style={styles.passportTotal}>/25 cafés</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '16%' }]} />
            </View>
            <Text style={styles.passportSubtext}>You've sipped at 4 cafés in Dallas. 21 to go!</Text>
          </View>
          <TouchableOpacity style={styles.viewPassportBtn}>
            <Text style={styles.viewPassportText}>View Passport →</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Badges */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>BADGES</Text>
            <TouchableOpacity><Text style={styles.seeAll}>See all</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.badgesRow}>
            {BADGES.map((badge) => (
              <View key={badge.name} style={[styles.badgeCard, !badge.unlocked && styles.badgeCardLocked]}>
                <Text style={[styles.badgeEmoji, !badge.unlocked && styles.badgeEmojiLocked]}>{badge.emoji}</Text>
                <Text style={[styles.badgeName, !badge.unlocked && styles.badgeNameLocked]}>{badge.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Taste Profile */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>YOUR TASTE PROFILE</Text>
          <View style={styles.tasteWrap}>
            {TASTE_TAGS.map((tag) => (
              <View key={tag} style={styles.tasteTag}>
                <Text style={styles.tasteTagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Drinks Tried</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Cafés Visited</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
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

  profileCard: { alignItems: 'center', paddingVertical: spacing.lg, paddingHorizontal: spacing.md },
  avatarWrap: { alignItems: 'center', marginBottom: spacing.sm },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.lightCream, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: colors.border },
  avatarEmoji: { fontSize: 36 },
  explorerBadge: { backgroundColor: colors.espresso, borderRadius: radius.full, paddingHorizontal: 12, paddingVertical: 4, marginTop: 8 },
  explorerText: { fontSize: 11, fontWeight: '700', color: colors.gold, letterSpacing: 0.5 },
  displayName: { fontSize: 22, fontWeight: '800', color: colors.espresso, marginTop: 4 },
  profileSub: { fontSize: 13, color: colors.warmGray, marginTop: 2 },

  passportCard: { marginHorizontal: spacing.md, backgroundColor: colors.espresso, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.lg },
  passportHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  passportTitle: { fontSize: 11, fontWeight: '800', color: colors.gold, letterSpacing: 1 },
  passportCity: { fontSize: 11, color: '#C4A882' },
  passportProgress: { gap: 8 },
  passportNumbers: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  passportCount: { fontSize: 36, fontWeight: '800', color: colors.white },
  passportTotal: { fontSize: 16, color: '#C4A882' },
  progressBarBg: { height: 6, backgroundColor: '#3D2516', borderRadius: 3 },
  progressBarFill: { height: 6, backgroundColor: colors.gold, borderRadius: 3 },
  passportSubtext: { fontSize: 12, color: '#C4A882' },
  viewPassportBtn: { backgroundColor: colors.gold, borderRadius: radius.full, paddingVertical: 10, alignItems: 'center', marginTop: spacing.sm },
  viewPassportText: { fontSize: 14, fontWeight: '700', color: colors.espresso },

  section: { marginBottom: spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.md, marginBottom: spacing.sm },
  sectionTitle: { fontSize: 11, fontWeight: '800', color: colors.warmGray, letterSpacing: 1, paddingHorizontal: spacing.md, marginBottom: spacing.sm },
  seeAll: { fontSize: 12, color: colors.brown, fontWeight: '600' },

  badgesRow: { paddingHorizontal: spacing.md, gap: 10 },
  badgeCard: { width: 72, alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.lg, padding: 10, borderWidth: 1, borderColor: colors.border, gap: 4 },
  badgeCardLocked: { opacity: 0.4 },
  badgeEmoji: { fontSize: 28 },
  badgeEmojiLocked: {},
  badgeName: { fontSize: 10, fontWeight: '700', color: colors.espresso, textAlign: 'center' },
  badgeNameLocked: { color: colors.warmGray },

  tasteWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: spacing.md },
  tasteTag: { backgroundColor: colors.white, borderRadius: radius.full, paddingHorizontal: 14, paddingVertical: 7, borderWidth: 1, borderColor: colors.border },
  tasteTagText: { fontSize: 13, color: colors.espresso, fontWeight: '600' },

  statsRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.md, marginBottom: spacing.lg },
  statCard: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: spacing.md, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  statNumber: { fontSize: 24, fontWeight: '800', color: colors.espresso },
  statLabel: { fontSize: 11, color: colors.warmGray, marginTop: 2, textAlign: 'center' },
});
