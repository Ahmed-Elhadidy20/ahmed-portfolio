import { Injectable, inject } from '@angular/core';
import type { Lang } from './i18n';
import { ProjectsService } from './projects.service';

const SITE = 'https://ahmed-portfolio-oty.pages.dev';
const OG_FALLBACK = `${SITE}/img/og-cover.jpg`;

const HOME = {
  ar: {
    title: 'أحمد الحديدي — مطور واجهات Angular',
    description:
      'أحمد الحديدي، مطور واجهات أمامية في مصر، بيبني تطبيقات ويب بـ Angular و Firebase: أنظمة إدارة، صفحات هبوط، وفيديوهات إعلانية.',
  },
  en: {
    title: 'Ahmed Elhadidy — Front-end Developer (Angular)',
    description:
      'Ahmed Elhadidy, a front-end developer in Egypt building Angular and Firebase apps: management systems, landing pages and AI video ads.',
  },
};

/**
 * Keeps the head in step with the route.
 *
 * `scripts/prerender.mjs` writes the same tags into a real file for every route,
 * so a link preview works before any JavaScript runs; this service does the same
 * job after a client-side navigation so the two never disagree.
 */
@Injectable({ providedIn: 'root' })
export class MetaService {
  private readonly projects = inject(ProjectsService);

  /** `path` is the URL without the language prefix, e.g. `''` or `/work/gym`. */
  apply(lang: Lang, path: string): void {
    const id = path.match(/^\/work\/([^/?#]+)/)?.[1];
    const project = id ? this.projects.projects().find((p) => p.id === id) : undefined;

    const title = project
      ? lang === 'ar'
        ? `${project.titleAr} — أحمد الحديدي`
        : `${project.titleEn} — Ahmed Elhadidy`
      : HOME[lang].title;
    const description = project
      ? lang === 'ar'
        ? project.summaryAr
        : project.summaryEn
      : HOME[lang].description;
    const image = project ? `${SITE}/${project.image}` : OG_FALLBACK;
    const url = `${SITE}/${lang}${path === '/' ? '' : path}`;
    const other = `${SITE}/${lang === 'ar' ? 'en' : 'ar'}${path === '/' ? '' : path}`;

    document.title = title;
    this.meta('name', 'description', description);
    this.meta('property', 'og:type', project ? 'article' : 'website');
    this.meta('property', 'og:url', url);
    this.meta('property', 'og:title', title);
    this.meta('property', 'og:description', description);
    this.meta('property', 'og:image', image);
    this.meta('property', 'og:image:alt', title);
    this.meta('property', 'og:locale', lang === 'ar' ? 'ar_EG' : 'en_US');
    this.meta('property', 'og:locale:alternate', lang === 'ar' ? 'en_US' : 'ar_EG');
    this.meta('name', 'twitter:card', 'summary_large_image');
    this.meta('name', 'twitter:title', title);
    this.meta('name', 'twitter:description', description);
    this.meta('name', 'twitter:image', image);

    this.link('canonical', url);
    this.link('alternate', other, 'en');
    this.link('alternate', url, 'ar');
    this.link('alternate', url, 'x-default');
  }

  private meta(attr: 'name' | 'property', key: string, content: string): void {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  }

  private link(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    let el = document.head.querySelector<HTMLLinkElement>(selector);
    if (!el) {
      el = document.createElement('link');
      el.rel = rel;
      if (hreflang) el.hreflang = hreflang;
      document.head.appendChild(el);
    }
    el.href = href;
  }
}
