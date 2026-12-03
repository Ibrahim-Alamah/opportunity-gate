import type { SupportedLanguage } from '../types/contracts.ts';
import type {
  DeadlineType,
  DeliveryMode,
  DerivedOpportunityStatus,
  FundingType,
  OpportunityCategory,
  StudyLevel,
} from '../types/opportunity.ts';

export interface Translations {
  appTitle: string;
  appSubtitle: string;
  nav: {
    allOpportunities: string;
    favorites: string;
    about: string;
    languageToggleLabel: string;
    languageToggleAriaLabel: string;
    totalCountLabel: string;
  };
  searchAndFilters: {
    searchPlaceholder: string;
    searchAriaLabel: string;
    clearSearchAriaLabel: string;
    toggleFiltersButton: (isOpen: boolean) => string;
    categoryLabel: string;
    fieldOfStudyLabel: string;
    allFieldsOption: string;
    countryLabel: string;
    allCountriesOption: string;
    countryGroups: {
      scopesHeading: string;
      countriesHeading: string;
    };
    studyLevelLabel: string;
    deadlineStatusLabel: string;
    modeLabel: string;
    sortByLabel: string;
    onlyFavoritesLabel: string;
    resetFiltersButton: string;
    activeFiltersCountLabel: string;
    resultsCountLabel: string;
  };
  categories: Record<'all' | OpportunityCategory, string>;
  modes: Record<'all' | DeliveryMode, string>;
  studyLevels: Record<StudyLevel, string> & {
    allFilterOption: string;
  };
  deadlineStatuses: Record<'all' | DerivedOpportunityStatus, string>;
  deadlineTypes: Record<DeadlineType, string>;
  fundingTypes: Record<FundingType | 'unspecified', string>;
  sortOptions: {
    deadline_asc: string;
    verified_desc: string;
    title_asc: string;
  };
  card: {
    providerLabel: string;
    countryLabel: string;
    modeLabel: string;
    studyLevelLabel: string;
    fundingLabel: string;
    deadlineLabel: string;
    verifiedAtLabel: string;
    viewDetailsButton: string;
    officialSourceButton: string;
    addToFavoritesAria: string;
    removeFromFavoritesAria: string;
    favoriteSavedBadge: string;
    favoriteUnsavedBadge: string;
  };
  details: {
    backToListButton: string;
    overviewHeading: string;
    eligibilityHeading: string;
    benefitsHeading: string;
    fieldsOfStudyHeading: string;
    studyLevelsHeading: string;
    metadataHeading: string;
    officialUrlButton: string;
    officialUrlNotice: string;
    deadlineNotice: string;
    verifiedDateLabel: string;
    countryScopeLabel: string;
  };
  states: {
    loading: string;
    errorTitle: string;
    errorRetryButton: string;
    emptyFilteredTitle: string;
    emptyFilteredHint: string;
    emptyFavoritesTitle: string;
    emptyFavoritesHint: string;
    clearFavoritesButton: string;
  };
  footer: {
    verificationDisclaimer: string;
    lastUpdatedLabel: string;
    copyrightNotice: string;
  };
  about: {
    pageTitle: string;
    pageSubtitle: string;
    backToOpportunitiesButton: string;
    overviewHeading: string;
    overviewText: string;
    problemHeading: string;
    problemText: string;
    targetUsersHeading: string;
    targetUsers: Array<{
      title: string;
      description: string;
    }>;
    objectivesHeading: string;
    objectives: string[];
    featuresHeading: string;
    features: Array<{
      title: string;
      description: string;
    }>;
    techHeading: string;
    techIntro: string;
    techStack: Array<{
      label: string;
      value: string;
      isLtr?: boolean;
    }>;
    dataIntegrityHeading: string;
    dataIntegrityText: string;
    offlineHeading: string;
    offlineText: string;
    scopeHeading: string;
    scopeText: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  ar: {
    appTitle: 'بوّابة الفرص',
    appSubtitle:
      'منصة المنح الدراسية والدورات المجانية وفرص التدريب الموثقة للطلاب اليمنيين',
    nav: {
      allOpportunities: 'جميع الفرص',
      favorites: 'المفضلة',
      about: 'عن المشروع',
      languageToggleLabel: 'English',
      languageToggleAriaLabel: 'التبديل إلى اللغة الإنجليزية (Switch to English)',
      totalCountLabel: 'إجمالي الفرص',
    },
    searchAndFilters: {
      searchPlaceholder: 'ابحث بعنوان الفرصة، الجهة المانحة، التخصص، أو الدولة...',
      searchAriaLabel: 'البحث في الفرص التعليمية والتدريبية',
      clearSearchAriaLabel: 'مسح نص البحث',
      toggleFiltersButton: (isOpen: boolean) =>
        isOpen ? 'إخفاء الفلاتر والترتيب' : 'إظهار الفلاتر والترتيب',
      categoryLabel: 'نوع الفرصة',
      fieldOfStudyLabel: 'التخصص الدراسي',
      allFieldsOption: 'جميع التخصصات',
      countryLabel: 'الدولة أو النطاق',
      allCountriesOption: 'جميع الدول والنطاقات',
      countryGroups: {
        scopesHeading: 'نطاقات جغرافية عامة',
        countriesHeading: 'الدول',
      },
      studyLevelLabel: 'المرحلة الدراسية',
      deadlineStatusLabel: 'حالة الموعد النهائي',
      modeLabel: 'نمط الحضور',
      sortByLabel: 'ترتيب حسب',
      onlyFavoritesLabel: 'المفضلة فقط',
      resetFiltersButton: 'إعادة ضبط الفلاتر',
      activeFiltersCountLabel: 'فلاتر نشطة',
      resultsCountLabel: 'عدد النتائج المطابقة',
    },
    categories: {
      all: 'جميع الأنواع',
      scholarship: 'منحة دراسية',
      course: 'دورة مجانية',
      internship: 'فرصة تدريب',
    },
    modes: {
      all: 'جميع الأنماط',
      onsite: 'حضوري',
      online: 'عن بُعد (أونلاين)',
      hybrid: 'مدمج (حضوري وعن بُعد)',
    },
    studyLevels: {
      allFilterOption: 'جميع المراحل الدراسية',
      all: 'جميع المراحل',
      high_school: 'خريجو الثانوية العامة',
      undergraduate: 'البكالوريوس',
      graduate: 'الدراسات العليا (ماجستير / دكتوراه)',
      recent_graduate: 'حديثو التخرج',
      unspecified: 'غير محدد في المصدر',
    },
    deadlineStatuses: {
      all: 'جميع الحالات',
      open: 'مفتوح للتقديم',
      closing_soon: 'ينتهي قريباً',
      unspecified: 'غير محدد الموعد',
      expired: 'منتهي الصلاحية',
    },
    deadlineTypes: {
      fixed: 'موعد نهائي محدد',
      rolling: 'تقديم مستمر (طوال العام)',
      unspecified: 'غير محدد في المصدر الرسمي',
    },
    fundingTypes: {
      fully_funded: 'تمويل كامل',
      partially_funded: 'تمويل جزئي',
      free: 'مجاني بالكامل',
      paid: 'مدفوع',
      unspecified: 'غير محدد في المصدر',
    },
    sortOptions: {
      deadline_asc: 'الأقرب انتهاءً أولاً',
      verified_desc: 'الأحدث توثيقاً أولاً',
      title_asc: 'الأبجدي (أ - ي)',
    },
    card: {
      providerLabel: 'الجهة المانحة',
      countryLabel: 'الدولة / النطاق',
      modeLabel: 'نمط الدراسة',
      studyLevelLabel: 'المرحلة المستهدفة',
      fundingLabel: 'نوع التمويل',
      deadlineLabel: 'الموعد النهائي',
      verifiedAtLabel: 'تاريخ التوثيق',
      viewDetailsButton: 'عرض التفاصيل',
      officialSourceButton: 'المصدر الرسمي',
      addToFavoritesAria: 'إضافة الفرصة إلى قائمة المفضلة',
      removeFromFavoritesAria: 'إزالة الفرصة من قائمة المفضلة',
      favoriteSavedBadge: 'محفوظة',
      favoriteUnsavedBadge: 'حفظ في المفضلة',
    },
    details: {
      backToListButton: 'العودة إلى قائمة الفرص',
      overviewHeading: 'نبذة عن الفرصة',
      eligibilityHeading: 'شروط الأهلية والتقديم',
      benefitsHeading: 'المزايا والتمويل',
      fieldsOfStudyHeading: 'التخصصات المتاحة',
      studyLevelsHeading: 'المراحل الدراسية المستهدفة',
      metadataHeading: 'معلومات التوثيق والموعد النهائي',
      officialUrlButton: 'الانتقال إلى صفحة التقديم الرسمية',
      officialUrlNotice:
        'يتم التقديم حصرياً عبر الموقع الرسمي للجهة المانحة. تأكد دائماً من مراجعة كافة الشروط المحدثة في المصدر الرسمي.',
      deadlineNotice:
        'تنبيه: قد تختلف المواعيد النهائية الفرعية بحسب الدولة أو البرنامج داخل المصدر الرسمي.',
      verifiedDateLabel: 'تاريخ آخر تحقق من المصدر الرسمي',
      countryScopeLabel: 'الدول المشمولة في هذا النطاق',
    },
    states: {
      loading: 'جارٍ تحميل الفرص الموثقة...',
      errorTitle: 'تعذّر تحميل بيانات الفرص حالياً',
      errorRetryButton: 'إعادة المحاولة',
      emptyFilteredTitle: 'لا توجد فرص مطابقة لمعايير البحث الحالية',
      emptyFilteredHint:
        'جرّب تعديل كلمات البحث أو إعادة ضبط الفلاتر لعرض جميع الفرص الموثقة.',
      emptyFavoritesTitle: 'قائمة المفضلة فارغة حالياً',
      emptyFavoritesHint:
        'يمكنك حفظ المنح والدورات وفرص التدريب التي تهمك بالضغط على زر النجمة في أي بطاقة للرجوع إليها لاحقاً حتى بدون اتصال بالإنترنت.',
      clearFavoritesButton: 'مسح جميع المفضلة',
    },
    footer: {
      verificationDisclaimer:
        'جميع الفرص المعروضة مستمدة من مصادرها الرسمية ومرفقة بتاريخ التحقق. لا تُمثّل هذه المنصة جهة مانحة ولا تقبل طلبات التقديم مباشرة.',
      lastUpdatedLabel: 'آخر تحديث لقاعدة البيانات:',
      copyrightNotice:
        'بوّابة الفرص (Opportunity Gate) — مبادرة رقمية مفتوحة لخدمة الطلاب والباحثين اليمنيين.',
    },
    about: {
      pageTitle: 'عن مشروع بوّابة الفرص',
      pageSubtitle:
        'منصة ويب خفيفة وثنائية اللغة لتمكين الطلاب اليمنيين من الوصول إلى المنح الدراسية والدورات المجانية وفرص التدريب الموثقة.',
      backToOpportunitiesButton: 'استعراض جميع الفرص',
      overviewHeading: 'تعريف المشروع',
      overviewText:
        '«بوّابة الفرص» (Opportunity Gate) هو تطبيق ويب ثنائي اللغة (العربية والإنجليزية) صُمّم خصيصاً للطلاب اليمنيين للوصول إلى الفرص التعليمية والتدريبية الموثقة من مصادرها الرسمية. يركز المشروع على البساطة، وسرعة التصفح، وإتاحة البيانات المحفوظة حتى عند انقطاع الاتصال بالإنترنت.',
      problemHeading: 'المشكلة التي يعالجها المشروع',
      problemText:
        'يواجه الطلاب اليمنيون صعوبة في العثور على فرص تعليمية وتدريبية موثوقة بسبب تشتت الإعلانات بين المواقع ومنصات التواصل الاجتماعي، واختلاطها بروابط غير موثقة أو منتهية الصلاحية، إضافة إلى حاجز اللغة في البوابات الأجنبية وضعف الاتصال بالإنترنت الذي يعيق تصفح المواقع الثقيلة ويؤدي إلى فوات المواعيد النهائية.',
      targetUsersHeading: 'الفئة المستهدفة',
      targetUsers: [
        {
          title: 'طلاب الجامعات اليمنيون',
          description:
            'طلاب البكالوريوس والدراسات العليا الباحثون عن منح دراسية وبرامج تبادل وتدريب تخصصي.',
        },
        {
          title: 'خريجو الثانوية العامة',
          description:
            'الطلاب المتقدمون للحصول على منح البكالوريوس والدورات التأسيسية المجانية.',
        },
        {
          title: 'حديثو التخرج',
          description:
            'الباحثون عن فرص التدريب العملي والدورات التدريبية والشهادات المجانية.',
        },
      ],
      objectivesHeading: 'أهداف المشروع',
      objectives: [
        'تجميع المنح الدراسية والدورات المجانية وفرص التدريب الموثقة في منصة واحدة سهلة الوصول.',
        'توفير واجهة ثنائية اللغة تدعم العربية (RTL) والإنجليزية (LTR) بشكل كامل.',
        'تمكين البحث السريع والتصفية حسب التخصص والدولة والمرحلة الدراسية وحالة الموعد النهائي.',
        'إبراز المواعيد النهائية القريبة عبر حساب وعرض الأيام المتبقية مباشرة داخل التطبيق.',
        'ضمان الوصول دون اتصال بالإنترنت إلى الفرص المخزنة مؤقتاً وقائمة المفضلة المحفوظة.',
      ],
      featuresHeading: 'الميزات الأساسية',
      features: [
        {
          title: 'عرض منظم للفرص',
          description:
            'تصنيف واضح للمنح الدراسية والدورات المجانية وفرص التدريب مع مؤشرات الحالة والتمويل.',
        },
        {
          title: 'بحث وتصفية متقدمة',
          description:
            'بحث نصي فوري وفلاتر متعددة تشمل التخصص، الدولة أو النطاق الجغرافي، المرحلة الدراسية، ونمط الحضور.',
        },
        {
          title: 'صفحة تفاصيل شاملة',
          description:
            'عرض متطلبات الأهلية، المزايا، التخصصات، تاريخ التحقق، والرابط الرسمي المباشر للتقديم.',
        },
        {
          title: 'إدارة المفضلة محلياً',
          description:
            'حفظ الفرص المهمة محلياً في المتصفح للوصول السريع إليها في أي وقت دون الحاجة إلى حساب.',
        },
        {
          title: 'مؤشرات المواعيد النهائية',
          description:
            'حساب الأيام المتبقية تلقائياً وتنبيه المستخدم للفرص التي ينتهي التقديم عليها قريباً.',
        },
        {
          title: 'دعم ثنائي اللغة والعمل دون اتصال',
          description:
            'تبديل فوري بين العربية والإنجليزية مع تخزين ذكي للبيانات والواجهة للعمل أثناء انقطاع الإنترنت.',
        },
      ],
      techHeading: 'التقنيات المستخدمة',
      techIntro:
        'يعتمد المشروع على حزمة تقنية خفيفة وحديثة دون أي مكتبات أو خطوط محمّلة من شبكات توصيل المحتوى (CDN):',
      techStack: [
        {
          label: 'واجهة المستخدم والبرمجة',
          value: 'React 18 + TypeScript + HTML5 + CSS3',
          isLtr: true,
        },
        {
          label: 'أداة البناء والتطوير',
          value: 'Vite (configured for GitHub Pages)',
          isLtr: true,
        },
        {
          label: 'تخزين البيانات والمفضلة',
          value: 'Static JSON + LocalStorage',
          isLtr: true,
        },
        {
          label: 'العمل دون اتصال',
          value: 'Service Worker (Cache Storage)',
          isLtr: true,
        },
        {
          label: 'التحكم بالإصدارات والنشر',
          value: 'Git + GitHub + GitHub Pages',
          isLtr: true,
        },
      ],
      dataIntegrityHeading: 'نزاهة البيانات والتوثيق',
      dataIntegrityText:
        'تعتمد جميع الفرص المدرجة حصرياً على مصادرها الرسمية، وتحتوي كل فرصة على رابط المصدر الرسمي وتاريخ التحقق. يُمنع منعاً باتاً نشر فرص غير موثقة أو بيانات تجريبية بوصفها فرصاً حقيقية.',
      offlineHeading: 'آلية العمل دون اتصال بالإنترنت',
      offlineText:
        'يستخدم التطبيق Service Worker لتخزين ملفات الواجهة الأساسية وملف بيانات الفرص (opportunities.json) محلياً في المتصفح، بينما تُحفظ قائمة المفضلة وتفضيل اللغة في LocalStorage لضمان استمرار التصفح عند ضعف أو انقطاع الإنترنت.',
      scopeHeading: 'نطاق المشروع وإخلاء المسؤولية',
      scopeText:
        'المنصة مخصصة لعرض الفرص الموثقة وتسهيل الوصول إلى مصادرها الرسمية فقط. لا يتضمن التطبيق حسابات مستخدمين، ولا نماذج تقديم داخلية، ولا إشعارات بريدية أو خارجية، ولا يمثل جهة مانحة.',
    },
  },
  en: {
    appTitle: 'Opportunity Gate',
    appSubtitle:
      'Verified Scholarships, Free Courses & Internships for Yemeni Students',
    nav: {
      allOpportunities: 'All Opportunities',
      favorites: 'Favorites',
      about: 'About',
      languageToggleLabel: 'العربية',
      languageToggleAriaLabel: 'Switch language to Arabic (التبديل إلى العربية)',
      totalCountLabel: 'Total Opportunities',
    },
    searchAndFilters: {
      searchPlaceholder:
        'Search by title, provider, field of study, or country...',
      searchAriaLabel: 'Search educational and training opportunities',
      clearSearchAriaLabel: 'Clear search text',
      toggleFiltersButton: (isOpen: boolean) =>
        isOpen ? 'Hide Filters & Sort' : 'Show Filters & Sort',
      categoryLabel: 'Category',
      fieldOfStudyLabel: 'Field of Study',
      allFieldsOption: 'All Fields',
      countryLabel: 'Country / Scope',
      allCountriesOption: 'All Countries & Scopes',
      countryGroups: {
        scopesHeading: 'Global & Multi-Country Scopes',
        countriesHeading: 'Countries',
      },
      studyLevelLabel: 'Study Level',
      deadlineStatusLabel: 'Deadline Status',
      modeLabel: 'Delivery Mode',
      sortByLabel: 'Sort By',
      onlyFavoritesLabel: 'Favorites Only',
      resetFiltersButton: 'Reset Filters',
      activeFiltersCountLabel: 'Active Filters',
      resultsCountLabel: 'Matching Results',
    },
    categories: {
      all: 'All Categories',
      scholarship: 'Scholarship',
      course: 'Free Course',
      internship: 'Internship',
    },
    modes: {
      all: 'All Modes',
      onsite: 'On-site',
      online: 'Online',
      hybrid: 'Hybrid',
    },
    studyLevels: {
      allFilterOption: 'All Study Levels',
      all: 'All Levels',
      high_school: 'High School Graduates',
      undergraduate: 'Undergraduate (Bachelor)',
      graduate: 'Graduate (Master / PhD)',
      recent_graduate: 'Recent Graduates',
      unspecified: 'Not Specified in Source',
    },
    deadlineStatuses: {
      all: 'All Statuses',
      open: 'Open',
      closing_soon: 'Closing Soon',
      unspecified: 'Deadline Unspecified',
      expired: 'Expired',
    },
    deadlineTypes: {
      fixed: 'Fixed Deadline',
      rolling: 'Rolling Admission',
      unspecified: 'Not Specified in Official Source',
    },
    fundingTypes: {
      fully_funded: 'Fully Funded',
      partially_funded: 'Partially Funded',
      free: 'Free',
      paid: 'Paid',
      unspecified: 'Not Specified in Source',
    },
    sortOptions: {
      deadline_asc: 'Soonest Deadline First',
      verified_desc: 'Most Recently Verified',
      title_asc: 'Alphabetical (A – Z)',
    },
    card: {
      providerLabel: 'Provider',
      countryLabel: 'Country / Scope',
      modeLabel: 'Mode',
      studyLevelLabel: 'Study Level',
      fundingLabel: 'Funding',
      deadlineLabel: 'Deadline',
      verifiedAtLabel: 'Verified On',
      viewDetailsButton: 'View Details',
      officialSourceButton: 'Official Source',
      addToFavoritesAria: 'Add opportunity to favorites',
      removeFromFavoritesAria: 'Remove opportunity from favorites',
      favoriteSavedBadge: 'Saved',
      favoriteUnsavedBadge: 'Save to Favorites',
    },
    details: {
      backToListButton: 'Back to Opportunities',
      overviewHeading: 'Opportunity Overview',
      eligibilityHeading: 'Eligibility Criteria',
      benefitsHeading: 'Benefits & Funding',
      fieldsOfStudyHeading: 'Eligible Fields of Study',
      studyLevelsHeading: 'Target Study Levels',
      metadataHeading: 'Verification & Deadline Details',
      officialUrlButton: 'Go to Official Application Page',
      officialUrlNotice:
        'Applications are submitted exclusively on the official provider website. Always verify the latest terms directly on the official source.',
      deadlineNotice:
        'Note: Specific sub-deadlines may vary by country or program track on the official portal.',
      verifiedDateLabel: 'Last Verified Against Official Source',
      countryScopeLabel: 'Countries Included in Scope',
    },
    states: {
      loading: 'Loading verified opportunities...',
      errorTitle: 'Unable to load opportunities data right now',
      errorRetryButton: 'Retry',
      emptyFilteredTitle: 'No opportunities match your current filters',
      emptyFilteredHint:
        'Try adjusting your search keywords or resetting the filters to view all verified opportunities.',
      emptyFavoritesTitle: 'Your favorites list is currently empty',
      emptyFavoritesHint:
        'Save scholarships, free courses, and internships by clicking the star icon on any opportunity card for quick offline access.',
      clearFavoritesButton: 'Clear All Favorites',
    },
    footer: {
      verificationDisclaimer:
        'All listed opportunities are verified from official sources with documented verification dates. Opportunity Gate is not a granting body and does not process applications directly.',
      lastUpdatedLabel: 'Dataset last updated:',
      copyrightNotice:
        'Opportunity Gate (بوّابة الفرص) — An open educational resource for Yemeni students and researchers.',
    },
    about: {
      pageTitle: 'About Opportunity Gate',
      pageSubtitle:
        'A lightweight, bilingual web platform empowering Yemeni students to discover verified scholarships, free courses, and internships.',
      backToOpportunitiesButton: 'Browse All Opportunities',
      overviewHeading: 'Project Overview',
      overviewText:
        'Opportunity Gate (بوّابة الفرص) is a bilingual (Arabic and English) web application designed specifically for Yemeni students to access verified educational and training opportunities from official sources. It prioritizes simplicity, fast navigation, and offline access to cached data.',
      problemHeading: 'Problem Statement',
      problemText:
        'Yemeni students face significant challenges finding reliable opportunities because official announcements are scattered across websites and social media, often mixed with unverified or expired links. Language barriers on English-only portals and frequent internet outages further hinder browsing heavy websites and cause missed deadlines.',
      targetUsersHeading: 'Target Users',
      targetUsers: [
        {
          title: 'Yemeni University Students',
          description:
            'Undergraduate and graduate students seeking scholarships, exchange programs, and specialized training.',
        },
        {
          title: 'Yemeni High School Graduates',
          description:
            'Applicants looking for undergraduate scholarships and foundational free courses.',
        },
        {
          title: 'Recent Yemeni Graduates',
          description:
            'Graduates pursuing internships and free certification courses.',
        },
      ],
      objectivesHeading: 'Project Objectives',
      objectives: [
        'Centralize verified scholarships, free courses, and internships in one accessible web platform.',
        'Provide a complete bilingual interface supporting Arabic (RTL) and English (LTR).',
        'Enable fast keyword search and filtering by field of study, country, study level, and deadline.',
        'Highlight approaching deadlines by calculating and displaying remaining days directly in the app.',
        'Ensure offline access to previously cached opportunities and saved favorites.',
      ],
      featuresHeading: 'Core Features',
      features: [
        {
          title: 'Structured Opportunity Listing',
          description:
            'Clear categorization of scholarships, free courses, and internships with status and funding badges.',
        },
        {
          title: 'Search & Multi-Faceted Filtering',
          description:
            'Instant keyword search and filters for field of study, country/scope, study level, and delivery mode.',
        },
        {
          title: 'Comprehensive Details View',
          description:
            'Full eligibility criteria, benefits, verification date, and direct official source links.',
        },
        {
          title: 'Local Favorites Management',
          description:
            'Bookmark preferred opportunities locally in the browser for quick access without needing an account.',
        },
        {
          title: 'In-App Deadline Indicators',
          description:
            'Automatic calculation of remaining days and visual highlights for closing-soon opportunities.',
        },
        {
          title: 'Bilingual & Offline-Capable',
          description:
            'Instant switching between Arabic and English with local caching for reliable access during outages.',
        },
      ],
      techHeading: 'Technology Stack',
      techIntro:
        'The platform uses a clean, lightweight stack with all dependencies installed locally and zero external CDN requests:',
      techStack: [
        {
          label: 'Frontend & Styling',
          value: 'React 18 + TypeScript + HTML5 + CSS3',
        },
        {
          label: 'Build Tooling',
          value: 'Vite (configured for GitHub Pages)',
        },
        {
          label: 'Data & Client Storage',
          value: 'Static JSON + LocalStorage',
        },
        {
          label: 'Offline Support',
          value: 'Service Worker (Cache Storage)',
        },
        {
          label: 'Version Control & Hosting',
          value: 'Git + GitHub + GitHub Pages',
        },
      ],
      dataIntegrityHeading: 'Data Integrity & Verification',
      dataIntegrityText:
        'Every listed opportunity relies exclusively on official sources and includes a valid official source URL and verification date. Unverified or mock data is strictly prohibited.',
      offlineHeading: 'How Offline Support Works',
      offlineText:
        'A Service Worker caches the core application shell and the verified dataset (opportunities.json), while saved favorites and language preferences are persisted in LocalStorage so students can review cached opportunities even without an active internet connection.',
      scopeHeading: 'Scope & Disclaimer',
      scopeText:
        'Opportunity Gate is an informational discovery platform linking to official providers. It does not offer user accounts, in-app application submissions, or email/push notifications, and it is not a granting organization.',
    },
  },
};

/**
 * Formats the remaining calendar days and derived status into a localized human-readable label.
 */
export function formatRemainingDays(
  remainingDays: number | null,
  status: DerivedOpportunityStatus,
  language: SupportedLanguage,
): string {
  if (status === 'unspecified') {
    return language === 'ar'
      ? 'الموعد غير محدد في المصدر'
      : 'Deadline not specified';
  }

  if (remainingDays === null) {
    return language === 'ar'
      ? 'التقديم مفتوح (مستمر)'
      : 'Rolling admission (Open)';
  }

  if (remainingDays < 0) {
    const abs = Math.abs(remainingDays);
    if (language === 'ar') {
      if (abs === 1) return 'انتهى منذ يوم واحد';
      if (abs === 2) return 'انتهى منذ يومين';
      if (abs >= 3 && abs <= 10) return `انتهى منذ ${abs} أيام`;
      return `انتهى منذ ${abs} يوماً`;
    }
    return abs === 1 ? 'Expired 1 day ago' : `Expired ${abs} days ago`;
  }

  if (remainingDays === 0) {
    return language === 'ar' ? 'ينتهي اليوم' : 'Closes today';
  }

  if (language === 'ar') {
    if (remainingDays === 1) return 'بقي يوم واحد';
    if (remainingDays === 2) return 'بقي يومان';
    if (remainingDays >= 3 && remainingDays <= 10) {
      return `بقيت ${remainingDays} أيام`;
    }
    return `بقي ${remainingDays} يوماً`;
  }

  return remainingDays === 1 ? '1 day left' : `${remainingDays} days left`;
}
