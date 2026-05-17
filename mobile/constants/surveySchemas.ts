// Branch-specific dynamic survey schemas for MedSight
export interface QuestionOption {
  value: string;
  label: string;
  labelEn: string;
}

export interface SurveyQuestion {
  id: string;
  text: string;          // Turkish
  textEn: string;        // English
  type: 'slider' | 'tag' | 'text';
  weight: number;
  options?: QuestionOption[]; // for tag type
  min?: number;
  max?: number;
}

export interface BranchSchema {
  branchId: string;
  branchName: string;
  branchNameEn: string;
  icon: string;
  questions: SurveyQuestion[];
  availableTags: string[];
}

export const SURVEY_SCHEMAS: BranchSchema[] = [
  {
    branchId: 'cardiology',
    branchName: 'Kardiyoloji',
    branchNameEn: 'Cardiology',
    icon: '🫀',
    availableTags: ['#AdilVakaDağılımı', '#NöbetBurnout', '#HiyerarşikBaskı', '#EkipRuhu', '#Mentorluk', '#YüksekStres', '#AdilMaaş', '#TükenmişlikSendromu'],
    questions: [
      {
        id: 'c_q1',
        text: 'Vaka dağılımı kıdem bazlı adil bir şekilde yapılıyor mu?',
        textEn: 'Is case distribution fair based on seniority?',
        type: 'slider',
        weight: 1.5,
        min: 0,
        max: 10,
      },
      {
        id: 'c_q2',
        text: 'Yönetiminiz size mesleki destek sağlıyor mu?',
        textEn: 'Does management provide professional support?',
        type: 'slider',
        weight: 1.3,
        min: 0,
        max: 10,
      },
      {
        id: 'c_q3',
        text: 'Nöbet yükü adil ve sürdürülebilir düzeyde mi?',
        textEn: 'Is the shift workload fair and sustainable?',
        type: 'slider',
        weight: 1.4,
        min: 0,
        max: 10,
      },
      {
        id: 'c_q4',
        text: 'Ekipman ve altyapı yeterliliği nasıl?',
        textEn: 'How adequate are equipment and infrastructure?',
        type: 'slider',
        weight: 1.0,
        min: 0,
        max: 10,
      },
    ],
  },
  {
    branchId: 'anesthesiology',
    branchName: 'Anesteziyoloji',
    branchNameEn: 'Anesthesiology',
    icon: '💉',
    availableTags: ['#NöbetBurnout', '#HiyerarşikBaskı', '#VakaDağılımı', '#EkipRuhu', '#ÜcretAdalet', '#ZorHekimler', '#GeceMesaisi'],
    questions: [
      {
        id: 'a_q1',
        text: 'Vaka dağılımı kıdeme göre adil mi?',
        textEn: 'Is case distribution fair by seniority?',
        type: 'slider',
        weight: 1.5,
        min: 0,
        max: 10,
      },
      {
        id: 'a_q2',
        text: 'Cerrahlarla işbirliği ve iletişim nasıl?',
        textEn: 'How is collaboration and communication with surgeons?',
        type: 'slider',
        weight: 1.2,
        min: 0,
        max: 10,
      },
      {
        id: 'a_q3',
        text: 'Acil çağrı ve gece nöbet yükü nasıl?',
        textEn: 'How is the on-call and night shift workload?',
        type: 'slider',
        weight: 1.4,
        min: 0,
        max: 10,
      },
      {
        id: 'a_q4',
        text: 'Yönetim hiyerarşisi baskı uyguluyor mu?',
        textEn: 'Does the management hierarchy apply pressure?',
        type: 'slider',
        weight: 1.3,
        min: 0,
        max: 10,
      },
    ],
  },
  {
    branchId: 'emergency',
    branchName: 'Acil Tıp',
    branchNameEn: 'Emergency Medicine',
    icon: '🚨',
    availableTags: ['#AşırıIşYükü', '#TükenmişlikSendromu', '#YetersizPersonel', '#StresliOrtam', '#IyiEkip', '#AdilRotasyon', '#YönetimDestek'],
    questions: [
      {
        id: 'e_q1',
        text: 'Günlük hasta yükü yönetilebilir seviyede mi?',
        textEn: 'Is the daily patient load manageable?',
        type: 'slider',
        weight: 1.5,
        min: 0,
        max: 10,
      },
      {
        id: 'e_q2',
        text: 'Personel sayısı yeterli mi?',
        textEn: 'Is staffing adequate?',
        type: 'slider',
        weight: 1.4,
        min: 0,
        max: 10,
      },
      {
        id: 'e_q3',
        text: 'Fiziksel güvenlik önlemleri yeterli mi?',
        textEn: 'Are physical safety measures adequate?',
        type: 'slider',
        weight: 1.3,
        min: 0,
        max: 10,
      },
      {
        id: 'e_q4',
        text: 'Yönetim sizi destekliyor mu?',
        textEn: 'Does management support you?',
        type: 'slider',
        weight: 1.2,
        min: 0,
        max: 10,
      },
    ],
  },
  {
    branchId: 'internal',
    branchName: 'İç Hastalıkları',
    branchNameEn: 'Internal Medicine',
    icon: '🩺',
    availableTags: ['#AdilNöbet', '#EkipRuhu', '#Mentorluk', '#OrtaYönetim', '#NöbetYoğunluğu', '#IyiEğitim'],
    questions: [
      {
        id: 'i_q1',
        text: 'Poliklinik ve servis yükü dengeli mi?',
        textEn: 'Is the outpatient and ward workload balanced?',
        type: 'slider',
        weight: 1.3,
        min: 0,
        max: 10,
      },
      {
        id: 'i_q2',
        text: 'Eğitim ve gelişim fırsatları nasıl?',
        textEn: 'How are training and development opportunities?',
        type: 'slider',
        weight: 1.4,
        min: 0,
        max: 10,
      },
      {
        id: 'i_q3',
        text: 'Nöbet sistemi adil mi?',
        textEn: 'Is the on-call rotation system fair?',
        type: 'slider',
        weight: 1.5,
        min: 0,
        max: 10,
      },
      {
        id: 'i_q4',
        text: 'Üst hekimlerle ilişkiler nasıl?',
        textEn: 'How is the relationship with senior physicians?',
        type: 'slider',
        weight: 1.2,
        min: 0,
        max: 10,
      },
    ],
  },
  {
    branchId: 'surgery',
    branchName: 'Genel Cerrahi',
    branchNameEn: 'General Surgery',
    icon: '🔪',
    availableTags: ['#EkipRuhu', '#UzunNöbetler', '#OperasyonHacmi', '#AdilVakaDağılımı', '#MeslekiGelişim', '#NöbetBurnout'],
    questions: [
      {
        id: 's_q1',
        text: 'Operasyon vakası dağılımı adil mi?',
        textEn: 'Is operation case distribution fair?',
        type: 'slider',
        weight: 1.5,
        min: 0,
        max: 10,
      },
      {
        id: 's_q2',
        text: 'Ameliyathane ekibi ile uyum nasıl?',
        textEn: 'How is the harmony with the OR team?',
        type: 'slider',
        weight: 1.2,
        min: 0,
        max: 10,
      },
      {
        id: 's_q3',
        text: 'Nöbet süresi ve sıklığı ne kadar?',
        textEn: 'How is the on-call duration and frequency?',
        type: 'slider',
        weight: 1.4,
        min: 0,
        max: 10,
      },
      {
        id: 's_q4',
        text: 'Mesleki gelişim fırsatları var mı?',
        textEn: 'Are there professional development opportunities?',
        type: 'slider',
        weight: 1.3,
        min: 0,
        max: 10,
      },
    ],
  },
];

export function getSchemaByBranchId(branchId: string): BranchSchema | undefined {
  return SURVEY_SCHEMAS.find(s => s.branchId === branchId);
}
