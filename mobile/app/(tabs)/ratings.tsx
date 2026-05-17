// My Reviews / Ratings history screen for MedSight
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Colors, getScoreColor } from '../../constants/Colors';
import { t } from '../../constants/i18n';
import { MOCK_REVIEWS, Review } from '../../constants/mockData';
import { useAuthStore } from '../../store/authStore';

type ReviewStatus = Review['status'];

const STATUS_CONFIG: Record<ReviewStatus, { label: string; labelTr: string; color: string; icon: string }> = {
  published: { label: 'Published', labelTr: 'Yayında', color: Colors.success, icon: '✅' },
  pending_ai_review: { label: 'Pending', labelTr: 'Beklemede', color: Colors.warning, icon: '⏳' },
  rejected: { label: 'Rejected', labelTr: 'Reddedildi', color: Colors.danger, icon: '❌' },
};

function ReviewCard({ review }: { review: Review }) {
  const lang = useAuthStore((s) => s.language);
  const status = STATUS_CONFIG[review.status];
  const color = getScoreColor(review.totalScore);
  const date = new Date(review.createdAt).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <View style={styles.hospitalInfo}>
          <Text style={styles.hospitalName} numberOfLines={1}>{review.hospitalName}</Text>
          <Text style={styles.deptName}>🔬 {review.departmentName}</Text>
        </View>
        <View style={[styles.scoreCircle, { borderColor: color }]}>
          <Text style={[styles.scoreText, { color }]}>{review.totalScore.toFixed(1)}</Text>
        </View>
      </View>

      {/* Status badge */}
      <View style={styles.statusRow}>
        <View style={[styles.statusBadge, { backgroundColor: `${status.color}22`, borderColor: status.color }]}>
          <Text style={[styles.statusText, { color: status.color }]}>
            {status.icon} {lang === 'tr' ? status.labelTr : status.label}
          </Text>
        </View>
        <Text style={styles.dateText}>{date}</Text>
      </View>

      {/* Tags */}
      {review.tags.length > 0 && (
        <View style={styles.tagsRow}>
          {review.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Comment */}
      {review.comment && (
        <View style={styles.commentBox}>
          <Text style={styles.commentText} numberOfLines={3}>
            "{review.comment}"
          </Text>
          {review.status === 'published' && (
            <Text style={styles.nlpNote}>🤖 AI moderasyonundan geçti</Text>
          )}
        </View>
      )}
    </View>
  );
}

function StatsRow() {
  const lang = useAuthStore((s) => s.language);
  const pendingCount = useAuthStore((s) => s.pendingCount);
  const publishedCount = useAuthStore((s) => s.publishedCount);
  const totalCount = MOCK_REVIEWS.length + useAuthStore((s) => s.reviewCount);

  return (
    <View style={styles.statsRow}>
      <View style={styles.statItem}>
        <Text style={styles.statNum}>{totalCount}</Text>
        <Text style={styles.statLabel}>{t('totalReviews')}</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={[styles.statNum, { color: Colors.success }]}>
          {MOCK_REVIEWS.filter((r) => r.status === 'published').length + publishedCount}
        </Text>
        <Text style={styles.statLabel}>{t('publishedReviews')}</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={[styles.statNum, { color: Colors.warning }]}>
          {MOCK_REVIEWS.filter((r) => r.status === 'pending_ai_review').length + pendingCount}
        </Text>
        <Text style={styles.statLabel}>{t('pendingReviews')}</Text>
      </View>
    </View>
  );
}

export default function RatingsScreen() {
  const role = useAuthStore((s) => s.role);
  const lang = useAuthStore((s) => s.language);

  if (role !== 'editor') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.guard}>
          <Text style={styles.guardIcon}>📋</Text>
          <Text style={styles.guardTitle}>
            {lang === 'tr' ? 'Editör Girişi Gerekli' : 'Editor Login Required'}
          </Text>
          <Text style={styles.guardDesc}>
            {lang === 'tr'
              ? 'Değerlendirmelerinizi görmek için kimliğinizi doğrulayın.'
              : 'Verify your identity to view your reviews.'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={MOCK_REVIEWS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ReviewCard review={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <Text style={styles.screenTitle}>📋 {t('ratingsTitle')}</Text>
            <StatsRow />
            <Text style={styles.sectionLabel}>{t('seeAll')}</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>{t('noRatings')}</Text>
            <Text style={styles.emptyDesc}>{t('noRatingsDesc')}</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  listContent: { padding: 16, paddingBottom: 40 },
  screenTitle: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary, marginBottom: 16, paddingTop: 8 },
  sectionLabel: { color: Colors.textSecondary, fontSize: 13, fontWeight: '700', marginBottom: 12 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary },
  statLabel: { color: Colors.textMuted, fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: Colors.divider },
  card: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: 12,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  hospitalInfo: { flex: 1 },
  hospitalName: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700', marginBottom: 4 },
  deptName: { color: Colors.textSecondary, fontSize: 12 },
  scoreCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  scoreText: { fontSize: 16, fontWeight: '800' },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    borderWidth: 1,
  },
  statusText: { fontSize: 12, fontWeight: '700' },
  dateText: { color: Colors.textMuted, fontSize: 12 },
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
  commentBox: {
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    gap: 6,
  },
  commentText: { color: Colors.textSecondary, fontSize: 13, fontStyle: 'italic', lineHeight: 20 },
  nlpNote: { color: Colors.textMuted, fontSize: 11 },
  guard: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16 },
  guardIcon: { fontSize: 56 },
  guardTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center' },
  guardDesc: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22 },
  emptyState: { alignItems: 'center', paddingTop: 60, gap: 12 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { color: Colors.textPrimary, fontSize: 17, fontWeight: '700' },
  emptyDesc: { color: Colors.textSecondary, fontSize: 13, textAlign: 'center' },
});
