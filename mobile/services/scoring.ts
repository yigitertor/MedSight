// Time-Decay Scoring Algorithm for MedSight
import { Review } from '../constants/mockData';

/**
 * Calculates weighted Peace Index score using time-decay algorithm.
 * - Reviews < 6 months old: 100% weight
 * - Reviews 6-12 months: 70% weight
 * - Reviews 1-2 years: 40% weight
 * - Reviews 2-3 years: 10% weight
 * - Reviews > 3 years: excluded
 */
export function calculatePeaceIndex(reviews: Review[]): number {
  const now = new Date();
  let weightedSum = 0;
  let totalWeight = 0;

  for (const review of reviews) {
    if (review.status !== 'published') continue;

    const reviewDate = new Date(review.createdAt);
    const monthsDiff = (now.getTime() - reviewDate.getTime()) / (1000 * 60 * 60 * 24 * 30);

    let weight: number;
    if (monthsDiff < 6) {
      weight = 1.0;
    } else if (monthsDiff < 12) {
      weight = 0.7;
    } else if (monthsDiff < 24) {
      weight = 0.4;
    } else if (monthsDiff < 36) {
      weight = 0.1;
    } else {
      continue; // Archived — exclude from score
    }

    weightedSum += review.totalScore * weight;
    totalWeight += weight;
  }

  if (totalWeight === 0) return 0;
  return Math.round((weightedSum / totalWeight) * 10) / 10;
}

/**
 * Determines trending direction based on recent vs older reviews
 */
export function getTrend(reviews: Review[]): 'up' | 'down' | 'stable' {
  const published = reviews.filter(r => r.status === 'published');
  if (published.length < 4) return 'stable';

  const sorted = [...published].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const recentAvg = sorted.slice(0, 2).reduce((s, r) => s + r.totalScore, 0) / 2;
  const olderAvg = sorted.slice(2, 4).reduce((s, r) => s + r.totalScore, 0) / 2;

  const diff = recentAvg - olderAvg;
  if (diff > 0.5) return 'up';
  if (diff < -0.5) return 'down';
  return 'stable';
}

/**
 * Format score for display
 */
export function formatScore(score: number): string {
  return score.toFixed(1);
}

/**
 * Returns emoji + label for score range
 */
export function getScoreLabel(score: number, lang: 'tr' | 'en' = 'tr'): string {
  if (lang === 'tr') {
    if (score >= 8) return 'Mükemmel';
    if (score >= 6) return 'İyi';
    if (score >= 4) return 'Orta';
    return 'Kötü';
  } else {
    if (score >= 8) return 'Excellent';
    if (score >= 6) return 'Good';
    if (score >= 4) return 'Moderate';
    return 'Poor';
  }
}
