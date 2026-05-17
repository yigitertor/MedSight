// i18n — Turkish + English translations for MedSight

type Language = 'tr' | 'en';

const translations = {
  tr: {
    // Common
    appName: 'MedSight',
    tagline: 'Sağlık Profesyonelleri için Şeffaflık Platformu',
    loading: 'Yükleniyor...',
    error: 'Hata',
    success: 'Başarılı',
    cancel: 'İptal',
    confirm: 'Onayla',
    save: 'Kaydet',
    back: 'Geri',
    next: 'İleri',
    submit: 'Gönder',
    search: 'Ara...',
    filter: 'Filtrele',
    all: 'Tümü',
    seeAll: 'Tümünü Gör',
    noData: 'Veri bulunamadı',

    // Auth
    welcomeTitle: 'Sağlık Sistemi\nDaha Şeffaf Olsun',
    welcomeSubtitle: 'Türkiye\'deki hastaneleri anonim olarak değerlendirin. Gerçek veriler, gerçek kararlar.',
    loginBtn: 'Giriş Yap',
    verifyBtn: 'Profesyonel Olarak Doğrula',
    visitorBtn: 'Ziyaretçi Olarak Devam Et',
    loginTitle: 'Hoş Geldiniz',
    loginSubtitle: 'Anonim hesabınıza giriş yapın',
    email: 'E-posta',
    password: 'Şifre',
    forgotPassword: 'Şifremi Unuttum',
    noAccount: 'Hesabınız yok mu?',
    createAccount: 'Hesap Oluştur',
    loginSuccess: 'Giriş başarılı',

    // Verification
    verifyTitle: 'Kimlik Doğrulama',
    verifySubtitle: 'Hastane kimlik kartınızı taratın',
    verifyDesc: 'Fotoğrafınız sadece doğrulama için kullanılır ve anında silinir. Sunucularda hiçbir görüntü saklanmaz.',
    scanCard: 'Kimlik Kartı Tara',
    processing: 'İşleniyor...',
    verifyDestroy: 'Fotoğraf siliniyor ve kimliğiniz şifreleniyor...',
    verifyComplete: 'Doğrulama Tamamlandı!',
    verifyCompleteDesc: 'Kimliğiniz güvenli şekilde doğrulandı. Artık anonym editörsünüz.',
    institution: 'Kurum',
    branch: 'Branş',
    title: 'Unvan',
    confirmData: 'Bilgileri Doğrula',
    retake: 'Yeniden Tara',

    // Home
    homeTitle: 'Hastane Ara',
    featured: 'Öne Çıkanlar',
    topRated: 'En Yüksek Puanlı',
    recentlyReviewed: 'Son Değerlendirilenler',
    peaceIndex: 'Huzur Endeksi',
    reviews: 'değerlendirme',
    review: 'değerlendirme',
    pending: 'Beklemede',
    published: 'Yayında',
    rejected: 'Reddedildi',
    cities: 'Şehirler',
    hospitalTypes: 'Hastane Türleri',
    publicHospital: 'Devlet',
    privateHospital: 'Özel',
    university: 'Üniversite',
    departments: 'Bölümler',
    department: 'Bölüm',

    // Survey
    surveyTitle: 'Değerlendirme Yap',
    surveySubtitle: 'Branşınıza özgü sorular',
    selectBranch: 'Branş Seçin',
    selectHospital: 'Hastane Seçin',
    selectDepartment: 'Bölüm Seçin',
    questionStep: 'Soru',
    of: '/',
    addComment: 'Yorum Ekle (isteğe bağlı)',
    commentPlaceholder: 'Deneyimlerinizi paylaşın... (İsimler otomatik gizlenecektir)',
    addTags: 'Etiket Ekle',
    submitReview: 'Değerlendirmeyi Gönder',
    submitSuccess: 'Değerlendirmeniz AI moderasyonuna gönderildi.',
    submitPending: 'Değerlendirmeniz inceleme bekliyor',
    nlpNote: 'Yorumunuz AI tarafından kişisel bilgilerden arındırılacaktır',

    // Ratings
    ratingsTitle: 'Değerlendirmelerim',
    noRatings: 'Henüz değerlendirme yapmadınız',
    noRatingsDesc: 'Çalıştığınız kurumu değerlendirerek topluluğa katkıda bulunun',

    // Profile
    profileTitle: 'Profilim',
    verifiedEditor: 'Doğrulanmış Editör',
    visitor: 'Ziyaretçi',
    verifyNow: 'Şimdi Doğrula',
    language: 'Dil',
    notifications: 'Bildirimler',
    privacyPolicy: 'Gizlilik Politikası',
    deleteAccount: 'Hesabı Sil',
    logout: 'Çıkış Yap',
    version: 'Sürüm',
    anonymousId: 'Anonim Kimlik',
    myStats: 'İstatistiklerim',
    totalReviews: 'Toplam Değerlendirme',
    publishedReviews: 'Yayında',
    pendingReviews: 'Beklemede',
    settings: 'Ayarlar',

    // Score labels
    scoreLabel0: 'Çok Kötü',
    scoreLabel3: 'Kötü',
    scoreLabel5: 'Orta',
    scoreLabel7: 'İyi',
    scoreLabel10: 'Mükemmel',

    // Tabs
    tabHome: 'Anasayfa',
    tabSurvey: 'Değerlendir',
    tabRatings: 'Geçmişim',
    tabProfile: 'Profil',
  },

  en: {
    // Common
    appName: 'MedSight',
    tagline: 'Transparency Platform for Healthcare Professionals',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    search: 'Search...',
    filter: 'Filter',
    all: 'All',
    seeAll: 'See All',
    noData: 'No data found',

    // Auth
    welcomeTitle: 'Make Healthcare\nMore Transparent',
    welcomeSubtitle: 'Anonymously rate hospitals in Turkey. Real data, real decisions.',
    loginBtn: 'Log In',
    verifyBtn: 'Verify as Professional',
    visitorBtn: 'Continue as Visitor',
    loginTitle: 'Welcome Back',
    loginSubtitle: 'Sign in to your anonymous account',
    email: 'Email',
    password: 'Password',
    forgotPassword: 'Forgot Password',
    noAccount: "Don't have an account?",
    createAccount: 'Create Account',
    loginSuccess: 'Login successful',

    // Verification
    verifyTitle: 'Identity Verification',
    verifySubtitle: 'Scan your hospital ID card',
    verifyDesc: 'Your photo is used only for verification and deleted immediately. No images are stored on servers.',
    scanCard: 'Scan ID Card',
    processing: 'Processing...',
    verifyDestroy: 'Destroying photo and encrypting your identity...',
    verifyComplete: 'Verification Complete!',
    verifyCompleteDesc: 'Your identity has been securely verified. You are now an anonymous editor.',
    institution: 'Institution',
    branch: 'Branch',
    title: 'Title',
    confirmData: 'Confirm Details',
    retake: 'Retake',

    // Home
    homeTitle: 'Search Hospitals',
    featured: 'Featured',
    topRated: 'Top Rated',
    recentlyReviewed: 'Recently Reviewed',
    peaceIndex: 'Peace Index',
    reviews: 'reviews',
    review: 'review',
    pending: 'Pending',
    published: 'Published',
    rejected: 'Rejected',
    cities: 'Cities',
    hospitalTypes: 'Hospital Types',
    publicHospital: 'Public',
    privateHospital: 'Private',
    university: 'University',
    departments: 'Departments',
    department: 'Department',

    // Survey
    surveyTitle: 'Submit Review',
    surveySubtitle: 'Branch-specific questions',
    selectBranch: 'Select Branch',
    selectHospital: 'Select Hospital',
    selectDepartment: 'Select Department',
    questionStep: 'Question',
    of: 'of',
    addComment: 'Add Comment (optional)',
    commentPlaceholder: 'Share your experience... (Names will be automatically masked)',
    addTags: 'Add Tags',
    submitReview: 'Submit Review',
    submitSuccess: 'Your review has been sent for AI moderation.',
    submitPending: 'Your review is pending review',
    nlpNote: 'Your comment will be sanitized of personal details by AI',

    // Ratings
    ratingsTitle: 'My Reviews',
    noRatings: "You haven't reviewed yet",
    noRatingsDesc: 'Contribute to the community by reviewing your institution',

    // Profile
    profileTitle: 'My Profile',
    verifiedEditor: 'Verified Editor',
    visitor: 'Visitor',
    verifyNow: 'Verify Now',
    language: 'Language',
    notifications: 'Notifications',
    privacyPolicy: 'Privacy Policy',
    deleteAccount: 'Delete Account',
    logout: 'Log Out',
    version: 'Version',
    anonymousId: 'Anonymous ID',
    myStats: 'My Stats',
    totalReviews: 'Total Reviews',
    publishedReviews: 'Published',
    pendingReviews: 'Pending',
    settings: 'Settings',

    // Score labels
    scoreLabel0: 'Very Poor',
    scoreLabel3: 'Poor',
    scoreLabel5: 'Moderate',
    scoreLabel7: 'Good',
    scoreLabel10: 'Excellent',

    // Tabs
    tabHome: 'Home',
    tabSurvey: 'Review',
    tabRatings: 'History',
    tabProfile: 'Profile',
  },
} as const;

type TranslationKey = keyof typeof translations.en;

let currentLanguage: Language = 'tr';

export function setLanguage(lang: Language) {
  currentLanguage = lang;
}

export function getLanguage(): Language {
  return currentLanguage;
}

export function t(key: TranslationKey): string {
  return translations[currentLanguage][key] ?? translations['en'][key] ?? key;
}

export { Language, TranslationKey };
