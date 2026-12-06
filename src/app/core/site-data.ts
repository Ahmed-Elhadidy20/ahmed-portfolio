export interface ServiceItem {
  id: string;
  price?: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  featuresAr: string[];
  featuresEn: string[];
  waTextAr: string;
  waTextEn: string;
}

/**
 * Real GitHub repos for the case studies, by project id.
 * Only repos that actually exist are listed; the WordPress site has no repo.
 */
export const REPO_BY_ID: Record<string, string> = {
  admin: 'https://github.com/Ahmed-Elhadidy20/eh-admin-dashboard',
  pos: 'https://github.com/Ahmed-Elhadidy20/eh-pos-system',
  clinic: 'https://github.com/Ahmed-Elhadidy20/eh-clinic-system',
  store: 'https://github.com/Ahmed-Elhadidy20/future-lab-store',
  egw: 'https://github.com/Ahmed-Elhadidy20/EGW',
};

export interface Project {
  id: string;
  kickerAr: string;
  kickerEn: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  problemAr: string;
  problemEn: string;
  resultAr: string;
  resultEn: string;
  builtAr: string[];
  builtEn: string[];
  stack: string[];
  url: string;
  repo?: string;
  video?: string;
  poster?: string;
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
  linkedin: 'https://www.linkedin.com/in/ahmed-elhdidy-81307035a',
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
    waTextAr: 'السلام عليكم أحمد، عايز صفحة هبوط (تبدأ من 30 دولار) لمشروعي.',
    waTextEn: 'Hi Ahmed, I want a landing page (from $30) for my project.',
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
    waTextAr: 'السلام عليكم أحمد، عايز موقع كامل (تبدأ من 80 دولار) لمشروعي.',
    waTextEn: 'Hi Ahmed, I want a full website (from $80) for my project.',
  },
  {
    id: 'video',
    price: 25,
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
    waTextAr: 'السلام عليكم أحمد، عايز فيديو إعلاني بالذكاء الاصطناعي (تبدأ من 25 دولار).',
    waTextEn: 'Hi Ahmed, I want an AI video ad (from $25).',
  },
  {
    id: 'systems',
    price: 350,
    titleAr: 'أنظمة إدارة الأعمال',
    titleEn: 'Business management systems',
    descAr: 'نظام واحد يدير شغل المكان اليومي: العملاء، الطلبات، المخزون والأرقام — مبني على أنجولار وقاعدة بيانات Firebase.',
    descEn: 'One system for the daily running of a business: customers, orders, stock and the numbers, built on Angular and Firebase.',
    featuresAr: [
      'شاشات لإدخال البيانات ومتابعتها',
      'أرقام اليوم وتقارير في نظرة واحدة',
      'صلاحيات لكل مستخدم',
      'واجهة عربية RTL كاملة',
    ],
    featuresEn: [
      'Screens to enter and follow the data',
      "Today's numbers and reports at a glance",
      'A role for each user',
      'Full Arabic RTL interface',
    ],
    waTextAr: 'السلام عليكم أحمد، محتاج نظام إدارة أعمال لمشروعي (تبدأ من 350 دولار).',
    waTextEn: 'Hi Ahmed, I need a business management system (from $350).',
  },
  {
    id: 'pos',
    price: 250,
    titleAr: 'أنظمة كاشير (POS)',
    titleEn: 'POS systems',
    descAr: 'كاشير يشتغل على الكمبيوتر أو التابلت: بيع سريع، فاتورة، ومتابعة الأصناف والمبيعات — نفس اللي بنيته وشغّال في نظام الكاشير على الموقع.',
    descEn: 'A till that runs on a computer or tablet: fast selling, receipts, and stock and sales you can follow. The same build as the live POS system on this site.',
    featuresAr: [
      'بيع بالأصناف السريعة والباركود',
      'فاتورة وطباعة',
      'متابعة المخزون بعد كل بيع',
      'تقرير مبيعات اليوم',
    ],
    featuresEn: [
      'Quick-item and barcode selling',
      'Receipt and printing',
      'Stock that moves with every sale',
      'A daily sales report',
    ],
    waTextAr: 'السلام عليكم أحمد، محتاج نظام كاشير لمحلي (تبدأ من 250 دولار).',
    waTextEn: 'Hi Ahmed, I need a POS system (from $250).',
  },
  {
    id: 'dashboard',
    price: 150,
    titleAr: 'لوحات تحكم إدارية',
    titleEn: 'Admin dashboards',
    descAr: 'لوحة واحدة تجمع أرقام الشغل: الإيراد، الطلبات، المخزون، والرسوم البيانية — بدل ما تفتح خمس شيتات.',
    descEn: 'One screen that pulls the numbers together: revenue, orders, stock and charts, instead of five spreadsheets.',
    featuresAr: [
      'رسوم بيانية للاتجاهات',
      'جداول بفلترة وبحث',
      'تعديل البيانات من نفس المكان',
      'تعمل على الموبايل',
    ],
    featuresEn: [
      'Charts for the trends',
      'Tables with filter and search',
      'Edit the data from the same screen',
      'Works on a phone',
    ],
    waTextAr: 'السلام عليكم أحمد، محتاج لوحة تحكم إدارية لمشروعي (تبدأ من 150 دولار).',
    waTextEn: 'Hi Ahmed, I need an admin dashboard (from $150).',
  },
  {
    id: 'ecommerce',
    price: 200,
    titleAr: 'متاجر إلكترونية',
    titleEn: 'E-commerce websites',
    descAr: 'متجر يعرض المنتجات ويستقبل الطلبات: صفحة منتج، سلة، وإتمام طلب، مع لوحة لإدارة المنتجات.',
    descEn: 'A store that shows the products and takes orders: product page, cart and checkout, with a panel to manage the products.',
    featuresAr: [
      'كتالوج منتجات بالصور',
      'سلة وإتمام الطلب',
      'الطلب يوصل على واتساب أو إيميل',
      'إدارة المنتجات من لوحة تحكم',
    ],
    featuresEn: [
      'A product catalogue with photos',
      'Cart and checkout',
      'Orders arrive on WhatsApp or email',
      'Manage the products from a panel',
    ],
    waTextAr: 'السلام عليكم أحمد، محتاج متجر إلكتروني لمشروعي (تبدأ من 200 دولار).',
    waTextEn: 'Hi Ahmed, I need an online store (from $200).',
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
    kickerAr: 'تجربة · مباشر',
    kickerEn: 'Demo · live',
    titleAr: 'لوحة تحكم إدارية',
    titleEn: 'Admin dashboard',
    problemAr: 'المحلات الصغيرة بتتابع الطلبات والمنتجات والعملاء بين ورق وشات، من غير شاشة واحدة تشوف بيها يومك.',
    problemEn: 'Small shops track orders, products and customers across paper and chat, with no single view of the day.',
    resultAr: 'الإيراد والطلبات والمخزون في شاشة واحدة، من غير ما تفتح شيت.',
    resultEn: 'Revenue, orders and stock in one screen, without opening a spreadsheet.',
    summaryAr: 'لوحة إدارة عربية لمشروع صغير: المبيعات والطلبات في نظرة واحدة، مع جداول لإدارة المنتجات والطلبات والعملاء.',
    summaryEn: 'An Arabic admin panel for a small business: revenue and orders at a glance, with tables to manage products, orders and customers.',
    builtAr: ['واجهة داكنة RTL مبنية من الصفر بـ Angular', 'كروت مؤشرات، رسم بياني خطي، وتوزيع المبيعات حسب القسم', 'جدول طلبات بحالات ملوّنة وترتيب', 'منشورة كتطبيق ثابت على Cloudflare Pages'],
    builtEn: ['Dark RTL interface built from scratch in Angular', 'KPI cards, an area chart and a category breakdown', 'Orders table with status chips and sorting', 'Shipped as a static app on Cloudflare Pages'],
    stack: ['Angular', 'TypeScript', 'SCSS', 'Charts'],
    url: 'https://eh-admin-dashboard.pages.dev',
    image: 'img/projects/admin.jpg',
    imageAltAr: 'لقطة من لوحة التحكم الإدارية: كروت إحصائيات ورسم بياني وجدول طلبات',
    imageAltEn: 'Screenshot of the admin dashboard with stat cards, a revenue chart and an orders table',
  },
  {
    id: 'pos',
    kickerAr: 'تجربة · مباشر',
    kickerEn: 'Demo · live',
    titleAr: 'نظام كاشير (POS)',
    titleEn: 'Point of sale',
    problemAr: 'الكاشير محتاج يقفل البيعة بسرعة، من غير ما يدور على السعر أو يجمع بالإيد.',
    problemEn: 'A cashier needs to ring up a sale fast, without hunting for prices or adding totals by hand.',
    resultAr: 'البيعة بتتبني بالضغط على المنتجات، والإجمالي بيتحدث لحظيًا والفاتورة جاهزة للطباعة.',
    resultEn: 'A sale is built by tapping products, with the total updating live and a receipt ready to print.',
    summaryAr: 'شاشة كاشير لمحل صغير: ابحث عن المنتج، ضيفه للسلة، وأقفل الفاتورة بإجمالي متحدّث لحظيًا.',
    summaryEn: 'A cashier screen for a small shop: find a product, add it to the cart, and close the sale with a live total.',
    builtAr: ['شبكة منتجات بالبحث والأقسام', 'سلة بتحكم في الكميات وإجمالي لحظي', 'ملخص طلب جاهز للطباعة', 'تخطيط RTL يشتغل بالكيبورد'],
    builtEn: ['Product grid with search and categories', 'Cart with quantity controls and a live total', 'Order summary ready to print', 'Keyboard-friendly RTL layout'],
    stack: ['Angular', 'TypeScript'],
    url: 'https://eh-pos.pages.dev',
    image: 'img/projects/pos.jpg',
    imageAltAr: 'لقطة من شاشة الكاشير: شبكة منتجات وسلة على الجانب',
    imageAltEn: 'Screenshot of the point-of-sale screen with a product grid and a cart panel',
  },
  {
    id: 'clinic',
    kickerAr: 'تجربة · مباشر',
    kickerEn: 'Demo · live',
    titleAr: 'نظام إدارة عيادة',
    titleEn: 'Clinic management',
    problemAr: 'الاستقبال بيتعامل مع المواعيد وسجلات المرضى وأرقام اليوم، وغالبًا في أكتر من مكان.',
    problemEn: 'A reception desk juggles appointments, patient records and the day numbers, usually in more than one place.',
    resultAr: 'مواعيد النهارده وسجلات المرضى وملخص الأسبوع في شاشة واحدة، موظف الاستقبال يستخدمها من غير تدريب.',
    resultEn: "Today's appointments, patient records and a weekly summary in one screen a receptionist can use without training.",
    summaryAr: 'مواعيد المرضى وأرقام اليوم في شاشة واحدة.',
    summaryEn: 'Appointments, patients and the day numbers in one screen.',
    builtAr: ['مواعيد اليوم وحالتها في نظرة واحدة', 'سجلات المرضى وقائمة المواعيد', 'نماذج وجداول عربية RTL', 'رسم بياني يلخّص الأسبوع'],
    builtEn: ["Today's appointments and their status at a glance", 'Patient records and the appointment list', 'Arabic RTL forms and tables', 'A chart summarising the week'],
    stack: ['Angular', 'TypeScript', 'RTL'],
    url: 'https://eh-clinic.pages.dev',
    image: 'img/projects/clinic.jpg',
    imageAltAr: 'لقطة من نظام العيادة: مواعيد اليوم ورسم بياني وجدول',
    imageAltEn: "Screenshot of the clinic system with today's appointments, a chart and a table",
  },
  {
    id: 'store',
    kickerAr: 'متجري · مباشر',
    kickerEn: 'My own store · live',
    titleAr: 'متجر فيوتشر لاب',
    titleEn: 'Future Lab store',
    problemAr: 'محل الإلكترونيات بتاعي في بلقاس كان محتاج واجهة أونلاين يشوف فيها العميل المنتجات ويبعت طلبه.',
    problemEn: 'My own electronics shop in Belqas needed a storefront online where a customer can see products and send an order.',
    resultAr: 'واجهة المتجر والسلة شغالين. لسه بضيف بيانات المنتجات قبل ما يستقبل طلبات فعلية.',
    resultEn: 'The storefront and cart are live. I am still loading the product data before it takes real orders.',
    summaryAr: 'متجري الإلكتروني: كتالوج وأقسام، سلة جانبية، وطلب بيوصل على واتساب برسالة جاهزة.',
    summaryEn: 'My own online store: catalogue with categories, a side cart, and an order that lands on WhatsApp as a prepared message.',
    builtAr: ['كتالوج منتجات بأقسام وكروت أسعار', 'سلة جانبية بالكميات والإجمالي', 'إرسال الطلب على واتساب برسالة مجهزة', 'منشور على Cloudflare Pages'],
    builtEn: ['Catalogue with categories and price cards', 'Side cart with quantities and totals', 'Order handoff to WhatsApp with a prepared message', 'Deployed on Cloudflare Pages'],
    stack: ['Angular', 'Cloudflare Pages'],
    url: 'https://futurelab-balqas.pages.dev/',
    image: 'img/projects/store.jpg',
    imageAltAr: 'لقطة من متجر فيوتشر لاب: هيرو وصفحة منتجات',
    imageAltEn: 'Screenshot of the Future Lab store homepage with a hero and product cards',
  },
  {
    id: 'egw',
    kickerAr: 'موقعي · مباشر',
    kickerEn: 'My own site · live',
    titleAr: 'موقع EH للخدمات الرقمية',
    titleEn: 'EH agency site',
    problemAr: 'كنت محتاج موقع إنجليزي للخدمات الرقمية اللي بقدمها، منفصل عن المتجر العربي.',
    problemEn: 'I needed an English site for the digital services I offer, separate from the Arabic store.',
    resultAr: 'منشور على عنوانه الخاص ومتاح للعامة.',
    resultEn: 'Live at its own address and public.',
    summaryAr: 'موقعي الإنجليزي لوكالة خدمات رقمية: هيرو بيشرح الفكرة، ستة أقسام خدمات، وطريق تواصل من أي صفحة.',
    summaryEn: 'My own English marketing site for a digital services agency: a hero that carries the pitch, six service sections, and a contact route from any page.',
    builtAr: ['مبني بـ Angular 17 على مكوّنات', 'تخطيط إنجليزي LTR لوكالة خدمات رقمية', 'ستة أقسام خدمات على نفس نظام التصميم', 'منشور على Cloudflare Pages'],
    builtEn: ['Angular 17, component-based build', 'English LTR layout for a digital services agency', 'Six service sections sharing one layout system', 'Deployed on Cloudflare Pages'],
    stack: ['Angular', 'TypeScript'],
    url: 'https://egworlawide.pages.dev',
    image: 'img/projects/egw.jpg',
    imageAltAr: 'لقطة من موقع EH: صورة هيرو وقائمة خدمات',
    imageAltEn: 'Screenshot of the EH agency site with a hero image and the service navigation',
  },
  {
    id: 'wp',
    kickerAr: 'موقعي · مباشر',
    kickerEn: 'My own site · live',
    titleAr: 'موقعي على ووردبريس',
    titleEn: 'WordPress business site',
    problemAr: 'كنت محتاج موقع أعدله بنفسي من غير كود: خدمات وأعمال وتواصل بالعربي والإنجليزي.',
    problemEn: 'I needed a site I could update myself without touching code: services, work and contact in Arabic and English.',
    resultAr: 'شغال على ووردبريس. كل صفحة بتتعدل من لوحة التحكم.',
    resultEn: 'Live on WordPress. Every page is edited from the dashboard.',
    summaryAr: 'موقعي الشخصي على ووردبريس: صفحات بلغتين، قائمة خدمات، أعمال مختارة، وزر واتساب.',
    summaryEn: 'My own site on WordPress: bilingual pages, a services list, project highlights and a WhatsApp button.',
    builtAr: ['ووردبريس، والمحتوى بيتدار من لوحة التحكم', 'محتوى عربي وإنجليزي بدعم RTL', 'صفحات خدمات وأعمال وتواصل', 'زر واتساب في الهيدر'],
    builtEn: ['WordPress, content managed from the dashboard', 'Arabic and English content with RTL support', 'Services, work and contact pages', 'WhatsApp contact in the header'],
    stack: ['WordPress', 'RTL'],
    url: 'https://ahmedalhdidy7.wordpress.com',
    image: 'img/projects/wp.jpg',
    imageAltAr: 'لقطة من موقع ووردبريس: هيرو بلغتين وأزرار واتساب',
    imageAltEn: 'Screenshot of the WordPress site with a bilingual hero and WhatsApp buttons',
  },
];
