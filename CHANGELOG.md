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
