# ahmed-portfolio

Ahmed Elhadidy's portfolio: an Angular 22 single-page site with an English default,
an Arabic RTL toggle, dark/light themes, and a Firebase (Spark, free) backend for the
project list and the contact form.

**Live demo:** https://ahmed-portfolio-oty.pages.dev

## Stack

- Angular 22, standalone components, signals, zoneless change detection, strict TypeScript
- SCSS design tokens, self-hosted IBM Plex fonts, no UI framework
- Firebase Firestore (lite SDK, loaded lazily) for `projects` and `messages`
- Cloudflare Pages for hosting (static, free)

## Run it locally

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build into dist/portfolio/browser
```

## Firebase setup (once)

1. Create a project at https://console.firebase.google.com (Spark plan, no card).
2. Build -> Firestore Database -> Create database (production mode, region eur3 or nam5).
3. Project settings -> Your apps -> Web app -> copy the config into
   `src/app/core/firebase.config.ts` and set `FIREBASE_ENABLED = true`.
4. Paste `firebase/firestore.rules` into Firestore -> Rules -> Publish.
5. Project settings -> Service accounts -> Generate new private key, save it as
   `scripts/service-account.json`, then:

```bash
npm install --no-save firebase-admin
npm run seed       # writes the four projects into Firestore
```

Contact messages are created by the site and read in the console: Firestore -> `messages`.

## Routes

| URL | Page |
| --- | --- |
| `/` | Home, in whichever language the visitor last chose |
| `/ar`, `/en` | Home, forced to Arabic or English; the language toggle navigates between them |
| `/work/:id` | A project page (`/ar/work/clinic` for the Arabic one) |

`index.html` declares the `hreflang` alternates and `app.ts` rewrites the canonical link on
every navigation.

## Accessibility test

```bash
npm run build
npm run test:a11y     # axe on the English home, the Arabic home, a project page and the light theme
```

The same test is ready to run in CI: `.github/workflows/a11y.yml` is in the working tree and needs a commit from an account token with the `workflow` scope.

## Deploy

```bash
npm run build
# upload dist/portfolio/browser to a Cloudflare Pages project
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/app/core/i18n.ts` | Every string, Arabic and English |
| `src/app/core/data/projects.json` | The case studies: order, copy, links, screenshots |
| `src/app/core/data/services.json` | The services and their prices in USD and EGP |
| `src/app/core/site-data.ts` | Profile, experience and the types the JSON files must satisfy |
| `src/app/core/firebase.config.ts` | Firebase web config + `FIREBASE_ENABLED` flag |
| `src/app/ui/*` | One folder-free component per section, plus `home.ts` (the page) and `project-detail.ts` |
| `tests/a11y.spec.ts` | The axe accessibility test (WCAG 2.1 A/AA) |
| `firebase/firestore.rules` | Security rules: public read of projects, public create of messages |

If Firebase is not configured the site still runs: the project list falls back to the
built-in seed data and the contact form shows a clear error while keeping what was typed.

## Deploy (Cloudflare Pages, Git integration)

- Build command: `npm run build`
- Build output directory: `dist/portfolio/browser`
- Node version: pinned in `.nvmrc` (Node 22). Cloudflare reads it; `NODE_VERSION=22` as a project env var does the same.
- Routing: `public/_redirects` ships in the build, so the single-page app resolves deep links.
- Firebase: `src/app/core/firebase.config.ts` holds the public web config; the project is on the Spark plan with Firestore rules that allow public reads on `projects` and create-only writes on `messages`.
- Contact email: every message is stored in Firestore and also sent to Ahmed's inbox by the Pages Function in `functions/api/contact.ts`, which calls Brevo. The Brevo API key is a Pages secret (`BREVO_API_KEY`), never in the page. Optional overrides: `CONTACT_TO`, `CONTACT_FROM`.
