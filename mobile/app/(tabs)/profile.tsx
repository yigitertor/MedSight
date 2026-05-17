// Profile screen for MedSight
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { t, Language } from '../../constants/i18n';
import { useAuthStore } from '../../store/authStore';

function SettingRow({
  icon,
  label,
  right,
  onPress,
  danger = false,
}: {
  icon: string;
  label: string;
  right?: React.ReactNode;
  onPress?: () => void;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <Text style={styles.settingIcon}>{icon}</Text>
      <Text style={[styles.settingLabel, danger && { color: Colors.danger }]}>{label}</Text>
      <View style={styles.settingRight}>{right ?? <Text style={styles.settingArrow}>›</Text>}</View>
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const role = useAuthStore((s) => s.role);
  const institution = useAuthStore((s) => s.institution);
  const branch = useAuthStore((s) => s.branch);
  const title = useAuthStore((s) => s.title);
  const hashedIdentity = useAuthStore((s) => s.hashedIdentity);
  const language = useAuthStore((s) => s.language);
  const setLanguage = useAuthStore((s) => s.setLanguage);
  const logout = useAuthStore((s) => s.logout);
  const reviewCount = useAuthStore((s) => s.reviewCount);
  const [notifEnabled, setNotifEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      t('logout'),
      language === 'tr' ? 'Çıkış yapmak istediğinize emin misiniz?' : 'Are you sure you want to log out?',
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('logout'),
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/(auth)/welcome');
          },
        },
      ]
    );
  };

  const toggleLanguage = () => {
    const newLang: Language = language === 'tr' ? 'en' : 'tr';
    setLanguage(newLang);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile hero */}
        <View style={styles.hero}>
          <View style={[
            styles.avatar,
            role === 'editor'
              ? { borderColor: Colors.primary, backgroundColor: Colors.primaryGlow }
              : { borderColor: Colors.textMuted, backgroundColor: Colors.surfaceElevated },
          ]}>
            <Text style={styles.avatarIcon}>{role === 'editor' ? '👨‍⚕️' : '👁'}</Text>
          </View>

          <View style={[
            styles.roleBadge,
            { backgroundColor: role === 'editor' ? Colors.primaryGlow : Colors.surfaceElevated,
              borderColor: role === 'editor' ? Colors.primary : Colors.surfaceBorder },
          ]}>
            <Text style={[styles.roleText, { color: role === 'editor' ? Colors.primary : Colors.textSecondary }]}>
              {role === 'editor' ? `✓ ${t('verifiedEditor')}` : t('visitor')}
            </Text>
          </View>
        </View>

        {/* Editor info */}
        {role === 'editor' && (
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>{t('institution')}</Text>
              <Text style={styles.infoValue} numberOfLines={1}>{institution}</Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>{t('branch')}</Text>
              <Text style={styles.infoValue}>{branch}</Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>{t('title')}</Text>
              <Text style={styles.infoValue}>{title}</Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>{t('anonymousId')}</Text>
              <Text style={[styles.infoValue, { fontFamily: 'monospace', fontSize: 11 }]} numberOfLines={1}>
                {hashedIdentity?.substring(0, 16)}...
              </Text>
            </View>
          </View>
        )}

        {/* Visitor — verify prompt */}
        {role !== 'editor' && (
          <TouchableOpacity
            style={styles.verifyBanner}
            onPress={() => router.push('/(auth)/verify')}
            activeOpacity={0.85}
          >
            <Text style={styles.verifyBannerIcon}>🔐</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.verifyBannerTitle}>{t('verifyNow')}</Text>
              <Text style={styles.verifyBannerDesc}>Değerlendirme yapabilmek için kimliğinizi doğrulayın</Text>
            </View>
            <Text style={{ color: Colors.primary, fontSize: 18 }}>›</Text>
          </TouchableOpacity>
        )}

        {/* Stats */}
        {role === 'editor' && (
          <View style={styles.statsCard}>
            <Text style={styles.sectionTitle}>{t('myStats')}</Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNum}>{reviewCount + 3}</Text>
                <Text style={styles.statLabel}>{t('totalReviews')}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={[styles.statNum, { color: Colors.success }]}>2</Text>
                <Text style={styles.statLabel}>{t('publishedReviews')}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={[styles.statNum, { color: Colors.warning }]}>{reviewCount + 1}</Text>
                <Text style={styles.statLabel}>{t('pendingReviews')}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Settings */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{t('settings')}</Text>

          <SettingRow
            icon="🌐"
            label={`${t('language')}: ${language === 'tr' ? 'Türkçe' : 'English'}`}
            onPress={toggleLanguage}
            right={
              <View style={[styles.langToggle, { backgroundColor: language === 'en' ? Colors.primaryGlow : Colors.surfaceBorder }]}>
                <Text style={{ color: language === 'en' ? Colors.primary : Colors.textMuted, fontSize: 11, fontWeight: '700' }}>
                  {language === 'tr' ? 'TR → EN' : 'EN → TR'}
                </Text>
              </View>
            }
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="🔔"
            label={t('notifications')}
            right={
              <Switch
                value={notifEnabled}
                onValueChange={setNotifEnabled}
                trackColor={{ false: Colors.surfaceBorder, true: Colors.primary }}
                thumbColor={Colors.white}
              />
            }
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="🔒"
            label={t('privacyPolicy')}
            onPress={() => {}}
          />
        </View>

        {/* Danger zone */}
        <View style={styles.sectionCard}>
          <SettingRow
            icon="🚪"
            label={t('logout')}
            onPress={handleLogout}
            danger
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="🗑"
            label={t('deleteAccount')}
            onPress={() => Alert.alert('Dikkat', 'Bu işlem geri alınamaz.')}
            danger
          />
        </View>

        {/* Version */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>MedSight v1.0.0</Text>
          <Text style={styles.footerText}>Zero-Knowledge Privacy Architecture</Text>
          <Text style={styles.footerBrand}>⚕️ For Healthcare Professionals</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 40 },
  hero: { alignItems: 'center', paddingVertical: 24, gap: 12 },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarIcon: { fontSize: 36 },
  roleBadge: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 99,
    borderWidth: 1,
  },
  roleText: { fontSize: 13, fontWeight: '700' },
  infoCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    overflow: 'hidden',
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 13 },
  infoLabel: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },
  infoValue: { color: Colors.textPrimary, fontSize: 13, fontWeight: '700', maxWidth: '60%', textAlign: 'right' },
  infoDivider: { height: 1, backgroundColor: Colors.divider, marginHorizontal: 16 },
  verifyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryGlow,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginBottom: 14,
    gap: 12,
  },
  verifyBannerIcon: { fontSize: 28 },
  verifyBannerTitle: { color: Colors.primary, fontSize: 14, fontWeight: '800', marginBottom: 2 },
  verifyBannerDesc: { color: Colors.textSecondary, fontSize: 12 },
  statsCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: 12,
  },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statItem: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 24, fontWeight: '800', color: Colors.textPrimary },
  statLabel: { color: Colors.textMuted, fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, height: 32, backgroundColor: Colors.divider },
  sectionCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    overflow: 'hidden',
    padding: 4,
  },
  sectionTitle: { color: Colors.textSecondary, fontSize: 11, fontWeight: '700', letterSpacing: 1, paddingHorizontal: 12, paddingTop: 8, paddingBottom: 4, textTransform: 'uppercase' },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    gap: 12,
  },
  settingIcon: { fontSize: 18, width: 28 },
  settingLabel: { flex: 1, color: Colors.textPrimary, fontSize: 14, fontWeight: '600' },
  settingRight: { flexShrink: 0 },
  settingArrow: { color: Colors.textMuted, fontSize: 20 },
  rowDivider: { height: 1, backgroundColor: Colors.divider, marginHorizontal: 12 },
  langToggle: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  footer: { alignItems: 'center', gap: 4, marginTop: 8, paddingVertical: 16 },
  footerText: { color: Colors.textMuted, fontSize: 11 },
  footerBrand: { color: Colors.textMuted, fontSize: 12, marginTop: 4 },
});
