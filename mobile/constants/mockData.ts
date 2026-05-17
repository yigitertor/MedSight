// Mock data — Turkish hospitals, departments, and reviews

export type HospitalType = 'public' | 'private' | 'university';

export interface Hospital {
  id: string;
  name: string;
  nameEn: string;
  city: string;
  type: HospitalType;
  peaceIndex: number;
  reviewCount: number;
  departments: Department[];
  trending: 'up' | 'down' | 'stable';
  imageColor: string; // gradient color for avatar
}

export interface Department {
  id: string;
  hospitalId: string;
  branchName: string;
  branchNameEn: string;
  peaceIndex: number;
  reviewCount: number;
  status: 'active' | 'pending';
  tags: string[];
  scoreHistory: ScorePoint[];
}

export interface ScorePoint {
  date: string;
  score: number;
}

export interface Review {
  id: string;
  hospitalId: string;
  departmentId: string;
  hospitalName: string;
  departmentName: string;
  answers: Record<string, number | string | string[]>;
  totalScore: number;
  comment?: string;
  tags: string[];
  status: 'pending_ai_review' | 'published' | 'rejected';
  createdAt: string;
}

export const HOSPITALS: Hospital[] = [
  {
    id: 'h1',
    name: 'Hacettepe Üniversitesi Hastanesi',
    nameEn: 'Hacettepe University Hospital',
    city: 'Ankara',
    type: 'university',
    peaceIndex: 7.4,
    reviewCount: 128,
    trending: 'up',
    imageColor: '#3B82F6',
    departments: [
      {
        id: 'd1',
        hospitalId: 'h1',
        branchName: 'Kardiyoloji',
        branchNameEn: 'Cardiology',
        peaceIndex: 7.9,
        reviewCount: 24,
        status: 'active',
        tags: ['#AdilPuanDağılımı', '#Mentorluk', '#BurnoutRiski'],
        scoreHistory: [
          { date: '2024-01', score: 6.5 },
          { date: '2024-04', score: 7.1 },
          { date: '2024-07', score: 7.5 },
          { date: '2024-10', score: 7.8 },
          { date: '2025-01', score: 7.9 },
        ],
      },
      {
        id: 'd2',
        hospitalId: 'h1',
        branchName: 'Anesteziyoloji',
        branchNameEn: 'Anesthesiology',
        peaceIndex: 6.8,
        reviewCount: 18,
        status: 'active',
        tags: ['#NöbetYoğunluğu', '#HiyerarşikBaskı'],
        scoreHistory: [
          { date: '2024-01', score: 7.2 },
          { date: '2024-04', score: 7.0 },
          { date: '2024-07', score: 6.5 },
          { date: '2024-10', score: 6.8 },
          { date: '2025-01', score: 6.8 },
        ],
      },
      {
        id: 'd3',
        hospitalId: 'h1',
        branchName: 'Genel Cerrahi',
        branchNameEn: 'General Surgery',
        peaceIndex: 7.2,
        reviewCount: 31,
        status: 'active',
        tags: ['#EkipRuhu', '#UzunNöbetler'],
        scoreHistory: [
          { date: '2024-01', score: 6.8 },
          { date: '2024-04', score: 7.0 },
          { date: '2024-07', score: 7.2 },
          { date: '2024-10', score: 7.1 },
          { date: '2025-01', score: 7.2 },
        ],
      },
    ],
  },
  {
    id: 'h2',
    name: 'İstanbul Tıp Fakültesi Hastanesi',
    nameEn: 'Istanbul Faculty of Medicine Hospital',
    city: 'İstanbul',
    type: 'university',
    peaceIndex: 6.1,
    reviewCount: 215,
    trending: 'down',
    imageColor: '#A855F7',
    departments: [
      {
        id: 'd4',
        hospitalId: 'h2',
        branchName: 'Nöroloji',
        branchNameEn: 'Neurology',
        peaceIndex: 5.8,
        reviewCount: 42,
        status: 'active',
        tags: ['#HiyerarşikBaskı', '#TükenmişlikSendromu', '#AdilOlmayanNöbet'],
        scoreHistory: [
          { date: '2024-01', score: 7.0 },
          { date: '2024-04', score: 6.5 },
          { date: '2024-07', score: 5.9 },
          { date: '2024-10', score: 5.5 },
          { date: '2025-01', score: 5.8 },
        ],
      },
      {
        id: 'd5',
        hospitalId: 'h2',
        branchName: 'Ortopedi',
        branchNameEn: 'Orthopedics',
        peaceIndex: 6.5,
        reviewCount: 29,
        status: 'active',
        tags: ['#YüksekOperasyonHacmi', '#EkipRuhu'],
        scoreHistory: [
          { date: '2024-01', score: 6.2 },
          { date: '2024-04', score: 6.4 },
          { date: '2024-07', score: 6.6 },
          { date: '2024-10', score: 6.5 },
          { date: '2025-01', score: 6.5 },
        ],
      },
    ],
  },
  {
    id: 'h3',
    name: 'Ege Üniversitesi Hastanesi',
    nameEn: 'Ege University Hospital',
    city: 'İzmir',
    type: 'university',
    peaceIndex: 8.1,
    reviewCount: 97,
    trending: 'up',
    imageColor: '#00D4AA',
    departments: [
      {
        id: 'd6',
        hospitalId: 'h3',
        branchName: 'İç Hastalıkları',
        branchNameEn: 'Internal Medicine',
        peaceIndex: 8.3,
        reviewCount: 35,
        status: 'active',
        tags: ['#AdilPuanDağılımı', '#Mentorluk', '#IyiYönetim'],
        scoreHistory: [
          { date: '2024-01', score: 7.5 },
          { date: '2024-04', score: 7.9 },
          { date: '2024-07', score: 8.1 },
          { date: '2024-10', score: 8.2 },
          { date: '2025-01', score: 8.3 },
        ],
      },
      {
        id: 'd7',
        hospitalId: 'h3',
        branchName: 'Psikiyatri',
        branchNameEn: 'Psychiatry',
        peaceIndex: 7.8,
        reviewCount: 22,
        status: 'active',
        tags: ['#GüçlüDestek', '#EsneкNöbet'],
        scoreHistory: [
          { date: '2024-01', score: 7.0 },
          { date: '2024-04', score: 7.4 },
          { date: '2024-07', score: 7.7 },
          { date: '2024-10', score: 7.8 },
          { date: '2025-01', score: 7.8 },
        ],
      },
    ],
  },
  {
    id: 'h4',
    name: 'Medicana International İstanbul',
    nameEn: 'Medicana International Istanbul',
    city: 'İstanbul',
    type: 'private',
    peaceIndex: 8.6,
    reviewCount: 54,
    trending: 'stable',
    imageColor: '#F59E0B',
    departments: [
      {
        id: 'd8',
        hospitalId: 'h4',
        branchName: 'Kardiyoloji',
        branchNameEn: 'Cardiology',
        peaceIndex: 8.8,
        reviewCount: 18,
        status: 'active',
        tags: ['#YüksekMaaş', '#MükemmelEkipman', '#AdilNöbet'],
        scoreHistory: [
          { date: '2024-01', score: 8.5 },
          { date: '2024-04', score: 8.6 },
          { date: '2024-07', score: 8.7 },
          { date: '2024-10', score: 8.8 },
          { date: '2025-01', score: 8.8 },
        ],
      },
    ],
  },
  {
    id: 'h5',
    name: 'Ankara Şehir Hastanesi',
    nameEn: 'Ankara City Hospital',
    city: 'Ankara',
    type: 'public',
    peaceIndex: 5.2,
    reviewCount: 312,
    trending: 'down',
    imageColor: '#EF4444',
    departments: [
      {
        id: 'd9',
        hospitalId: 'h5',
        branchName: 'Acil Tıp',
        branchNameEn: 'Emergency Medicine',
        peaceIndex: 4.1,
        reviewCount: 89,
        status: 'active',
        tags: ['#AşırıIşYükü', '#TükenmişlikSendromu', '#YetersizPersonel', '#StresliOrtam'],
        scoreHistory: [
          { date: '2024-01', score: 5.5 },
          { date: '2024-04', score: 5.0 },
          { date: '2024-07', score: 4.3 },
          { date: '2024-10', score: 4.0 },
          { date: '2025-01', score: 4.1 },
        ],
      },
      {
        id: 'd10',
        hospitalId: 'h5',
        branchName: 'Dahiliye',
        branchNameEn: 'Internal Medicine',
        peaceIndex: 5.8,
        reviewCount: 56,
        status: 'active',
        tags: ['#OrtaYönetim', '#NöbetYoğunluğu'],
        scoreHistory: [
          { date: '2024-01', score: 6.0 },
          { date: '2024-04', score: 5.9 },
          { date: '2024-07', score: 5.7 },
          { date: '2024-10', score: 5.8 },
          { date: '2025-01', score: 5.8 },
        ],
      },
    ],
  },
  {
    id: 'h6',
    name: 'Çukurova Üniversitesi Balcalı Hastanesi',
    nameEn: 'Çukurova University Balcalı Hospital',
    city: 'Adana',
    type: 'university',
    peaceIndex: 7.0,
    reviewCount: 73,
    trending: 'stable',
    imageColor: '#10B981',
    departments: [
      {
        id: 'd11',
        hospitalId: 'h6',
        branchName: 'Çocuk Sağlığı',
        branchNameEn: 'Pediatrics',
        peaceIndex: 7.5,
        reviewCount: 27,
        status: 'active',
        tags: ['#Mentorluk', '#AileDostuProgram'],
        scoreHistory: [
          { date: '2024-01', score: 7.0 },
          { date: '2024-04', score: 7.2 },
          { date: '2024-07', score: 7.4 },
          { date: '2024-10', score: 7.5 },
          { date: '2025-01', score: 7.5 },
        ],
      },
    ],
  },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    hospitalId: 'h1',
    departmentId: 'd1',
    hospitalName: 'Hacettepe Üniversitesi Hastanesi',
    departmentName: 'Kardiyoloji',
    answers: { q1: 8, q2: 7, q3: 9, q4: ['#AdilPuanDağılımı', '#Mentorluk'] },
    totalScore: 8.0,
    comment: '[Birim_Yöneticisi] çok destekleyici biri, ekip ruhu yüksek.',
    tags: ['#AdilPuanDağılımı', '#Mentorluk'],
    status: 'published',
    createdAt: '2025-01-10T09:00:00Z',
  },
  {
    id: 'r2',
    hospitalId: 'h2',
    departmentId: 'd4',
    hospitalName: 'İstanbul Tıp Fakültesi Hastanesi',
    departmentName: 'Nöroloji',
    answers: { q1: 4, q2: 5, q3: 6 },
    totalScore: 5.0,
    comment: 'Hiyerarşik baskı oldukça fazla.',
    tags: ['#HiyerarşikBaskı', '#TükenmişlikSendromu'],
    status: 'pending_ai_review',
    createdAt: '2025-03-05T14:30:00Z',
  },
  {
    id: 'r3',
    hospitalId: 'h3',
    departmentId: 'd6',
    hospitalName: 'Ege Üniversitesi Hastanesi',
    departmentName: 'İç Hastalıkları',
    answers: { q1: 9, q2: 8, q3: 8 },
    totalScore: 8.3,
    tags: ['#IyiYönetim', '#AdilPuanDağılımı'],
    status: 'published',
    createdAt: '2025-02-15T11:00:00Z',
  },
];

export const CITIES = ['Tümü', 'Ankara', 'İstanbul', 'İzmir', 'Adana', 'Bursa', 'Antalya'];

export const BRANCHES = [
  { id: 'cardiology', name: 'Kardiyoloji', nameEn: 'Cardiology', icon: '🫀' },
  { id: 'neurology', name: 'Nöroloji', nameEn: 'Neurology', icon: '🧠' },
  { id: 'surgery', name: 'Genel Cerrahi', nameEn: 'General Surgery', icon: '🔪' },
  { id: 'anesthesiology', name: 'Anesteziyoloji', nameEn: 'Anesthesiology', icon: '💉' },
  { id: 'orthopedics', name: 'Ortopedi', nameEn: 'Orthopedics', icon: '🦴' },
  { id: 'internal', name: 'İç Hastalıkları', nameEn: 'Internal Medicine', icon: '🩺' },
  { id: 'pediatrics', name: 'Çocuk Sağlığı', nameEn: 'Pediatrics', icon: '👶' },
  { id: 'emergency', name: 'Acil Tıp', nameEn: 'Emergency Medicine', icon: '🚨' },
  { id: 'psychiatry', name: 'Psikiyatri', nameEn: 'Psychiatry', icon: '🧘' },
  { id: 'radiology', name: 'Radyoloji', nameEn: 'Radiology', icon: '📡' },
];
