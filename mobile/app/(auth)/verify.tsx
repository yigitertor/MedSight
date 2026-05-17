// OCR Verification flow (simulated) for MedSight
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  ScrollView,
  TextInput,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { t } from '../../constants/i18n';
import { useAuthStore } from '../../store/authStore';
import { BRANCHES } from '../../constants/mockData';

const { width } = Dimensions.get('window');

type VerifyStep = 'intro' | 'scanning' | 'confirm' | 'processing' | 'done';

const TITLES_TR = ['Uzman Doktor', 'Asistan Doktor', 'Hemşire', 'Pratisyen Hekim', 'Uzman', 'Başasistan'];

export default function VerifyScreen() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const [step, setStep] = useState<VerifyStep>('intro');
  const [institution, setInstitution] = useState('');
  const [branch, setBranch] = useState('');
  const [title, setTitle] = useState('');
  const [selectedBranchId, setSelectedBranchId] = useState('');

  const scanLine = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const successScale = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, [step]);

  const startScan = () => {
    setStep('scanning');
    // Animate scan line
    const scanAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(scanLine, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(scanLine, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ])
    );
    scanAnimation.start();

    // Auto-advance after 3s
    setTimeout(() => {
      scanAnimation.stop();
      // Simulate OCR extraction with mock data
      setInstitution('Hacettepe Üniversitesi Hastanesi');
      setBranch('Kardiyoloji');
      setSelectedBranchId('cardiology');
      setTitle('Uzman Doktor');
      setStep('confirm');
    }, 3000);
  };

  const handleConfirm = () => {
    setStep('processing');
    Animated.timing(progressAnim, { toValue: 1, duration: 2000, useNativeDriver: false }).start(() => {
      // Hash the identity (simulated)
      const fakeHash = `hash_${Math.random().toString(36).substr(2, 12)}`;
      login(fakeHash, institution, branch, title);
      setStep('done');
      Animated.spring(successScale, { toValue: 1, useNativeDriver: true, tension: 60, friction: 6 }).start();
      setTimeout(() => router.replace('/(tabs)'), 1800);
    });
  };

  const scanLineInterpolated = scanLine.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => (step === 'intro' ? router.back() : setStep('intro'))}>
        <Text style={styles.backBtnText}>← {t('back')}</Text>
      </TouchableOpacity>

      {/* INTRO STEP */}
      {step === 'intro' && (
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <View style={styles.header}>
            <View style={[styles.iconBadge, { backgroundColor: Colors.primaryGlow }]}>
              <Text style={styles.stepIcon}>🆔</Text>
            </View>
            <Text style={styles.title}>{t('verifyTitle')}</Text>
            <Text style={styles.subtitle}>{t('verifyDesc')}</Text>
          </View>

          <View style={styles.stepsCard}>
            {[
              { icon: '📸', title: 'Kimlik Kartınızı Tarayın', desc: 'Kamera ile hastane kimliğinizi çerçeve içine alın' },
              { icon: '🤖', title: 'AI Veri Çıkarımı', desc: 'Kurum, Branş ve Unvan bilgileri milisaniyeler içinde çıkarılır' },
              { icon: '🗑', title: 'Fotoğraf Anında Silinir', desc: 'Görüntü RAM\'den silinir, hiçbir zaman sunucuya gönderilmez' },
              { icon: '🔐', title: 'Kimlik Hash\'e Dönüştürülür', desc: 'Siz artık anonim bir editörsünüz' },
            ].map((item, i) => (
              <View key={i} style={styles.stepRow}>
                <View style={styles.stepNum}>
                  <Text style={styles.stepNumText}>{i + 1}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>{item.icon} {item.title}</Text>
                  <Text style={styles.stepDesc}>{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={startScan} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>📷 {t('scanCard')}</Text>
          </TouchableOpacity>
        </Animated.View>
      )}

      {/* SCANNING STEP */}
      {step === 'scanning' && (
        <View style={styles.content}>
          <Text style={styles.title}>{t('processing')}</Text>
          <Text style={[styles.subtitle, { marginBottom: 32 }]}>Kimlik kartınızı çerçeve içinde tutun...</Text>

          <View style={styles.scanFrame}>
            {/* Corners */}
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
            {/* Mock card */}
            <View style={styles.mockCard}>
              <Text style={styles.mockCardText}>⚕️</Text>
              <Text style={styles.mockCardName}>Dr. ████████</Text>
              <Text style={styles.mockCardInst}>████████████████████</Text>
              <Text style={styles.mockCardBranch}>████████████</Text>
            </View>
            {/* Scan line */}
            <Animated.View
              style={[
                styles.scanLineAnim,
                { transform: [{ translateY: scanLineInterpolated }] },
              ]}
            />
          </View>

          <View style={styles.scanningBadge}>
            <View style={styles.pulsingDot} />
            <Text style={styles.scanningText}>OCR İşleniyor...</Text>
          </View>
        </View>
      )}

      {/* CONFIRM STEP */}
      {step === 'confirm' && (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>✅ Veri Çıkarıldı</Text>
          <Text style={[styles.subtitle, { marginBottom: 24 }]}>
            Bilgileri kontrol edip doğrulayın
          </Text>

          <View style={styles.card}>
            <View style={styles.extractedRow}>
              <Text style={styles.extractedLabel}>{t('institution')}</Text>
              <TextInput
                style={styles.extractedInput}
                value={institution}
                onChangeText={setInstitution}
                placeholderTextColor={Colors.textMuted}
              />
            </View>
            <View style={styles.divider} />
            <View style={styles.extractedRow}>
              <Text style={styles.extractedLabel}>{t('branch')}</Text>
              <TextInput
                style={styles.extractedInput}
                value={branch}
                onChangeText={setBranch}
                placeholderTextColor={Colors.textMuted}
              />
            </View>
            <View style={styles.divider} />
            <View style={styles.extractedRow}>
              <Text style={styles.extractedLabel}>{t('title')}</Text>
              <TextInput
                style={styles.extractedInput}
                value={title}
                onChangeText={setTitle}
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>

          <View style={styles.destroyBadge}>
            <Text style={styles.destroyIcon}>🗑</Text>
            <Text style={styles.destroyText}>
              Fotoğrafınız bu adımda zaten silindi. Sunucularda hiçbir görüntü bulunmamaktadır.
            </Text>
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={handleConfirm} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>🔐 {t('confirmData')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.ghostBtn} onPress={() => setStep('intro')}>
            <Text style={styles.ghostBtnText}>{t('retake')}</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {/* PROCESSING STEP */}
      {step === 'processing' && (
        <View style={[styles.content, styles.center]}>
          <Text style={styles.processIcon}>🔐</Text>
          <Text style={styles.title}>{t('verifyDestroy')}</Text>
          <View style={styles.progressBar}>
            <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
          </View>
        </View>
      )}

      {/* DONE STEP */}
      {step === 'done' && (
        <View style={[styles.content, styles.center]}>
          <Animated.View style={[styles.successBadge, { transform: [{ scale: successScale }] }]}>
            <Text style={styles.successIcon}>✅</Text>
          </Animated.View>
          <Text style={styles.successTitle}>{t('verifyComplete')}</Text>
          <Text style={styles.successDesc}>{t('verifyCompleteDesc')}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  backBtn: { padding: 20, paddingBottom: 0 },
  backBtnText: { color: Colors.primary, fontSize: 15, fontWeight: '600' },
  content: {
    flex: 1,
    padding: 24,
    paddingTop: 16,
  },
  center: { alignItems: 'center', justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 28 },
  iconBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  stepIcon: { fontSize: 32 },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  stepsCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    padding: 20,
    gap: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  stepRow: { flexDirection: 'row', gap: 12 },
  stepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  stepNumText: { color: Colors.textInverse, fontSize: 12, fontWeight: '800' },
  stepContent: { flex: 1 },
  stepTitle: { color: Colors.textPrimary, fontSize: 13, fontWeight: '700', marginBottom: 2 },
  stepDesc: { color: Colors.textSecondary, fontSize: 12, lineHeight: 18 },
  primaryBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 12,
  },
  primaryBtnText: { color: Colors.textInverse, fontSize: 16, fontWeight: '700' },
  ghostBtn: { paddingVertical: 12, alignItems: 'center' },
  ghostBtnText: { color: Colors.textSecondary, fontSize: 14 },
  // Scan frame
  scanFrame: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    backgroundColor: Colors.surfaceElevated,
    overflow: 'hidden',
    alignSelf: 'center',
    marginBottom: 24,
    position: 'relative',
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  corner: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderColor: Colors.primary,
    zIndex: 10,
  },
  cornerTL: { top: 12, left: 12, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 4 },
  cornerTR: { top: 12, right: 12, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 4 },
  cornerBL: { bottom: 12, left: 12, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 4 },
  cornerBR: { bottom: 12, right: 12, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 4 },
  mockCard: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -80 }, { translateY: -50 }],
    width: 160,
    height: 100,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    padding: 12,
    gap: 4,
  },
  mockCardText: { fontSize: 20 },
  mockCardName: { color: Colors.textSecondary, fontSize: 11, fontWeight: '700' },
  mockCardInst: { color: Colors.textMuted, fontSize: 9, backgroundColor: Colors.surfaceBorder, borderRadius: 2, padding: 2 },
  mockCardBranch: { color: Colors.textMuted, fontSize: 9, backgroundColor: Colors.surfaceBorder, borderRadius: 2, padding: 2, width: 80 },
  scanLineAnim: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
    opacity: 0.9,
  },
  scanningBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pulsingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  scanningText: { color: Colors.primary, fontSize: 14, fontWeight: '600' },
  // Confirm
  card: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    marginBottom: 16,
    overflow: 'hidden',
  },
  extractedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  extractedLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    width: 70,
  },
  extractedInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  divider: { height: 1, backgroundColor: Colors.divider, marginHorizontal: 16 },
  destroyBadge: {
    flexDirection: 'row',
    backgroundColor: Colors.successGlow,
    borderRadius: 12,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.success,
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  destroyIcon: { fontSize: 16 },
  destroyText: { flex: 1, color: Colors.success, fontSize: 12, lineHeight: 18 },
  // Processing
  processIcon: { fontSize: 48, marginBottom: 20 },
  progressBar: {
    width: '80%',
    height: 6,
    backgroundColor: Colors.surfaceBorder,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 20,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  // Done
  successBadge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.successGlow,
    borderWidth: 2,
    borderColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successIcon: { fontSize: 44 },
  successTitle: { fontSize: 22, fontWeight: '800', color: Colors.success, marginBottom: 10, textAlign: 'center' },
  successDesc: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22, paddingHorizontal: 20 },
});
