# بوّابة الفرص | Opportunity Gate

**منصة ويب ثنائية اللغة (العربية والإنجليزية) للوصول إلى المنح الدراسية والدورات المجانية وفرص التدريب الموثقة للطلاب اليمنيين.**  
**A bilingual (Arabic and English) web platform for Yemeni students to discover verified scholarships, free courses, and internships.**

- **النسخة المنشورة / Live Demo:** <https://ibrahim-alamah.github.io/opportunity-gate/>

---

## القسم العربي

### 1. تعريف المشروع
**بوّابة الفرص (Opportunity Gate)** هو تطبيق ويب خفيف الوزن وثنائي اللغة (العربية والإنجليزية، مع اعتماد العربية `RTL` لغةً افتراضية)، صُمّم لتمكين الطلاب اليمنيين من البحث والوصول إلى المنح الدراسية، والدورات المجانية، وفرص التدريب الموثقة من مصادرها الرسمية. يعتمد التطبيق على بنية ثابتة خالية من الاعتماد على الخوادم الخلفية أو شبكات توصيل المحتوى الخارجية (`CDN`)، مع دعم العمل دون اتصال بالإنترنت.

### 2. المشكلة التي يعالجها المشروع
يعاني الطلاب اليمنيون من تشتت إعلانات المنح والدورات والتدريب عبر مواقع ومنصات متعددة، واختلاطها أحياناً بروابط غير موثقة أو منتهية الصلاحية. كما تشكّل البوابات الأجنبية حاجزاً لغوياً، في حين يؤدي ضعف أو انقطاع الإنترنت المتكرر في اليمن إلى صعوبة تصفح المواقع الثقيلة وفوات المواعيد النهائية للتقديم.

### 3. المستخدم المستهدف
- **طلاب الجامعات اليمنيون:** طلاب البكالوريوس والدراسات العليا الباحثون عن منح دراسية وبرامج تبادل وتدريب تخصصي.
- **خريجو الثانوية العامة:** المتقدمون الباحثون عن منح البكالوريوس والدورات التأسيسية المجانية.
- **حديثو التخرج:** الباحثون عن فرص التدريب العملي والدورات والشهادات المجانية.

### 4. أهداف المشروع
1. تجميع المنح الدراسية والدورات المجانية وفرص التدريب الموثقة في منصة واحدة سهلة الوصول.
2. توفير واجهة ثنائية اللغة تدعم العربية (`RTL`) والإنجليزية (`LTR`) بسلاسة.
3. تمكين البحث السريع والتصفية حسب نوع الفرصة، والتخصص، والدولة أو النطاق، والمرحلة الدراسية، وحالة الموعد النهائي، ونمط الحضور.
4. إبراز المواعيد النهائية القريبة عبر حساب الأيام المتبقية وعرضها مباشرة داخل التطبيق.
5. ضمان الوصول دون اتصال بالإنترنت إلى الفرص المخزنة مؤقتاً وقائمة المفضلة المحفوظة.

### 5. الميزات الأساسية
- **عرض منظم للفرص:** تصنيف واضح للمنح الدراسية، والدورات المجانية، وفرص التدريب مع شارات الحالة ونوع التمويل.
- **بحث وتصفية وترتيب:** بحث نصي فوري وفلاتر متعددة مع خيارات ترتيب حسب أقرب موعد نهائي، أو أحدث توثيق، أو الترتيب الأبجدي.
- **صفحة تفاصيل شاملة:** عرض نبذة الفرصة، وشروط الأهلية، والمزايا، والتخصصات، وتاريخ التحقق، والرابط الرسمي المباشر للتقديم.
- **صفحة «عن المشروع»:** صفحة تعريفية مدمجة داخل التطبيق تشرح أهداف المنصة وتقنياتها وآلية التحقق والعمل دون اتصال.
- **إدارة المفضلة محلياً:** حفظ الفرص المهمة في المتصفح عبر `LocalStorage` دون الحاجة إلى إنشاء حساب.
- **مؤشرات المواعيد النهائية داخل التطبيق:** حساب الأيام المتبقية تلقائياً وتمييز الفرص التي ينتهي التقديم عليها قريباً.
- **دعم ثنائي اللغة ومتجاوب:** تبديل فوري بين العربية (`RTL`) والإنجليزية (`LTR`) وتصميم متجاوب يعمل ابتداءً من عرض `360px`.
- **العمل دون اتصال بالإنترنت:** عرض البيانات المخزنة مؤقتاً وقائمة المفضلة عند انقطاع الاتصال.

### 6. التقنيات المستخدمة
- **الواجهة والبرمجة:** `React 18`، `TypeScript`، `HTML5`، `CSS3` (باستخدام الخصائص المنطقية `Logical Properties` لدعم `RTL/LTR` دون مكتبات خارجية أو `CDN`).
- **أداة البناء والتطوير:** `Vite` (مع إعداد `base: './'` وحقن سياسة أمان المحتوى `CSP` أثناء البناء للتوافق مع `GitHub Pages`).
- **البيانات والتخزين المحلي:** ملف `JSON` ثابت (`public/data/opportunities.json`) + `LocalStorage`.
- **العمل دون اتصال:** `Service Worker` (`public/sw.js`) مع `Cache Storage`.
- **التحكم بالإصدارات والنشر:** `Git` و`GitHub` و`GitHub Pages`.

### 7. طريقة التثبيت
تأكد من تثبيت `Node.js` (يُوصى بالإصدار `22.18+` أو `24` كما في بيئة التطوير ومسارات `GitHub Actions` لدعم تشغيل ملفات TypeScript والاختبارات عبر `node` مباشرة) ثم نفّذ:

```bash
git clone https://github.com/ibrahim-alamah/opportunity-gate.git
cd opportunity-gate
npm install
```

### 8. التشغيل المحلي والمعاينة
- **تشغيل خادم التطوير المحلي:**
  ```bash
  npm run dev
  ```
- **فحص الأنواع وبناء نسخة الإنتاج:**
  ```bash
  npm run typecheck
  npm run build
  ```
- **معاينة نسخة الإنتاج محلياً (مناسب لاختبار `Service Worker`):**
  ```bash
  npm run preview
  ```

### 9. تشغيل الاختبارات
- **فحص الأنواع باستخدام TypeScript (`tsc --noEmit`) للتحقق من خلو الكود من أخطاء الأنواع:**
  ```bash
  npm run typecheck
  ```
- **تشغيل الاختبارات الوظيفية (تغطي التصفية، المفضلة، الترجمات، `Service Worker`، وسياسة `CSP`):**
  ```bash
  npm run test:functional
  ```
- **تشغيل الاختبار الذاتي لسكربت التحقق من البيانات:**
  ```bash
  npm run test:data
  ```

### 10. التحقق من البيانات ومراقبتها
تخضع جميع الفرص لقواعد صارمة تمنع اختلاق أي بيانات أو روابط غير رسمية، مع إلزامية وجود رابط مصدر رسمي وتاريخ تحقق:
- **التحقق من صحة ملف البيانات (`public/data/opportunities.json`):**
  ```bash
  npm run validate:data
  ```
- **مراقبة صلاحية الروابط والمواعيد النهائية:**
  ```bash
  npm run monitor:data
  ```

### 11. شرح آلية العمل دون اتصال (`Service Worker` + `LocalStorage`)
- **`Service Worker` (`public/sw.js`):** عند أول زيارة متصلة بالإنترنت، يقوم بتخزين ملفات الواجهة الأساسية (`index.html` وملفات `JS/CSS` المبنية) في ذاكرة التخزين المؤقت `opportunity-gate-shell-v1`، وتخزين ملف البيانات `data/opportunities.json` في `opportunity-gate-data-v1` مع مهلة زمنية للشبكة والرجوع التلقائي للنسخة المخزنة عند الانقطاع.
- **`LocalStorage`:** تُحفظ اختيارات المستخدم المحلية بشكل دائم في المتصفح عبر مفتاحي:
  - `opportunity_gate_lang`: لحفظ تفضيل اللغة (`ar` أو `en`).
  - `opportunity_gate_favorites`: لحفظ معرّفات الفرص المفضلة وعرضها في تبويب «المفضلة» حتى بدون اتصال.

### 12. رابط النسخة المنشورة
يمكن تصفح النسخة الحية المنشورة عبر `GitHub Pages` من خلال الرابط:
<https://ibrahim-alamah.github.io/opportunity-gate/>

### 13. بنية المشروع الأساسية
```text
opportunity-gate/
├── .github/workflows/       # مسارات النشر والمراقبة التلقائية (GitHub Actions)
├── public/
│   ├── data/
│   │   └── opportunities.json  # قاعدة بيانات الفرص الموثقة
│   └── sw.js                   # Service Worker لدعم العمل دون اتصال
├── schemas/
│   └── opportunities.schema.json # مخطط التحقق من بنية بيانات الفرص (JSON Schema)
├── scripts/
│   ├── validate-data.ts        # التحقق من بنية وصحة بيانات الفرص
│   └── monitor-opportunities.ts # مراقبة حالة الروابط والمواعيد النهائية
├── src/
│   ├── components/
│   │   ├── layout/             # Header.tsx و Footer.tsx
│   │   └── AboutPage.tsx       # صفحة «عن المشروع / About»
│   ├── context/                # LanguageContext.tsx (إدارة اللغة والاتجاه)
│   ├── hooks/                  # useOpportunitiesData.ts و useFavorites.ts
│   ├── i18n/                   # translations.ts (الترجمات العربية والإنجليزية)
│   ├── styles/                 # variables.css, global.css, layout.css, components.css
│   ├── types/                  # contracts.ts و opportunity.ts
│   ├── utils/                  # filterOpportunities.ts, validateOpportunities.ts, dataUrl.ts, registerServiceWorker.ts
│   ├── App.tsx                 # المكوّن الرئيسي للتطبيق
│   └── main.tsx                # نقطة الدخول وتسجيل Service Worker
├── tests/                      # الاختبارات الوظيفية (node --test)
├── AGENTS.md                   # قواعد المشروع وضوابط العمل الآمن
├── index.html
├── package.json
├── Project_Reflection.docx     # ملف التأمل النهائي للمشروع
├── proposal.md                 # مقترح المشروع
├── tsconfig.json
└── vite.config.ts
```

---

## English Section

### 1. Project Overview
**Opportunity Gate (بوّابة الفرص)** is a lightweight, bilingual (Arabic and English, with Arabic `RTL` as default) web application designed for Yemeni students to search and access verified scholarships, free courses, and internships from official sources. The application runs as a static frontend with zero external CDN dependencies and supports offline access.

### 2. Problem Statement
Yemeni students struggle to find reliable educational and training opportunities because official announcements are scattered across websites and social media, often mixed with unverified or expired links. English-only portals create language barriers, while frequent internet outages in Yemen hinder browsing heavy websites and cause missed application deadlines.

### 3. Target Users
- **Yemeni University Students:** Undergraduate and graduate students seeking scholarships, exchange programs, and specialized training.
- **Yemeni High School Graduates:** Applicants looking for undergraduate scholarships and foundational free courses.
- **Recent Yemeni Graduates:** Graduates pursuing internships and free certification courses.

### 4. Project Objectives
1. Centralize verified scholarships, free courses, and internships in one accessible web platform.
2. Provide a bilingual interface supporting Arabic (`RTL`) and English (`LTR`).
3. Enable fast search and filtering by category, field of study, country/scope, study level, deadline status, and delivery mode.
4. Highlight approaching deadlines by calculating and displaying remaining days directly inside the application.
5. Ensure offline access to previously cached opportunities and saved favorites.

### 5. Core Features
- **Structured Opportunity Listing:** Organized display of scholarships, free courses, and internships with status and funding badges.
- **Search, Filtering & Sorting:** Instant keyword search, multi-faceted filters, and sorting by soonest deadline, most recently verified, or alphabetical title.
- **Opportunity Details View:** Comprehensive overview of eligibility criteria, benefits, fields of study, verification date, and direct official application link.
- **Integrated About Page:** Built-in bilingual page explaining the project's mission, objectives, stack, data integrity, and offline behavior.
- **Local Favorites Management:** Browser-based bookmarking via `LocalStorage` with no user account required.
- **In-App Deadline Indicators:** Automatic calculation of remaining days and visual highlights for closing-soon opportunities.
- **Bilingual & Responsive UI:** Instant switching between Arabic (`RTL`) and English (`LTR`), responsive from `360px` viewport width and up.
- **Offline Capability:** Access cached opportunities and saved favorites without an internet connection.

### 6. Technology Stack
- **Frontend & Styling:** `React 18`, `TypeScript`, `HTML5`, `CSS3` (using CSS Logical Properties for `RTL/LTR`, zero external CDNs).
- **Build Tooling:** `Vite` (configured with `base: './'` and production `CSP` injection for `GitHub Pages`).
- **Data & Client Storage:** Static `JSON` (`public/data/opportunities.json`) + `LocalStorage`.
- **Offline Support:** `Service Worker` (`public/sw.js`) backed by `Cache Storage`.
- **Version Control & Hosting:** `Git`, `GitHub`, and `GitHub Pages`.

### 7. Installation
Ensure `Node.js` (`v22.18+` or `v24`, matching the development environment and `GitHub Actions` workflows for native TypeScript execution and `node --test`) is installed, then run:

```bash
git clone https://github.com/ibrahim-alamah/opportunity-gate.git
cd opportunity-gate
npm install
```

### 8. Local Development & Preview
- **Start local development server:**
  ```bash
  npm run dev
  ```
- **Typecheck and build for production:**
  ```bash
  npm run typecheck
  npm run build
  ```
- **Preview production build locally (recommended for testing the Service Worker):**
  ```bash
  npm run preview
  ```

### 9. Running Tests
- **Run TypeScript type checking (`tsc --noEmit`) to verify type safety across the codebase:**
  ```bash
  npm run typecheck
  ```
- **Run functional unit/integration tests:**
  ```bash
  npm run test:functional
  ```
- **Run data validator self-tests:**
  ```bash
  npm run test:data
  ```

### 10. Data Validation & Monitoring
Every opportunity record must rely on official sources and include a valid official URL and verification date:
- **Validate the dataset (`public/data/opportunities.json`):**
  ```bash
  npm run validate:data
  ```
- **Monitor opportunity links and deadlines:**
  ```bash
  npm run monitor:data
  ```

### 11. Offline Architecture (`Service Worker` + `LocalStorage`)
- **`Service Worker` (`public/sw.js`):** Caches the core application shell (`index.html` and built `JS/CSS` assets) in `opportunity-gate-shell-v1` and caches `data/opportunities.json` in `opportunity-gate-data-v1` with a network timeout and cache fallback when offline.
- **`LocalStorage`:** Persists user preferences and bookmarks locally under:
  - `opportunity_gate_lang`: Selected interface language (`ar` or `en`).
  - `opportunity_gate_favorites`: Saved opportunity IDs accessible in the Favorites tab even while offline.

### 12. Live Deployment
The deployed application is available on `GitHub Pages` at:
<https://ibrahim-alamah.github.io/opportunity-gate/>

### 13. Project Structure
```text
opportunity-gate/
├── .github/workflows/       # GitHub Actions workflows for deploy & monitoring
├── public/
│   ├── data/
│   │   └── opportunities.json  # Verified opportunities dataset
│   └── sw.js                   # Service Worker for offline caching
├── schemas/
│   └── opportunities.schema.json # JSON Schema for opportunities dataset validation
├── scripts/
│   ├── validate-data.ts        # Dataset schema & integrity validator
│   └── monitor-opportunities.ts # Link & deadline monitor script
├── src/
│   ├── components/
│   │   ├── layout/             # Header.tsx & Footer.tsx
│   │   └── AboutPage.tsx       # Bilingual About page component
│   ├── context/                # LanguageContext.tsx (RTL/LTR & i18n state)
│   ├── hooks/                  # useOpportunitiesData.ts & useFavorites.ts
│   ├── i18n/                   # translations.ts (Arabic & English strings)
│   ├── styles/                 # variables.css, global.css, layout.css, components.css
│   ├── types/                  # contracts.ts & opportunity.ts
│   ├── utils/                  # filterOpportunities.ts, validateOpportunities.ts, dataUrl.ts, registerServiceWorker.ts
│   ├── App.tsx                 # Main application shell & view routing
│   └── main.tsx                # Entry point & Service Worker registration
├── tests/                      # Functional test suite (node --test)
├── AGENTS.md                   # Project rules and safe-development constraints
├── index.html
├── package.json
├── Project_Reflection.docx     # Final project reflection document
├── proposal.md                 # Project proposal
├── tsconfig.json
└── vite.config.ts
```
