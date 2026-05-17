// Dynamic Survey screen for MedSight
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { Colors, getScoreColor } from '../../constants/Colors';
import { t } from '../../constants/i18n';
import { SURVEY_SCHEMAS, BranchSchema } from '../../constants/surveySchemas';
import { HOSPITALS } from '../../constants/mockData';
import { useAuthStore } from '../../store/authStore';

const { width } = Dimensions.get('window');

type SurveyStep = 'select' | 'questions' | 'done';

function SliderQuestion({
  question,
  value,
  onChange,
  lang,
}: {
  question: any;
  value: number;
  onChange: (v: number) => void;
  lang: 'tr' | 'en';
}) {
  const color = getScoreColor(value);
  const sliderWidth = width - 80;
  const thumbPos = ((value - 0) / 10) * sliderWidth;

  const scoreLabels: Record<number, { tr: string; en: string }> = {
    0: { tr: 'Çok Kötü', en: 'Very Poor' },
    2: { tr: 'Kötü', en: 'Poor' },
    4: { tr: 'Orta', en: 'Moderate' },
    6: { tr: 'İyi', en: 'Good' },
    8: { tr: 'Çok İyi', en: 'Very Good' },
    10: { tr: 'Mükemmel', en: 'Excellent' },
  };

  const getLabel = () => {
    const key = Math.round(value / 2) * 2;
    const nearest = scoreLabels[key] ?? scoreLabels[0];
    return lang === 'tr' ? nearest.tr : nearest.en;
  };

  const steps = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <View style={sliderStyles.container}>
      <Text style={sliderStyles.questionText}>
        {lang === 'tr' ? question.text : question.textEn}
      </Text>

      <View style={sliderStyles.scoreDisplay}>
        <Text style={[sliderStyles.scoreNum, { color }]}>{value}</Text>
        <Text style={[sliderStyles.scoreLabel, { color }]}>{getLabel()}</Text>
      </View>

      {/* Custom step slider */}
      <View style={sliderStyles.stepsRow}>
        {steps.map((step) => (
          <TouchableOpacity
            key={step}
            style={[
              sliderStyles.stepBtn,
              step <= value && { backgroundColor: getScoreColor(step) },
              step === value && sliderStyles.stepBtnActive,
            ]}
            onPress={() => onChange(step)}
          />
        ))}
      </View>

      <View style={sliderStyles.labelsRow}>
        <Text style={sliderStyles.minLabel}>0</Text>
        <Text style={sliderStyles.maxLabel}>10</Text>
      </View>
    </View>
  );
}

const sliderStyles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    marginBottom: 12,
  },
  questionText: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
    marginBottom: 16,
  },
  scoreDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 16,
  },
  scoreNum: { fontSize: 36, fontWeight: '800' },
  scoreLabel: { fontSize: 14, fontWeight: '600' },
  stepsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  stepBtn: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surfaceBorder,
  },
  stepBtnActive: {
    transform: [{ scaleY: 1.5 }],
    borderRadius: 4,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  minLabel: { color: Colors.textMuted, fontSize: 11 },
  maxLabel: { color: Colors.textMuted, fontSize: 11 },
});

export default function SurveyScreen() {
  const [step, setStep] = useState<SurveyStep>('select');
  const [selectedSchema, setSelectedSchema] = useState<BranchSchema | null>(null);
  const [selectedHospitalId, setSelectedHospitalId] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const lang = useAuthStore((s) => s.language);
  const role = useAuthStore((s) => s.role);
  const incrementReview = useAuthStore((s) => s.incrementReview);

  const fadeAnim = useRef(new Animated.Value(1)).current;

  const handleSelectBranch = (schema: BranchSchema) => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      setSelectedSchema(schema);
      // Init answers
      const init: Record<string, number> = {};
      schema.questions.forEach((q) => (init[q.id] = 5));
      setAnswers(init);
      setStep('questions');
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    });
  };

  const handleSubmit = () => {
    if (!selectedHospitalId) {
      Alert.alert('Uyarı', 'Lütfen bir hastane seçin.');
      return;
    }
    incrementReview();
    setStep('done');
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const totalScore = selectedSchema
    ? (() => {
        let sum = 0, wSum = 0;
        selectedSchema.questions.forEach((q) => {
          const v = answers[q.id] ?? 5;
          sum += v * q.weight;
          wSum += q.weight;
        });
        return wSum > 0 ? Math.round((sum / wSum) * 10) / 10 : 0;
      })()
    : 0;

  // Visitor guard
  if (role !== 'editor') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.guard}>
          <Text style={styles.guardIcon}>🔒</Text>
          <Text style={styles.guardTitle}>Editör Girişi Gerekli</Text>
          <Text style={styles.guardDesc}>
            Değerlendirme yapabilmek için kimliğinizi doğrulamanız gerekiyor.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        {/* SELECT BRANCH */}
        {step === 'select' && (
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.screenTitle}>📝 {t('surveyTitle')}</Text>
            <Text style={styles.screenSubtitle}>{t('selectBranch')}</Text>

            {/* Hospital selector */}
            <View style={styles.sectionCard}>
              <Text style={styles.sectionLabel}>🏥 {t('selectHospital')}</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={{ flexDirection: 'row', gap: 8, paddingRight: 8 }}>
                  {HOSPITALS.map((h) => (
                    <TouchableOpacity
                      key={h.id}
                      style={[
                        styles.hospitalChip,
                        selectedHospitalId === h.id && styles.hospitalChipActive,
                      ]}
                      onPress={() => setSelectedHospitalId(h.id)}
                    >
                      <Text style={[
                        styles.hospitalChipText,
                        selectedHospitalId === h.id && { color: Colors.primary },
                      ]} numberOfLines={2}>
                        {lang === 'tr' ? h.name : h.nameEn}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            <Text style={[styles.sectionLabel, { marginBottom: 12 }]}>🔬 {t('selectBranch')}</Text>
            <View style={styles.branchGrid}>
              {SURVEY_SCHEMAS.map((schema) => (
                <TouchableOpacity
                  key={schema.branchId}
                  style={styles.branchCard}
                  onPress={() => handleSelectBranch(schema)}
                  activeOpacity={0.82}
                >
                  <Text style={styles.branchIcon}>{schema.icon}</Text>
                  <Text style={styles.branchName}>
                    {lang === 'tr' ? schema.branchName : schema.branchNameEn}
                  </Text>
                  <Text style={styles.branchArrow}>→</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

        {/* QUESTIONS */}
        {step === 'questions' && selectedSchema && (
          <ScrollView contentContainerStyle={styles.content}>
            <TouchableOpacity onPress={() => setStep('select')}>
              <Text style={styles.backLink}>← {t('back')}</Text>
            </TouchableOpacity>

            <View style={styles.surveyHeader}>
              <Text style={styles.branchIconLg}>{selectedSchema.icon}</Text>
              <View>
                <Text style={styles.screenTitle}>
                  {lang === 'tr' ? selectedSchema.branchName : selectedSchema.branchNameEn}
                </Text>
                <Text style={styles.screenSubtitle}>{selectedSchema.questions.length} soru</Text>
              </View>
            </View>

            {/* Live score */}
            <View style={[styles.liveScore, { borderColor: getScoreColor(totalScore) }]}>
              <Text style={styles.liveScoreLabel}>Anlık Skor</Text>
              <Text style={[styles.liveScoreNum, { color: getScoreColor(totalScore) }]}>
                {totalScore.toFixed(1)}
              </Text>
            </View>

            {/* Questions */}
            {selectedSchema.questions.map((q) => (
              <SliderQuestion
                key={q.id}
                question={q}
                value={answers[q.id] ?? 5}
                onChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                lang={lang}
              />
            ))}

            {/* Tags */}
            <View style={styles.tagsSection}>
              <Text style={styles.sectionLabel}>🏷 {t('addTags')}</Text>
              <View style={styles.tagsWrap}>
                {selectedSchema.availableTags.map((tag) => (
                  <TouchableOpacity
                    key={tag}
                    style={[styles.tagChip, selectedTags.includes(tag) && styles.tagChipActive]}
                    onPress={() => toggleTag(tag)}
                  >
                    <Text style={[styles.tagChipText, selectedTags.includes(tag) && { color: Colors.primary }]}>
                      {tag}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Comment */}
            <View style={styles.commentSection}>
              <Text style={styles.sectionLabel}>💬 {t('addComment')}</Text>
              <View style={styles.nlpNote}>
                <Text style={styles.nlpIcon}>🤖</Text>
                <Text style={styles.nlpText}>{t('nlpNote')}</Text>
              </View>
              <TextInput
                style={styles.commentInput}
                value={comment}
                onChangeText={setComment}
                placeholder={t('commentPlaceholder')}
                placeholderTextColor={Colors.textMuted}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.85}>
              <Text style={styles.submitBtnText}>✅ {t('submitReview')}</Text>
            </TouchableOpacity>
          </ScrollView>
        )}

        {/* DONE */}
        {step === 'done' && (
          <View style={[styles.content, styles.center]}>
            <View style={styles.doneIcon}>
              <Text style={{ fontSize: 48 }}>📋</Text>
            </View>
            <Text style={styles.doneTitle}>{t('submitPending')}</Text>
            <Text style={styles.doneDesc}>{t('submitSuccess')}</Text>

            <View style={styles.doneStatus}>
              <View style={[styles.statusDot, { backgroundColor: Colors.warning }]} />
              <Text style={{ color: Colors.warning, fontSize: 13, fontWeight: '700' }}>
                {t('pending')}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.submitBtn}
              onPress={() => {
                setStep('select');
                setSelectedSchema(null);
                setAnswers({});
                setSelectedTags([]);
                setComment('');
                setSelectedHospitalId('');
              }}
            >
              <Text style={styles.submitBtnText}>+ Yeni Değerlendirme</Text>
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 20, paddingBottom: 40 },
  center: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  screenTitle: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  screenSubtitle: { fontSize: 14, color: Colors.textSecondary, marginBottom: 20 },
  backLink: { color: Colors.primary, fontSize: 15, fontWeight: '600', marginBottom: 16 },
  guard: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16 },
  guardIcon: { fontSize: 56 },
  guardTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center' },
  guardDesc: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22 },
  sectionCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: 12,
  },
  sectionLabel: { color: Colors.textSecondary, fontSize: 13, fontWeight: '700', marginBottom: 4 },
  hospitalChip: {
    maxWidth: 160,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  hospitalChipActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryGlow },
  hospitalChipText: { color: Colors.textSecondary, fontSize: 12, fontWeight: '600' },
  branchGrid: { gap: 10 },
  branchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    gap: 14,
  },
  branchIcon: { fontSize: 24, width: 36 },
  branchName: { flex: 1, color: Colors.textPrimary, fontSize: 15, fontWeight: '700' },
  branchArrow: { color: Colors.textMuted, fontSize: 18 },
  surveyHeader: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 16 },
  branchIconLg: { fontSize: 36 },
  liveScore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 2,
    marginBottom: 16,
  },
  liveScoreLabel: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },
  liveScoreNum: { fontSize: 28, fontWeight: '800' },
  tagsSection: { marginTop: 8, marginBottom: 16 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  tagChipActive: { backgroundColor: Colors.primaryGlow, borderColor: Colors.primary },
  tagChipText: { color: Colors.textSecondary, fontSize: 12, fontWeight: '600' },
  commentSection: { marginBottom: 20 },
  nlpNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.secondaryGlow,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  nlpIcon: { fontSize: 14 },
  nlpText: { flex: 1, color: Colors.secondary, fontSize: 12 },
  commentInput: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    padding: 14,
    color: Colors.textPrimary,
    fontSize: 14,
    minHeight: 100,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
    marginTop: 4,
  },
  submitBtnText: { color: Colors.textInverse, fontSize: 16, fontWeight: '700' },
  doneIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.warningGlow,
    borderWidth: 2,
    borderColor: Colors.warning,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  doneTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center', marginBottom: 8 },
  doneDesc: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', marginBottom: 20, lineHeight: 22 },
  doneStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.warningGlow,
    borderRadius: 99,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.warning,
    marginBottom: 32,
  },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
});
