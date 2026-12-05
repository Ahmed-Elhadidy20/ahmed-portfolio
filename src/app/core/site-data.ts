export interface ServiceItem {
  id: 'landing' | 'site' | 'video';
  price: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  featuresAr: string[];
  featuresEn: string[];
  waTextAr: string;
  waTextEn: string;
}

export interface Project {
  id: string;
  kickerAr: string;
  kickerEn: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  builtAr: string[];
  builtEn: string[];
  stack: string[];
  url: string;
  image: string;
  imageAltAr: string;
  imageAltEn: string;
}

export interface ExperienceItem {
  periodAr: string;
  periodEn: string;
  titleAr: string;
  titleEn: string;
  placeAr: string;
  placeEn: string;
  noteAr?: string;
  noteEn?: string;
}

export const PROFILE = {
  nameAr: 'أحمد الحديدي',
  nameEn: 'Ahmed Elhadidy',
  roleAr: 'مطور واجهات أمامية',
  roleEn: 'Front-end developer',
  phoneLocal: '01000412617',
  phoneIntl: '201000412617',
  whatsapp: 'https://wa.me/201000412617',
  email: 'elhaddidiahmed@gmail.com',
  locationAr: 'المنصورة — مصر',
  locationEn: 'Mansoura, Egypt',
  photo: 'img/ahmed.jpg',
};

export function whatsappLink(text: string): string {
  return `${PROFILE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    periodAr: 'يناير 2023 – الآن',
    periodEn: 'Jan 2023 — present',
    titleAr: 'مطور Front-End',
    titleEn: 'Front-end developer',
    placeAr: 'عمل حر',
    placeEn: 'Freelance',
    noteAr: 'تصميم وتطوير مواقع وتطبيقات ويب متجاوبة باستخدام Angular و JavaScript.',
    noteEn: 'Designing and building responsive web apps with Angular and JavaScript.',
  },
  {
    periodAr: 'ديسمبر 2022 – يناير 2023',
    periodEn: 'Dec 2022 — Jan 2023',
    titleAr: 'شهادة أساسيات المواقع المتجاوبة',
    titleEn: 'Responsive web design certificate',
    placeAr: 'Coursera',
    placeEn: 'Coursera',
  },
  {
    periodAr: '2018 – 2022',
    periodEn: '2018 — 2022',
    titleAr: 'ليسانس في التاريخ — كلية اللغة العربية',
    titleEn: 'Licentiate in History, Faculty of Arabic Language',
    placeAr: 'جامعة الأزهر، المنصورة',
    placeEn: 'Al-Azhar University, Mansoura',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'landing',
    price: 30,
    titleAr: 'صفحة هبوط احترافية',
    titleEn: 'Landing page',
    descAr: 'صفحة واحدة تعرّف مشروعك وتحوّل الزائر لعميل: هيرو، خدمات، أسئلة شائعة، ونموذج تواصل.',
    descEn: 'One focused page that turns visitors into customers: hero, services, FAQ and a contact form.',
    featuresAr: [
      'تصميم متجاوب يبان صح على الموبايل',
      'عربي RTL أو إنجليزي',
      'نموذج تواصل يوصل على واتساب أو إيميل',
      'نشر مجاني على Cloudflare Pages',
    ],
    featuresEn: [
      'Responsive, mobile-first layout',
      'Arabic RTL or English',
      'Contact form wired to WhatsApp or email',
      'Free deployment on Cloudflare Pages',
    ],
    waTextAr: 'السلام عليكم أحمد، عايز صفحة هبوط (30$) لمشروعي.',
    waTextEn: 'Hi Ahmed, I want a landing page ($30) for my project.',
  },
  {
    id: 'site',
    price: 80,
    titleAr: 'موقع كامل أكبر',
    titleEn: 'Full website',
    descAr: 'موقع بعدة صفحات ولوحة تحكم بسيطة تدير منها المحتوى، مربوط بقاعدة بيانات Firebase.',
    descEn: 'A multi-page site with a simple admin panel to manage content, connected to Firebase.',
    featuresAr: [
      'عدة صفحات (رئيسية، خدمات، أعمال، تواصل)',
      'لوحة تحكم لإضافة وتعديل المحتوى',
      'Firebase (Firestore + Auth)',
      'تحسين أساسي لمحركات البحث',
    ],
    featuresEn: [
      'Multiple pages (home, services, work, contact)',
      'Admin panel to add and edit content',
      'Firebase (Firestore + Auth)',
      'Basic SEO setup',
    ],
    waTextAr: 'السلام عليكم أحمد، عايز موقع كامل (80$) لمشروعي.',
    waTextEn: 'Hi Ahmed, I want a full website ($80) for my project.',
  },
  {
    id: 'video',
    price: 20,
    titleAr: 'فيديو إعلاني بالذكاء الاصطناعي',
    titleEn: 'AI video ad',
    descAr: 'فيديو قصير ١٥–٣٠ ثانية لمشروعك: مشاهد مولّدة، تعليق صوتي، وترجمة على الشاشة.',
    descEn: 'A 15–30 second ad for your project: generated scenes, voiceover and on-screen captions.',
    featuresAr: [
      'مقاس عمودي جاهز للريلز والستوري',
      'تعليق صوتي عربي',
      'مونتاج وترجمة على الشاشة',
      'تسليم MP4 جاهز للنشر',
    ],
    featuresEn: [
      'Vertical format ready for reels and stories',
      'Arabic voiceover',
      'Editing and on-screen captions',
      'MP4 delivered ready to publish',
    ],
    waTextAr: 'السلام عليكم أحمد، عايز فيديو إعلاني بالذكاء الاصطناعي (20$).',
    waTextEn: 'Hi Ahmed, I want an AI video ad ($20).',
  },
];

export const STACK: string[] = [
  'Angular',
  'TypeScript',
  'HTML5',
  'CSS3 / SCSS',
  'JavaScript',
  'RxJS',
  'Bootstrap',
  'Firebase',
  'Git & GitHub',
  'Cloudflare Pages',
  'WordPress',
];

export const SEED_PROJECTS: Project[] = [
  {
    id: 'admin',
    kickerAr: 'أداة إدارة · نسخة تجريبية حية',
    kickerEn: 'Internal tool · live demo',
    titleAr: 'لوحة تحكم إدارية',
    titleEn: 'Admin dashboard',
    summaryAr: 'لوحة إدارة عربية لمشروع صغير: المبيعات والطلبات في نظرة واحدة، مع جداول لإدارة المنتجات والطلبات والعملاء.',
    summaryEn: 'An Arabic admin panel for a small business: revenue and orders at a glance, with tables to manage products, orders and customers.',
    builtAr: [
      'واجهة داكنة RTL مبنية من الصفر بـ Angular',
      'كروت مؤشرات، رسم بياني خطي، وتوزيع المبيعات حسب القسم',
      'جدول طلبات بحالات ملوّنة وترتيب',
      'منشورة كتطبيق ثابت على Cloudflare Pages',
    ],
    builtEn: [
      'Dark RTL interface built from scratch in Angular',
      'KPI cards, an area chart and a category breakdown',
      'Orders table with status chips and sorting',
      'Shipped as a static app on Cloudflare Pages',
    ],
    stack: ['Angular', 'TypeScript', 'SCSS', 'Charts'],
    url: 'https://eh-admin-dashboard.pages.dev',
    image: 'img/projects/admin.jpg',
    imageAltAr: 'لقطة من لوحة التحكم الإدارية: كروت إحصائيات ورسم بياني وجدول طلبات',
    imageAltEn: 'Screenshot of the admin dashboard with stat cards, a revenue chart and an orders table',
  },
  {
    id: 'pos',
    kickerAr: 'أداة بيع · نسخة تجريبية حية',
    kickerEn: 'Retail tool · live demo',
    titleAr: 'نظام كاشير (POS)',
    titleEn: 'Point of sale',
    summaryAr: 'شاشة كاشير لمحل صغير: ابحث عن المنتج، ضيفه للسلة، وأقفل الفاتورة بإجمالي متحدّث لحظيًا.',
    summaryEn: 'A cashier screen for a small shop: find a product, add it to the cart, and close the sale with a live total.',
    builtAr: [
      'شبكة منتجات بالبحث والأقسام',
      'سلة بتحكم في الكميات وإجمالي لحظي',
      'ملخص طلب جاهز للطباعة',
      'تخطيط RTL يشتغل بالكيبورد',
    ],
    builtEn: [
      'Product grid with search and categories',
      'Cart with quantity controls and a live total',
      'Order summary ready to print',
      'Keyboard-friendly RTL layout',
    ],
    stack: ['Angular', 'TypeScript'],
    url: 'https://eh-pos.pages.dev',
    image: 'img/projects/pos.jpg',
    imageAltAr: 'لقطة من شاشة الكاشير: شبكة منتجات وسلة على الجانب',
    imageAltEn: 'Screenshot of the point-of-sale screen with a product grid and a cart panel',
  },
  {
    id: 'clinic',
    kickerAr: 'تطبيق تشغيل · نسخة تجريبية حية',
    kickerEn: 'Operations app · live demo',
    titleAr: 'نظام إدارة عيادة',
    titleEn: 'Clinic management',
    summaryAr: 'مواعيد المرضى وأرقام اليوم في شاشة واحدة يقدر موظف الاستقبال يستخدمها من غير تدريب.',
    summaryEn: 'Appointments, patients and the day\'s numbers in one screen a receptionist can use without training.',
    builtAr: [
      'مواعيد اليوم وحالتها في نظرة واحدة',
      'سجلات المرضى وقائمة المواعيد',
      'نماذج وجداول عربية RTL',
      'رسم بياني يلخّص الأسبوع',
    ],
    builtEn: [
      'Today\'s appointments and their status at a glance',
      'Patient records and the appointment list',
      'Arabic RTL forms and tables',
      'A chart summarising the week',
    ],
    stack: ['Angular', 'TypeScript', 'RTL'],
    url: 'https://eh-clinic.pages.dev',
    image: 'img/projects/clinic.jpg',
    imageAltAr: 'لقطة من نظام العيادة: مواعيد اليوم ورسم بياني وجدول',
    imageAltEn: 'Screenshot of the clinic system with today\'s appointments, a chart and a table',
  },
  {
    id: 'store',
    kickerAr: 'متجر إلكتروني · مباشر',
    kickerEn: 'E-commerce · live',
    titleAr: 'متجر فيوتشر لاب',
    titleEn: 'Future Lab store',
    summaryAr: 'متجر إلكترونيات كامل: كتالوج وأقسام، سلة جانبية، وطلب بيوصل على واتساب برسالة جاهزة.',
    summaryEn: 'A full electronics storefront: catalogue with categories, a side cart, and checkout that lands on WhatsApp as a prepared message.',
    builtAr: [
      'كتالوج منتجات بأقسام وكروت أسعار',
      'سلة جانبية بالكميات والإجمالي',
      'إرسال الطلب على واتساب برسالة مجهزة',
      'منشور على Cloudflare Pages',
    ],
    builtEn: [
      'Catalogue with categories and price cards',
      'Side cart with quantities and totals',
      'Order handoff to WhatsApp with a prepared message',
      'Deployed on Cloudflare Pages',
    ],
    stack: ['Angular', 'Cloudflare Pages'],
    url: 'https://futurelab-balqas.pages.dev/',
    image: 'img/projects/store.jpg',
    imageAltAr: 'لقطة من متجر فيوتشر لاب: هيرو وصفحة منتجات',
    imageAltEn: 'Screenshot of the Future Lab store homepage with a hero and product cards',
  },
  {
    id: 'egw',
    kickerAr: 'موقع وكالة · مباشر',
    kickerEn: 'Agency site · live',
    titleAr: 'موقع EH للخدمات الرقمية',
    titleEn: 'EH agency site',
    summaryAr: 'موقعي الإنجليزي لوكالة خدمات رقمية: هيرو بيشرح الفكرة، ستة أقسام خدمات، وطريق تواصل من أي صفحة.',
    summaryEn: 'My own English marketing site for a digital services agency: a hero that carries the pitch, six service sections, and a contact route from any page.',
    builtAr: [
      'مبني بـ Angular 17 على مكوّنات',
      'تخطيط إنجليزي LTR لوكالة خدمات رقمية',
      'ستة أقسام خدمات على نفس نظام التصميم',
      'منشور على Cloudflare Pages',
    ],
    builtEn: [
      'Angular 17, component-based build',
      'English LTR layout for a digital services agency',
      'Six service sections sharing one layout system',
      'Deployed on Cloudflare Pages',
    ],
    stack: ['Angular', 'TypeScript'],
    url: 'https://egworlawide.pages.dev',
    image: 'img/projects/egw.jpg',
    imageAltAr: 'لقطة من موقع EH: صورة هيرو وقائمة خدمات',
    imageAltEn: 'Screenshot of the EH agency site with a hero image and the service navigation',
  },
  {
    id: 'wp',
    kickerAr: 'موقع بإدارة محتوى · مباشر',
    kickerEn: 'Content-managed site · live',
    titleAr: 'موقعي على ووردبريس',
    titleEn: 'WordPress business site',
    summaryAr: 'موقعي الشخصي على ووردبريس: صفحات بلغتين، قائمة خدمات، أعمال مختارة، وزر واتساب، وكل حاجة تتعدل من لوحة التحكم من غير كود.',
    summaryEn: 'My own business site, run on WordPress: bilingual pages, a services list, project highlights and a WhatsApp button, all editable from the dashboard without touching code.',
    builtAr: [
      'ووردبريس، والمحتوى بيتدار من لوحة التحكم',
      'محتوى عربي وإنجليزي بدعم RTL',
      'صفحات خدمات وأعمال وتواصل',
      'زر واتساب في الهيدر',
    ],
    builtEn: [
      'WordPress, content managed from the dashboard',
      'Arabic and English content with RTL support',
      'Services, work and contact pages',
      'WhatsApp contact in the header',
    ],
    stack: ['WordPress', 'RTL'],
    url: 'https://ahmedalhdidy7.wordpress.com',
    image: 'img/projects/wp.jpg',
    imageAltAr: 'لقطة من موقع ووردبريس: هيرو بلغتين وأزرار واتساب',
    imageAltEn: 'Screenshot of the WordPress site with a bilingual hero and WhatsApp buttons',
  },
];
