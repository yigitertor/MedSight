// Hospital Detail screen for MedSight
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, getScoreColor } from '../../constants/Colors';
import { t } from '../../constants/i18n';
import { HOSPITALS, Department } from '../../constants/mockData';
import { useAuthStore } from '../../store/authStore';

const { width } = Dimensions.get('window');

function MiniChart({ data }: { data: { date: string; score: number }[] }) {
  const maxScore = 10;
  const chartWidth = width - 80;
  const chartHeight = 60;

  if (data.length < 2) return null;

  const points = data.map((d, i) => ({
    x: (i / (data.length - 1)) * chartWidth,
    y: chartHeight - (d.score / maxScore) * chartHeight,
    score: d.score,
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  const first = points[0].score;
  const last = points[points.length - 1].score;
  const trend = last >= first ? Colors.success : Colors.danger;

  return (
    <View style={chartStyles.container}>
      <View style={{ height: chartHeight, width: chartWidth }}>
        {/* Background grid lines */}
        {[2, 5, 8].map((v) => (
          <View
            key={v}
            style={[
              chartStyles.gridLine,
              { top: chartHeight - (v / maxScore) * chartHeight },
            ]}
          />
        ))}
        {/* Score dots */}
        {points.map((p, i) => (
          <View
            key={i}
            style={[
              chartStyles.dot,
              {
                left: p.x - 4,
                top: p.y - 4,
                backgroundColor: getScoreColor(data[i].score),
              },
            ]}
          />
        ))}
      </View>
      <View style={chartStyles.labels}>
        {data.map((d, i) => (
          <Text key={i} style={chartStyles.dateLabel}>{d.date.slice(2)}</Text>
        ))}
      </View>
    </View>
  );
}

const chartStyles = StyleSheet.create({
  container: { marginTop: 8, paddingHorizontal: 8 },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: Colors.divider,
  },
  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  labels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  dateLabel: { color: Colors.textMuted, fontSize: 10 },
});

function DeptCard({ dept }: { dept: Department }) {
  const lang = useAuthStore((s) => s.language);
  const color = getScoreColor(dept.peaceIndex);

  return (
    <View style={styles.deptCard}>
      <View style={styles.deptHeader}>
        <View>
          <Text style={styles.deptName}>
            {lang === 'tr' ? dept.branchName : dept.branchNameEn}
          </Text>
          <Text style={styles.deptReviews}>{dept.reviewCount} {t('reviews')}</Text>
        </View>
        <View style={[styles.deptScore, { borderColor: color, backgroundColor: `${color}22` }]}>
          <Text style={[styles.deptScoreText, { color }]}>{dept.peaceIndex.toFixed(1)}</Text>
        </View>
      </View>

      {/* Score history chart */}
      <MiniChart data={dept.scoreHistory} />

      {/* Tags */}
      <View style={styles.tagsRow}>
        {dept.tags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      {/* Status */}
      {dept.status === 'pending' && (
        <View style={styles.pendingBadge}>
          <Text style={styles.pendingText}>⏳ {t('pending')} — Min. 3 değerlendirme bekleniyor</Text>
        </View>
      )}
    </View>
  );
}

export default function HospitalDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const lang = useAuthStore((s) => s.language);
  const role = useAuthStore((s) => s.role);

  const hospital = HOSPITALS.find((h) => h.id === id);

  if (!hospital) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Hastane bulunamadı</Text>
        </View>
      </SafeAreaView>
    );
  }

  const scoreColor = getScoreColor(hospital.peaceIndex);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Back */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← {t('back')}</Text>
        </TouchableOpacity>

        {/* Hero */}
        <View style={styles.hero}>
          <View style={[styles.heroAvatar, { backgroundColor: `${hospital.imageColor}22`, borderColor: hospital.imageColor }]}>
            <Text style={styles.heroAvatarIcon}>🏥</Text>
          </View>
          <Text style={styles.hospitalName}>
            {lang === 'en' ? hospital.nameEn : hospital.name}
          </Text>
          <Text style={styles.hospitalCity}>📍 {hospital.city}</Text>
        </View>

        {/* Score card */}
        <View style={[styles.scoreCard, { borderColor: scoreColor }]}>
          <View style={styles.scoreMain}>
            <Text style={styles.scoreLabel}>{t('peaceIndex')}</Text>
            <Text style={[styles.scoreNum, { color: scoreColor }]}>{hospital.peaceIndex.toFixed(1)}</Text>
            <Text style={styles.scoreMax}>/10</Text>
          </View>
          <View style={styles.scoreMeta}>
            <Text style={styles.scoreMetaItem}>📊 {hospital.reviewCount} {t('reviews')}</Text>
            <Text style={styles.scoreMetaItem}>
              {hospital.trending === 'up' ? '↑ Yükseliyor' : hospital.trending === 'down' ? '↓ Düşüyor' : '→ Sabit'}
            </Text>
          </View>
          {/* Bar */}
          <View style={styles.scoreBarBg}>
            <View style={[styles.scoreBarFill, { width: `${hospital.peaceIndex * 10}%`, backgroundColor: scoreColor }]} />
          </View>
        </View>

        {/* Departments */}
        <Text style={styles.sectionTitle}>🏛 {t('departments')} ({hospital.departments.length})</Text>
        {hospital.departments.map((dept) => (
          <DeptCard key={dept.id} dept={dept} />
        ))}

        {/* Review CTA */}
        {role === 'editor' && (
          <TouchableOpacity
            style={styles.reviewCta}
            onPress={() => router.push('/(tabs)/survey')}
            activeOpacity={0.85}
          >
            <Text style={styles.reviewCtaText}>✏️ Bu Hastaneyi Değerlendir</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 40 },
  backBtn: { marginBottom: 16 },
  backBtnText: { color: Colors.primary, fontSize: 15, fontWeight: '600' },
  hero: { alignItems: 'center', marginBottom: 20, gap: 8 },
  heroAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  heroAvatarIcon: { fontSize: 34 },
  hospitalName: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center', lineHeight: 24 },
  hospitalCity: { color: Colors.textSecondary, fontSize: 13 },
  scoreCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    marginBottom: 20,
    gap: 12,
  },
  scoreMain: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  scoreLabel: { flex: 1, color: Colors.textSecondary, fontSize: 14, fontWeight: '600' },
  scoreNum: { fontSize: 36, fontWeight: '800' },
  scoreMax: { color: Colors.textMuted, fontSize: 16 },
  scoreMeta: { flexDirection: 'row', gap: 16 },
  scoreMetaItem: { color: Colors.textSecondary, fontSize: 13 },
  scoreBarBg: { height: 6, backgroundColor: Colors.surfaceBorder, borderRadius: 3, overflow: 'hidden' },
  scoreBarFill: { height: '100%', borderRadius: 3 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  deptCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: 12,
  },
  deptHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  deptName: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginBottom: 4 },
  deptReviews: { color: Colors.textMuted, fontSize: 12 },
  deptScore: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  deptScoreText: { fontSize: 16, fontWeight: '800' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  tagText: { color: Colors.textSecondary, fontSize: 11 },
  pendingBadge: {
    backgroundColor: Colors.warningGlow,
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  pendingText: { color: Colors.warning, fontSize: 12 },
  reviewCta: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  reviewCtaText: { color: Colors.textInverse, fontSize: 16, fontWeight: '700' },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { color: Colors.textSecondary, fontSize: 16 },
});
