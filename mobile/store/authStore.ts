// Zustand global auth store for MedSight
import { create } from 'zustand';
import { Language } from '../constants/i18n';

export type UserRole = 'visitor' | 'editor';

export interface AuthState {
  isAuthenticated: boolean;
  role: UserRole;
  hashedIdentity: string | null;
  institution: string | null;
  branch: string | null;
  title: string | null;
  language: Language;
  reviewCount: number;
  publishedCount: number;
  pendingCount: number;

  // Actions
  login: (hashedIdentity: string, institution: string, branch: string, title: string) => void;
  continueAsVisitor: () => void;
  logout: () => void;
  setLanguage: (lang: Language) => void;
  incrementReview: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  role: 'visitor',
  hashedIdentity: null,
  institution: null,
  branch: null,
  title: null,
  language: 'tr',
  reviewCount: 0,
  publishedCount: 0,
  pendingCount: 0,

  login: (hashedIdentity, institution, branch, title) =>
    set({
      isAuthenticated: true,
      role: 'editor',
      hashedIdentity,
      institution,
      branch,
      title,
    }),

  continueAsVisitor: () =>
    set({
      isAuthenticated: true,
      role: 'visitor',
      hashedIdentity: null,
      institution: null,
      branch: null,
      title: null,
    }),

  logout: () =>
    set({
      isAuthenticated: false,
      role: 'visitor',
      hashedIdentity: null,
      institution: null,
      branch: null,
      title: null,
      reviewCount: 0,
      publishedCount: 0,
      pendingCount: 0,
    }),

  setLanguage: (lang: Language) => set({ language: lang }),

  incrementReview: () =>
    set((state) => ({
      reviewCount: state.reviewCount + 1,
      pendingCount: state.pendingCount + 1,
    })),
}));
