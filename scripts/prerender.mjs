/**
 * Post-build static generation.
 *
 * The app renders in the browser, so every URL used to answer with the same
 * HTML, the same <title> and the same social preview. This script writes a real
 * file for every route with its own head tags, and emits sitemap.xml and
 * robots.txt as real files (they used to fall through to the SPA shell).
 *
 *   ng build && node scripts/prerender.mjs
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const OUT = 'dist/portfolio/browser';
const SITE = 'https://ahmed-portfolio-oty.pages.dev';
const OG_FALLBACK = `${SITE}/img/og-cover.jpg`;

const projects = JSON.parse(await readFile('src/app/core/data/projects.json', 'utf8'));
const shell = await readFile(join(OUT, 'index.html'), 'utf8');

const home = {
  ar: {
    title: 'أحمد الحديدي — مطور واجهات Angular',
    description:
      'أحمد الحديدي، مطور واجهات أمامية في مصر، بيبني تطبيقات ويب بـ Angular و Firebase: أنظمة إدارة، صفحات هبوط، وفيديوهات إعلانية.',
    image: OG_FALLBACK,
  },
  en: {
    title: 'Ahmed Elhadidy — Front-end Developer (Angular)',
    description:
      'Ahmed Elhadidy, a front-end developer in Egypt building Angular and Firebase apps: management systems, landing pages and AI video ads.',
    image: OG_FALLBACK,
  },
};

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Replace a whole <meta ...> tag by its name/property, or insert it before </head>. */
function setMeta(html, attr, key, content) {
  const tag = `<meta ${attr}="${key}" content="${esc(content)}" />`;
  const re = new RegExp(`<meta ${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`, 'i');
  if (re.test(html)) return html.replace(re, tag);
  return html.replace('</head>', `  ${tag}\n</head>`);
}

function setLink(html, rel, href, extra = '') {
  const re = new RegExp(`<link rel="${rel}"[^>]*>`, 'i');
  const tag = `<link rel="${rel}"${extra} href="${href}" />`;
  if (re.test(html)) return html.replace(re, tag);
  return html.replace('</head>', `  ${tag}\n</head>`);
}

function setTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/i, `<title>${esc(title)}</title>`);
}

function setHtmlLang(html, lang) {
  return html
    .replace(/<html[^>]*>/i, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}" data-theme="dark">`);
}

function page({ lang, path, title, description, image, type = 'website' }) {
  const url = `${SITE}${path}`;
  let html = shell;
  html = setHtmlLang(html, lang);
  html = setTitle(html, title);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:type', type);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:alt', title);
  html = setMeta(html, 'property', 'og:locale', lang === 'ar' ? 'ar_EG' : 'en_US');
  html = setMeta(html, 'property', 'og:locale:alternate', lang === 'ar' ? 'en_US' : 'ar_EG');
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = setLink(html, 'canonical', url);
  html = setLink(html, 'alternate', `${SITE}${path.replace(/^\/(ar|en)/, '/en')}`, ' hreflang="en"');
  html = setLink(html, 'alternate', `${SITE}${path.replace(/^\/(ar|en)/, '/ar')}`, ' hreflang="ar"');
  html = setLink(html, 'alternate', `${SITE}${path.replace(/^\/(ar|en)/, '/ar')}`, ' hreflang="x-default"');
  return html;
}

async function write(path, html) {
  const file = join(OUT, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html, 'utf8');
}

const urls = [];

for (const lang of ['ar', 'en']) {
  const h = home[lang];
  await write(lang, page({ lang, path: `/${lang}`, ...h }));
  urls.push({ loc: `${SITE}/${lang}`, priority: '1.0' });

  for (const p of projects) {
    const title = lang === 'ar' ? `${p.titleAr} — أحمد الحديدي` : `${p.titleEn} — Ahmed Elhadidy`;
    const description = lang === 'ar' ? p.summaryAr : p.summaryEn;
    const image = `${SITE}/${p.image}`;
    const path = `/${lang}/work/${p.id}`;
    await write(`${lang}/work/${p.id}`, page({ lang, path, title, description, image, type: 'article' }));
    urls.push({ loc: `${SITE}${path}`, priority: '0.8' });
  }
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map((u) => {
    const other = u.loc.includes('/ar') ? u.loc.replace('/ar', '/en') : u.loc.replace('/en', '/ar');
    return `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
    <xhtml:link rel="alternate" hreflang="ar" href="${u.loc.includes('/ar') ? u.loc : other}" />
    <xhtml:link rel="alternate" hreflang="en" href="${u.loc.includes('/en') ? u.loc : other}" />
  </url>`;
  })
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;

await writeFile(join(OUT, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(join(OUT, 'robots.txt'), robots, 'utf8');

console.log(`prerendered ${urls.length} routes, wrote sitemap.xml and robots.txt`);
