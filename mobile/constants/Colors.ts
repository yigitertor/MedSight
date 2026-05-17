// MedSight Color Palette — Dark Medical Theme
export const Colors = {
  // Backgrounds
  background: '#0A0E1A',
  surface: '#111827',
  surfaceElevated: '#1A2236',
  surfaceBorder: '#1E2D4A',

  // Brand
  primary: '#00D4AA',       // Electric teal
  primaryDark: '#00A882',
  primaryGlow: 'rgba(0, 212, 170, 0.15)',
  secondary: '#3B82F6',     // Medical blue
  secondaryGlow: 'rgba(59, 130, 246, 0.15)',

  // Accents
  danger: '#FF4757',
  dangerGlow: 'rgba(255, 71, 87, 0.15)',
  warning: '#FFA502',
  warningGlow: 'rgba(255, 165, 2, 0.15)',
  success: '#2ED573',
  successGlow: 'rgba(46, 213, 115, 0.15)',
  purple: '#A855F7',
  purpleGlow: 'rgba(168, 85, 247, 0.15)',

  // Text
  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  textMuted: '#475569',
  textInverse: '#0A0E1A',

  // Gradients (used with LinearGradient)
  gradientPrimary: ['#00D4AA', '#0EA5E9'],
  gradientCard: ['#111827', '#1A2236'],
  gradientHero: ['#0A0E1A', '#0F1E35'],

  // Score colors
  scoreExcellent: '#2ED573',   // 8-10
  scoreGood: '#00D4AA',        // 6-8
  scoreMedium: '#FFA502',      // 4-6
  scorePoor: '#FF4757',        // 0-4

  // Misc
  divider: 'rgba(255,255,255,0.07)',
  overlay: 'rgba(10, 14, 26, 0.85)',
  white: '#FFFFFF',
  transparent: 'transparent',
};

export type ColorKey = keyof typeof Colors;

export function getScoreColor(score: number): string {
  if (score >= 8) return Colors.scoreExcellent;
  if (score >= 6) return Colors.scoreGood;
  if (score >= 4) return Colors.scoreMedium;
  return Colors.scorePoor;
}
