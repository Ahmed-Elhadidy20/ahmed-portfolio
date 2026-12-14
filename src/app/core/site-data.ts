import projectsJson from './data/projects.json';
import servicesJson from './data/services.json';

export interface ServiceItem {
  id: string;
  price?: number;
  /** The same starting price in Egyptian pounds, written by hand so it never drifts silently. */
  priceEgp?: number;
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
  /** Two figures a reader can check against the live app or the repo. */
  metrics?: { value: string; labelAr: string; labelEn: string }[];
  /** Screens from the running app, shown on the project page. */
  shots?: { src: string; altAr: string; altEn: string }[];
  /** A working read-only account, when the app opens on a sign-in screen. */
  demo?: { email: string; password: string; noteAr?: string; noteEn?: string };
  /** A link that fills the demo account and signs in without the visitor typing anything. */
  demoUrl?: string;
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
  tel: 'tel:+201000412617',
  whatsapp: 'https://wa.me/201000412617',
  email: 'elhaddidiahmed@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahmed-elhdidy-81307035a',
  locationAr: 'المنصورة — مصر',
  locationEn: 'Mansoura, Egypt',
  photo: 'img/ahmed.jpg',
  /** A one-page PDF built from his CV, so the button downloads a file instead of opening a site. */
  cv: 'cv/ahmed-elhadidy-cv.pdf',
  cvPage: 'https://resume-of-ahmed-al-hadidi.vercel.app/',
  cvRepo: 'https://github.com/Ahmed-Elhadidy20/Resume-of-Ahmed-Al-Hadidi',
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
    titleAr: 'الإجازة العالية (الليسانس) في التاريخ والحضارة',
    titleEn: 'BA in History and Civilization',
    placeAr: 'كلية اللغة العربية بالمنصورة — جامعة الأزهر',
    placeEn: 'Faculty of Arabic Language in Mansoura, Al-Azhar University',
  },
];

/**
 * Services live in `data/services.json`, so a price or a line of scope changes without
 * touching TypeScript. The interface above is the contract that file has to satisfy.
 */
export const SERVICES: ServiceItem[] = servicesJson as ServiceItem[];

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

/**
 * Projects live in `data/projects.json`: order, copy, links and screenshots. Editing a
 * case study is a JSON change, not a code change.
 */
export const SEED_PROJECTS: Project[] = projectsJson as Project[];
