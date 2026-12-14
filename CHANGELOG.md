## 2026-12-15 - Explainer video on the installation company page

### Added

- **Installation company system**: the 45-second Arabic explainer video, cut from the app's real
  screens, on the project page with a poster frame.
  Files: `src/app/core/data/projects.json`, `public/video/installers-demo.mp4`,
  `public/video/installers-demo.jpg`.

### Changed

- The note under every project video now reads "A short video from the app's real screens." It used
  to describe each clip as an unedited one-minute recording, which is no longer true for this one.
  Files: `src/app/core/i18n.ts`.

## 2026-12-13 - Code link for the gym system

### Added

- **Gym management system**: "Code on GitHub" on the card and the project page, pointing to
  https://github.com/Ahmed-Elhadidy20/eh-gym-system, which is now public.
  Files: `src/app/core/data/projects.json`.

## 2026-12-13 - Code link for the installation company system

### Added

- **Installation company system**: "Code on GitHub" on the card and the project page, pointing to
  https://github.com/Ahmed-Elhadidy20/installers-crm, which is public.
  Files: `src/app/core/data/projects.json`.

## 2026-12-12 - Two more systems on the work page: the gym and the pharmacy

### Added

- **Gym management system** (`/en/work/gym`, `/ar/work/gym`): members, subscription plans,
  attendance check-in by member code, mobile number or QR scan, classes and trainers,
  payments, expenses, a debt sheet, a small shop, WhatsApp reminders for expiring
  subscriptions and daily/monthly reports. Live at https://eh-gym-system.pages.dev.
- **Pharmacy management system** (`/en/work/pharmacy`, `/ar/work/pharmacy`): a barcode
  cashier with cash, card, wallet, credit and split payments, items and stock with minimum
  levels and expiry dates, invoices and returns, customers with a credit limit, shifts and
  the cash drawer, purchases and suppliers, low-stock alerts, reports and an activity log.
  Live at https://eh-pharmacy-system.pages.dev, code on
  https://github.com/Ahmed-Elhadidy20/eh-pharmacy-system.
- Both cards sit after the installation company system, with a 1600x1000 card image, an
  800px variant, two screens from the running app, and AVIF/WebP/JPEG at every size.
  Files: `src/app/core/data/projects.json`, `public/img/projects/gym*`,
  `public/img/projects/pharmacy*`, `public/img/projects/shots/gym-*`,
  `public/img/projects/shots/pharmacy-*`.

## 2026-12-12 - The mobile bottom bar loses its duplicate WhatsApp button

### Changed

- The fixed bottom bar on phones no longer has a WhatsApp button. It repeated the hero's
  "Message me on WhatsApp" call to action, which sits right above it. The bar keeps only
  the "Work" link, now full width. Every other WhatsApp button stays as it was: the header
  one on desktop, the hero button, and the contact section.
  Files: `src/app/ui/header.html`, `src/app/ui/header.scss`.

## 2026-12-09 - Copy button: half-second clipboard budget, fallback, failure text, next to the value

### Changed

- The copy button no longer waits on a clipboard promise that may never resolve: the
  Clipboard API gets 500 ms, then the `textarea` + `execCommand` fallback runs. Whichever
  path works shows "تم النسخ / Copied"; if both fail the button says
  "اضغط مطول وانسخ / Press and hold to copy" instead of staying silent.
- The button sits right after the value it copies instead of at the far edge of the box.
  Files: `src/app/ui/project-detail.ts`, `src/app/core/i18n.ts`.

## 2026-12-09 - Text selection off site-wide, copy buttons for the demo login

### Changed

- **Selection is disabled** on `html`, `body` and every element (`user-select: none` plus the
  `-webkit-` prefix), at Ahmed's request: dragging over the page kept selecting words.
  The old `::selection` colour rule is gone. Form fields opt back in (`input`, `textarea`,
  `select`, `[contenteditable]`) so the contact form and every login still take typing.
  File: `src/styles.scss`.
- **Copy buttons on the demo login**: the email and the password each get a small "نسخ /
  Copy" button that copies the exact value and says "تم النسخ / Copied" for a moment, with a
  `textarea` + `execCommand` fallback where the clipboard API is unavailable. This replaces
  selecting the text by hand.
  Files: `src/app/ui/project-detail.ts`, `src/app/core/i18n.ts`.

## 2026-12-09 - Demo videos for the store and the admin dashboard, POS starts on the dashboard

### Changed

- **`video/store-demo.mp4`** (53 s): the Future Lab store - hero, the camera bundles, the
  product grid with prices, and the services strip. **`video/admin-demo.mp4`** (55 s):
  the admin dashboard - overview KPIs and charts, orders, products, customers, settings.
  Posters for both.
- **`pos-demo.mp4` starts on the dashboard**: the first 7 seconds (the login screen) were
  cut, so the video opens on the KPIs and the 7-day sales chart.
  File: `public/video/*`, `src/app/core/data/projects.json`.

## 2026-12-09 - A one-minute demo video on the clinic and POS project pages

### Added

- **`video/` in `public/`**: `clinic-demo.mp4` and `pos-demo.mp4`, 60 seconds each, recorded
  from the live demos (login, dashboard, the working screens), plus a poster frame for
  each. H.264, 1280x720, 12 fps, about 300-420 KB per video.
- **The project page plays it** under the demo login box, with the poster, native controls
  and `preload="metadata"` so the page still loads fast. Copy is "فيديو من النظام" /
  "Video from the app", noted as an unedited screen recording.
  Files: `src/app/ui/project-detail.ts`, `src/app/core/i18n.ts`,
  `src/app/core/data/projects.json`.

## 2026-12-09 - Arabic first, project numbers, honest store label, GitHub links on cards

### Changed

- **Arabic opens first.** The default language is now Arabic: `I18nService` starts on
  `ar` when the visitor has no stored choice, the bare root redirects to `/ar`, and
  `index.html` ships Arabic `lang`/`dir`, title, description, Open Graph and Twitter
  text, with the canonical and `x-default` pointing at `/ar`. English stays one click
  away at `/en` and keeps its own hreflang entry.
  Files: `src/app/core/i18n.service.ts`, `src/app/app.routes.ts`, `src/index.html`.
- **New "In numbers" section (`#numbers`)** between the work and the services, in place
  of the client-quotes slot: one card per project with the numbers counted in its own
  code and two of its real features. No invented marketing figures.
  Files: `src/app/ui/numbers.ts` (new), `src/app/ui/home.ts`, `src/app/core/i18n.ts`,
  `src/app/core/data/projects.json`.
- **Project numbers corrected against the code**: clinic 13 screens / 12 Firestore
  collections / 4 built-in roles (was 15 screens and 8 collections), POS 14 screens /
  4 roles / 19 permission keys, store 24 visible products / 6 categories.
  File: `src/app/core/data/projects.json`.
- **The store is labelled as a demo**: kicker is now "ديمو · قريبًا" / "Demo · coming
  soon" instead of "متجري · مباشر", since it does not take real orders yet. The result
  line already said the product data is still being loaded.
  File: `src/app/core/data/projects.json`.
- **A GitHub link on every case card** that has a real repository, next to the live
  link, so the code is one click away from the home page as well as from the project
  page. The WordPress site has no repo and keeps none.
  Files: `src/app/ui/work.html`, `src/app/core/i18n.ts`.
- **Section numbers** renumbered for the new section: work 01, numbers 02, services 03,
  about 04, contact 05, client words 06.
  File: `src/app/core/i18n.ts`.

## 2026-12-06 - Phase 3: routes, language URLs, content files, fonts, images, a11y test

### Changed

- **The home page is a route** (`/`), not a condition inside `app.html`. `HomeComponent`
  composes the sections; the shell (`app.ts`) holds only the header, the outlet and the
  footer. Coming back from a project page no longer rebuilds every section, and cards now
  navigate with `routerLink` instead of a full page load.
  Files: `src/app/ui/home.ts` (new), `src/app/app.html`, `src/app/app.ts`,
  `src/app/app.routes.ts`, `src/app/ui/work.html`, `src/app/ui/work.ts`.
- **Language URLs**: `/ar` and `/en` (with `/ar/work/:id` and `/en/work/:id`) set the
  language and direction from the URL; the toggle navigates to the other language instead
  of only flipping a signal, and in-site links keep the prefix. `index.html` declares
  `hreflang` for `ar`, `en` and `x-default`, and the canonical link is rewritten per route.
  Files: `src/app/app.routes.ts`, `src/app/app.ts`, `src/app/core/i18n.service.ts`,
  `src/app/ui/header.ts`, `src/app/ui/header.html`, `src/app/ui/footer.ts`,
  `src/app/ui/footer.html`, `src/app/ui/project-detail.ts`, `src/index.html`.
- **Content lives in JSON**: projects and services moved out of `site-data.ts` into
  `src/app/core/data/projects.json` and `services.json`. Copy, order, links and prices are
  edited there; the TypeScript interfaces stay the contract.
  Files: `src/app/core/data/*.json` (new), `src/app/core/site-data.ts`, `tsconfig.json`
  (`resolveJsonModule`).
- **Fonts**: the Cyrillic, Greek and Vietnamese subsets were never used by an English or
  Arabic page. Their `@font-face` rules are gone and so are the files: 52 woff2 files
  (1.2 MB) became 24 (688 KB). Every weight that is actually used stays: 400/500/600/700
  for both Sans families and 400/500 for the Mono. No mono weight was unused.
  Files: `src/fonts.scss`, `public/fonts/*` (28 files removed).
- **Images**: AVIF next to the WebP for every case-study picture, and the two live
  screenshots that were committed as base64 inside SVG wrappers are real JPEG files now
  with their own WebP and AVIF variants. The clinic and POS cards drop from 160 KB each to
  about 36 KB.
  Files: `src/app/ui/work.html`, `src/app/ui/work.ts`, `src/app/ui/project-detail.ts`,
  `src/app/core/data/projects.json`, `public/img/projects/*` (new jpg, webp and avif).
- **Reduced motion**: the fixed grain layer is removed and the stack marquee stops for
  visitors who ask for reduced motion.
  Files: `src/styles.scss`.
- **Light-theme contrast**: `--accent` (#e8581b) reads at 3.3:1 on the light background, so
  accent-coloured text now uses a deeper `--accent-text` (#b0420d, 5.1:1 or better). The
  dark theme is unchanged.
  Files: `src/styles.scss`, `src/app/ui/*.scss`.
- **Hero and prices (approved copy)**: the line under the name is now the outcome
  ("بنيت أنظمة كاشير وعيادة كاملة، شغالة على النت، تقدر تجربها دلوقتي") with the role as the
  sub-line; work comes before services; every service shows its EGP figure under the USD
  one; the contact form asks for the service type and a budget range.
  Files: `src/app/core/i18n.ts`, `src/app/ui/hero.html`, `src/app/ui/services.html`,
  `src/app/ui/services.ts`, `src/app/ui/contact.html`, `src/app/ui/contact.ts`,
  `src/app/core/contact.service.ts`, `functions/api/contact.ts`.

### Added

- **One accessibility test in CI**: `tests/a11y.spec.ts` runs axe (WCAG 2.1 A/AA) on the
  English home, the Arabic home, a project page and the home page in the light theme. It
  runs against the built site through `scripts/serve-dist.mjs`.
  Files: `tests/a11y.spec.ts` (new), `playwright.config.ts` (new),
  `scripts/serve-dist.mjs` (new), `package.json`.
  A ready-to-use workflow file sits at `.github/workflows/a11y.yml` in the working tree but
  is not committed: committing a workflow needs a token with the `workflow` scope.

### Not done

- **Prerendering**: `/ar` and `/en` are still one client-rendered document each, so a
  crawler that does not run JavaScript sees the English HTML at both URLs. hreflang and
  canonicals are declared, and Google renders the page, but static HTML per language would
  need Angular prerendering and a server entry, which is a bigger change than this pass.
- **`clinic-system.svg` and `pos-system.svg`** are no longer referenced; they are left in
  the repository because the commit route used here cannot delete files in bulk.

# Changelog

What changed on the portfolio, newest first. Every entry names the files it touched so a
future change starts from the right place.

## 2026-12-06 - Phase 2: services, testimonials, project order, live card screenshots

### Added

- **Seven services** with real scope wording, each with a "from" price shown in one currency
  form ("تبدأ من 30 دولار" / "From $30").
  Files: `src/app/core/site-data.ts`, `src/app/core/i18n.ts` (`services.from`).
- **Testimonials section** that renders nothing at all while the Firestore collection is
  empty, so no praise is ever invented.
  Files: `src/app/core/testimonials.service.ts` (new), `src/app/ui/testimonials.ts` (new),
  `src/app/app.ts`, `src/app/app.html`.
- **Live screenshots** of the clinic and POS systems for their case-study cards, committed as
  SVG wrappers with the JPEG inside because the GitHub upload widget cannot commit binary
  files from the agent browser.
  Files: `public/img/projects/clinic-system.svg` (new), `public/img/projects/pos-system.svg`
  (new).

### Changed

- **Project order** follows the order Ahmed asked for, and the list now comes from the
  repository instead of the Firestore `projects` collection: clinic, POS, store, EGW, admin,
  WordPress. The `projects` collection is left in place but unused; contact messages still
  use Firestore.
  Files: `src/app/core/projects.service.ts`, `src/app/core/site-data.ts`.
- **Clinic and POS copy** describes what the systems actually do: invoices and payments,
  revenue reports, doctor schedules with slots, employee accounts with roles and permissions,
  and Excel/PDF/CSV export.
  Files: `src/app/core/site-data.ts`.
- **Card images** render without the webp/srcset variants when the file is an SVG.
  Files: `src/app/ui/work.html`, `src/app/ui/work.ts`.

### Not done

- **Project videos**: short, silent, lazy-loaded, one per project with a still image before
  they load. Parked, because a video is a binary file and the only commit route available to
  the agent cannot write binary files.

### Note

- `public/img/projects/clinic.jpg`, `pos.jpg` and their `-800`/`.webp` variants are no longer
  referenced by the cards. Left in the repository rather than deleted.

## 2026-12-06 - Phase 1: project pages, navigation, contact-form hardening

### Added

- **Project pages** at `/work/:id`, one per case study, reachable from the card image and a
  "read the case" link. Each page shows the problem, what was built, the result, the stack,
  the live demo and (where a real repository exists) the code on GitHub.
  Files: `src/app/ui/project-detail.ts` (new), `src/app/app.routes.ts` (new).
- **Router** with in-memory scroll restoration and anchor scrolling, so `/#work` and
  `/#contact` work from any page.
  Files: `src/app/app.config.ts`, `src/app/app.ts`, `src/app/app.html`.
- **Repository links** per project, used by the project pages. Only repositories that exist
  are listed; the WordPress site has none.
  Files: `src/app/core/site-data.ts` (`REPO_BY_ID`), `src/app/core/projects.service.ts`.
- **Contact-form spam checks** in the Pages Function: honeypot field, minimum fill time,
  origin check, link-count limit and a best-effort per-IP limit (5 messages per 10 minutes).
  Files: `functions/api/contact.ts`.
- **Honeypot field** in the form, hidden from people and from screen readers.
  Files: `src/app/ui/contact.html`, `src/app/ui/contact.scss`, `src/app/ui/contact.ts`.

### Changed

- **Navigation** uses router links, so the header and footer links work from a project page
  and return to the right section of the home page.
  Files: `src/app/ui/header.ts`, `src/app/ui/header.html`, `src/app/ui/footer.ts`,
  `src/app/ui/footer.html`.
- **Contact submit order**: the Firestore record is written first, then the email is sent
  with up to three attempts. Success is only shown when the email went out; a failure keeps
  the visitor's text in the form and offers WhatsApp.
  Files: `src/app/core/contact.service.ts`, `src/app/ui/contact.ts`.
- **Case-study cards** open the project page from the image; the live-demo link stays.
  Files: `src/app/ui/work.html`.

### Notes

- Project copy, screenshots and links come from the live apps and the real repositories.
  No invented clients, quotes, numbers or certificates.
- The WordPress site has no project page because it has no repository.
