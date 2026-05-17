// Home screen — Hospital browser for MedSight
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, getScoreColor } from '../../constants/Colors';
import { t } from '../../constants/i18n';
import { HOSPITALS, CITIES, Hospital } from '../../constants/mockData';
import { useAuthStore } from '../../store/authStore';

const { width } = Dimensions.get('window');

function ScoreBadge({ score }: { score: number }) {
  const color = getScoreColor(score);
  return (
    <View style={[styles.scoreBadge, { backgroundColor: `${color}22`, borderColor: color }]}>
      <Text style={[styles.scoreText, { color }]}>{score.toFixed(1)}</Text>
    </View>
  );
}

function TrendBadge({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  const map = { up: { icon: '↑', color: Colors.success }, down: { icon: '↓', color: Colors.danger }, stable: { icon: '→', color: Colors.textSecondary } };
  const { icon, color } = map[trend];
  return <Text style={{ color, fontSize: 13, fontWeight: '700' }}>{icon}</Text>;
}

function TypeBadge({ type }: { type: Hospital['type'] }) {
  const map = {
    public: { label: t('publicHospital'), color: Colors.secondary },
    private: { label: t('privateHospital'), color: Colors.warning },
    university: { label: t('university'), color: Colors.purple },
  };
  const { label, color } = map[type];
  return (
    <View style={[styles.typeBadge, { backgroundColor: `${color}22`, borderColor: color }]}>
      <Text style={[styles.typeBadgeText, { color }]}>{label}</Text>
    </View>
  );
}

function HospitalCard({ hospital }: { hospital: Hospital }) {
  const router = useRouter();
  const lang = useAuthStore((s) => s.language);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/hospital/${hospital.id}`)}
      activeOpacity={0.82}
    >
      {/* Avatar */}
      <View style={[styles.avatar, { backgroundColor: `${hospital.imageColor}22`, borderColor: hospital.imageColor }]}>
        <Text style={styles.avatarIcon}>🏥</Text>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.cardTop}>
          <View style={{ flex: 1 }}>
            <Text style={styles.hospitalName} numberOfLines={2}>
              {lang === 'en' ? hospital.nameEn : hospital.name}
            </Text>
            <View style={styles.cardMeta}>
              <Text style={styles.cityText}>📍 {hospital.city}</Text>
              <TypeBadge type={hospital.type} />
            </View>
          </View>
          <View style={styles.scoreCol}>
            <ScoreBadge score={hospital.peaceIndex} />
            <TrendBadge trend={hospital.trending} />
          </View>
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.reviewCount}>
            {hospital.reviewCount} {t('reviews')}
          </Text>
          <Text style={styles.deptCount}>
            {hospital.departments.length} {t('departments')}
          </Text>
        </View>

        {/* Score bar */}
        <View style={styles.scoreBar}>
          <View
            style={[
              styles.scoreBarFill,
              {
                width: `${hospital.peaceIndex * 10}%`,
                backgroundColor: getScoreColor(hospital.peaceIndex),
              },
            ]}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Tümü');
  const [selectedType, setSelectedType] = useState<Hospital['type'] | 'all'>('all');
  const lang = useAuthStore((s) => s.language);
  const role = useAuthStore((s) => s.role);

  const filtered = useMemo(() => {
    return HOSPITALS.filter((h) => {
      const name = lang === 'en' ? h.nameEn : h.name;
      const matchQuery = name.toLowerCase().includes(query.toLowerCase()) ||
        h.city.toLowerCase().includes(query.toLowerCase());
      const matchCity = selectedCity === 'Tümü' || h.city === selectedCity;
      const matchType = selectedType === 'all' || h.type === selectedType;
      return matchQuery && matchCity && matchType;
    });
  }, [query, selectedCity, selectedType, lang]);

  const topRated = useMemo(() => [...HOSPITALS].sort((a, b) => b.peaceIndex - a.peaceIndex).slice(0, 3), []);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>
                  {role === 'editor' ? '👋 Hoş Geldiniz, Editör' : '👁 Ziyaretçi Modu'}
                </Text>
                <Text style={styles.screenTitle}>{t('homeTitle')}</Text>
              </View>
              <View style={styles.headerBadge}>
                <Text style={styles.headerBadgeText}>⚕️</Text>
              </View>
            </View>

            {/* Search bar */}
            <View style={styles.searchBar}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder={t('search')}
                placeholderTextColor={Colors.textMuted}
                value={query}
                onChangeText={setQuery}
              />
              {query.length > 0 && (
                <TouchableOpacity onPress={() => setQuery('')}>
                  <Text style={styles.clearBtn}>✕</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* City filter */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filterRow}
              contentContainerStyle={styles.filterRowContent}
            >
              {CITIES.map((city) => (
                <TouchableOpacity
                  key={city}
                  style={[styles.filterChip, selectedCity === city && styles.filterChipActive]}
                  onPress={() => setSelectedCity(city)}
                >
                  <Text style={[styles.filterChipText, selectedCity === city && styles.filterChipTextActive]}>
                    {city}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Type filter */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filterRow}
              contentContainerStyle={styles.filterRowContent}
            >
              {([
                { key: 'all', label: t('all') },
                { key: 'university', label: t('university') },
                { key: 'public', label: t('publicHospital') },
                { key: 'private', label: t('privateHospital') },
              ] as const).map((item) => (
                <TouchableOpacity
                  key={item.key}
                  style={[styles.filterChip, selectedType === item.key && styles.filterChipActive]}
                  onPress={() => setSelectedType(item.key)}
                >
                  <Text style={[styles.filterChipText, selectedType === item.key && styles.filterChipTextActive]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Top rated horizontal */}
            {!query && selectedCity === 'Tümü' && selectedType === 'all' && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>🏆 {t('topRated')}</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {topRated.map((h) => (
                    <TouchableOpacity
                      key={h.id}
                      style={styles.topCard}
                      activeOpacity={0.82}
                    >
                      <View style={[styles.topCardAvatar, { backgroundColor: `${h.imageColor}22` }]}>
                        <Text style={{ fontSize: 22 }}>🏥</Text>
                      </View>
                      <Text style={styles.topCardName} numberOfLines={2}>
                        {lang === 'en' ? h.nameEn : h.name}
                      </Text>
                      <View style={styles.topCardScore}>
                        <Text style={[styles.topCardScoreText, { color: getScoreColor(h.peaceIndex) }]}>
                          {h.peaceIndex.toFixed(1)}
                        </Text>
                      </View>
                      <Text style={styles.topCardCity}>{h.city}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}

            <Text style={styles.sectionTitle}>
              🏥 {t('all')} ({filtered.length})
            </Text>
          </View>
        }
        renderItem={({ item }) => <HospitalCard hospital={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>{t('noData')}</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 12,
  },
  greeting: { color: Colors.textSecondary, fontSize: 13, marginBottom: 2 },
  screenTitle: { color: Colors.textPrimary, fontSize: 22, fontWeight: '800' },
  headerBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryGlow,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBadgeText: { fontSize: 20 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: 8,
  },
  searchIcon: { fontSize: 16 },
  searchInput: { flex: 1, color: Colors.textPrimary, fontSize: 14 },
  clearBtn: { color: Colors.textMuted, fontSize: 16 },
  filterRow: { marginBottom: 8 },
  filterRowContent: { gap: 8, paddingRight: 8 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  filterChipActive: {
    backgroundColor: Colors.primaryGlow,
    borderColor: Colors.primary,
  },
  filterChipText: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },
  filterChipTextActive: { color: Colors.primary },
  section: { marginBottom: 16 },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 8,
  },
  // Top rated cards
  topCard: {
    width: 140,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 14,
    padding: 14,
    marginRight: 12,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  topCardAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  topCardName: { color: Colors.textPrimary, fontSize: 12, fontWeight: '700', marginBottom: 8, lineHeight: 16 },
  topCardScore: { marginBottom: 4 },
  topCardScoreText: { fontSize: 22, fontWeight: '800' },
  topCardCity: { color: Colors.textMuted, fontSize: 11 },
  // Hospital cards
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarIcon: { fontSize: 22 },
  cardBody: { flex: 1, gap: 8 },
  cardTop: { flexDirection: 'row', gap: 8 },
  hospitalName: { color: Colors.textPrimary, fontSize: 14, fontWeight: '700', marginBottom: 4, lineHeight: 20 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  cityText: { color: Colors.textMuted, fontSize: 12 },
  scoreCol: { alignItems: 'center', gap: 4, flexShrink: 0 },
  scoreBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  scoreText: { fontSize: 16, fontWeight: '800' },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  typeBadgeText: { fontSize: 10, fontWeight: '700' },
  cardFooter: { flexDirection: 'row', gap: 16 },
  reviewCount: { color: Colors.textMuted, fontSize: 12 },
  deptCount: { color: Colors.textMuted, fontSize: 12 },
  scoreBar: {
    height: 4,
    backgroundColor: Colors.surfaceBorder,
    borderRadius: 2,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  emptyState: { alignItems: 'center', paddingTop: 60, gap: 12 },
  emptyIcon: { fontSize: 40 },
  emptyText: { color: Colors.textSecondary, fontSize: 15 },
});
