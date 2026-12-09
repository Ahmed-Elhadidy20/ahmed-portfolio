import { DOCUMENT } from '@angular/common';
import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { ProjectsService } from '../core/projects.service';
import { RevealDirective } from '../core/reveal.directive';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="section detail">
      <div class="container">
        @if (project(); as p) {
          <a class="back" [routerLink]="homePath()" fragment="work">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            {{ i18n.pick('كل الأعمال', 'All work') }}
          </a>

          <header class="detail__head" appReveal>
            <p class="eyebrow">{{ i18n.pick(p.kickerAr, p.kickerEn) }}</p>
            <h1 class="detail__title">{{ i18n.pick(p.titleAr, p.titleEn) }}</h1>
            <p class="detail__lead">{{ i18n.pick(p.summaryAr, p.summaryEn) }}</p>
            <ul class="tags">
              @for (tag of p.stack; track tag) {
                <li class="tag">{{ tag }}</li>
              }
            </ul>
            <div class="detail__actions">
              @if (p.url && p.url !== '#') {
                <a class="btn btn--primary" [href]="p.url" target="_blank" rel="noopener noreferrer">
                  {{ i18n.pick('زيارة المشروع', 'Live demo') }}
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              }
              @if (p.repo) {
                <a class="btn btn--ghost" [href]="p.repo" target="_blank" rel="noopener noreferrer">
                  {{ i18n.pick('الكود على GitHub', 'Code on GitHub') }}
                </a>
              }
            </div>
          </header>

          @if (p.metrics?.length) {
            <ul class="metrics" appReveal>
              @for (m of p.metrics; track m.labelEn) {
                <li class="metric">
                  <b>{{ m.value }}</b>
                  <span>{{ i18n.pick(m.labelAr, m.labelEn) }}</span>
                </li>
              }
            </ul>
          }

          @if (p.demo) {
            <div class="demo" appReveal>
              <p class="demo__title">{{ i18n.t('work.demoTitle') }}</p>
              <dl class="demo__rows">
                <div>
                  <dt>{{ i18n.pick('البريد', 'Email') }}</dt>
                  <dd dir="ltr">{{ p.demo.email }}</dd>
                  <button type="button" class="copy" (click)="copy(p.demo.email, 'email')">
                    {{ label('email') }}
                  </button>
                </div>
                <div>
                  <dt>{{ i18n.pick('كلمة المرور', 'Password') }}</dt>
                  <dd dir="ltr">{{ p.demo.password }}</dd>
                  <button type="button" class="copy" (click)="copy(p.demo.password, 'password')">
                    {{ label('password') }}
                  </button>
                </div>
              </dl>
              <p class="demo__note">{{ i18n.pick(p.demo.noteAr ?? '', p.demo.noteEn ?? '') || i18n.t('work.demoNote') }}</p>
            </div>
          }

          @if (p.video) {
            <section class="video" appReveal>
              <h2 class="video__title">{{ i18n.t('work.videoTitle') }}</h2>
              <div class="video__frame">
                <video
                  [src]="p.video"
                  [poster]="p.poster ?? ''"
                  width="1280"
                  height="720"
                  controls
                  preload="metadata"
                  playsinline
                ></video>
              </div>
              <p class="video__note">{{ i18n.t('work.videoNote') }}</p>
            </section>
          }

          <figure class="detail__media" appReveal>
            <picture>
              <source type="image/avif" [srcset]="avifSrcset(p.image)" sizes="(min-width: 900px) 1000px, 92vw" />
              <source type="image/webp" [srcset]="webpSrcset(p.image)" sizes="(min-width: 900px) 1000px, 92vw" />
              <img
                [src]="p.image"
                [srcset]="jpgSrcset(p.image)"
                sizes="(min-width: 900px) 1000px, 92vw"
                [alt]="i18n.pick(p.imageAltAr, p.imageAltEn)"
                width="1600"
                height="1000"
                decoding="async"
              />
            </picture>
          </figure>

          @if (p.shots?.length) {
            <section class="shots" appReveal>
              <h2 class="shots__title">{{ i18n.t('work.shots') }}</h2>
              <div class="shots__grid">
                @for (shot of p.shots; track shot.src) {
                  <figure class="shot">
                    <img
                      [src]="shot.src"
                      [alt]="i18n.pick(shot.altAr, shot.altEn)"
                      loading="lazy"
                      decoding="async"
                      width="1440"
                      height="900"
                    />
                  </figure>
                }
              </div>
            </section>
          }

          <div class="detail__grid">
            <article class="block" appReveal>
              <h2>{{ i18n.pick('المشكلة', 'The problem') }}</h2>
              <p>{{ i18n.pick(p.problemAr, p.problemEn) }}</p>
            </article>

            <article class="block" appReveal>
              <h2>{{ i18n.pick('اللي بنيته', 'What I built') }}</h2>
              <ul>
                @for (item of i18n.isAr() ? p.builtAr : p.builtEn; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </article>

            @if (i18n.pick(p.resultAr, p.resultEn)) {
              <article class="block" appReveal>
                <h2>{{ i18n.pick('النتيجة', 'The result') }}</h2>
                <p>{{ i18n.pick(p.resultAr, p.resultEn) }}</p>
              </article>
            }
          </div>

          <footer class="detail__foot" appReveal>
            <a class="btn btn--primary" [routerLink]="homePath()" fragment="contact">
              {{ i18n.pick('تحب حاجة زي دي؟ كلمني', 'Want something like this? Talk to me') }}
            </a>
          </footer>
        } @else {
          <p class="detail__missing">
            {{ i18n.pick('المشروع غير موجود.', 'Project not found.') }}
            <a [routerLink]="homePath()">{{ i18n.pick('ارجع للرئيسية', 'Back home') }}</a>
          </p>
        }
      </div>
    </section>
  `,
  styles: [
    `
      .detail {
        padding-block: clamp(2rem, 6vw, 4.5rem) clamp(3rem, 8vw, 6rem);
      }
      .back {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9rem;
        color: var(--muted);
        text-decoration: none;
        margin-block-end: 1.75rem;
      }
      .back:hover {
        color: var(--text);
      }
      .detail__head {
        max-width: 62ch;
      }
      .detail__title {
        font-size: clamp(2rem, 5vw, 3.25rem);
        line-height: 1.08;
        margin: 0.35rem 0 0.9rem;
      }
      .detail__lead {
        color: var(--muted);
        font-size: clamp(1rem, 1.6vw, 1.15rem);
        margin-block-end: 1.25rem;
      }
      .detail__actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin-block-start: 1.5rem;
      }
      .detail__media {
        margin: clamp(2rem, 5vw, 3rem) 0;
        border-radius: var(--radius, 18px);
        overflow: hidden;
        border: 1px solid var(--line, rgb(255 255 255 / 8%));
      }
      .video {
        margin-block-start: clamp(1.5rem, 4vw, 2.5rem);
      }
      .video__title {
        margin: 0 0 0.65rem;
        font-size: 1.05rem;
      }
      .video__frame {
        border-radius: var(--radius-md, 16px);
        overflow: hidden;
        border: 1px solid var(--line, rgb(255 255 255 / 8%));
        background: #000;
      }
      .video__frame video {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 9;
      }
      .video__note {
        margin-block-start: 0.55rem;
        font-size: 0.875rem;
        color: var(--muted);
      }
      .detail__media img {
        display: block;
        width: 100%;
        height: auto;
      }
      .metrics {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: 12px;
        margin-block: 1.75rem 0;
      }
      .metric {
        padding: 1rem 1.15rem;
        border: 1px solid var(--line);
        border-radius: var(--radius-md, 16px);
        background: var(--surface);
      }
      .metric b {
        display: block;
        font-size: 1.6rem;
        line-height: 1.1;
        color: var(--accent-text);
      }
      .metric span {
        display: block;
        margin-block-start: 0.35rem;
        font-size: 0.875rem;
        color: var(--muted);
      }
      .demo {
        margin-block-start: 1.5rem;
        padding: 1rem 1.15rem;
        border: 1px dashed var(--line-strong);
        border-radius: var(--radius-md, 16px);
        background: var(--surface-2);
      }
      .demo__title {
        margin: 0;
        font-family: var(--font-mono);
        font-size: 0.8125rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--accent-text);
      }
      .demo__rows {
        display: grid;
        gap: 0.4rem;
        margin: 0.7rem 0 0;
      }
      .demo__rows div {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        align-items: baseline;
      }
      .demo__rows dt {
        min-width: 5.5rem;
        font-size: 0.875rem;
        color: var(--muted);
      }
      .demo__rows dd {
        margin: 0;
        font-family: var(--font-mono);
        font-size: 0.9375rem;
      }
      /* Selection is off site-wide, so the demo login gets a button instead. */
      .copy {
        margin-inline-start: 0.15rem;
        padding: 0.15rem 0.6rem;
        border: 1px solid var(--line-strong);
        border-radius: 999px;
        background: transparent;
        color: var(--muted);
        font: inherit;
        font-size: 0.8125rem;
        cursor: pointer;
      }
      .copy:hover {
        color: var(--text);
        border-color: var(--accent);
      }
      .demo__note {
        margin-block-start: 0.7rem;
        font-size: 0.875rem;
        color: var(--muted);
      }
      .shots {
        margin-block: clamp(2rem, 5vw, 3rem) 0;
      }
      .shots__title {
        font-size: 1.05rem;
        letter-spacing: 0.02em;
        text-transform: uppercase;
        color: var(--muted);
        margin-block-end: 1rem;
      }
      .shots__grid {
        display: grid;
        gap: 14px;
        grid-template-columns: 1fr;
      }
      @media (min-width: 760px) {
        .shots__grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .shot {
        margin: 0;
        overflow: hidden;
        border: 1px solid var(--line);
        border-radius: var(--radius-md, 16px);
        background: var(--surface-2);
      }
      .shot img {
        display: block;
        width: 100%;
        height: auto;
      }
      .detail__grid {
        display: grid;
        gap: clamp(1.5rem, 3vw, 2.5rem);
        grid-template-columns: 1fr;
      }
      @media (min-width: 860px) {
        .detail__grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .block h2 {
        font-size: 1.05rem;
        letter-spacing: 0.02em;
        text-transform: uppercase;
        color: var(--muted);
        margin-block-end: 0.6rem;
      }
      .block {
        text-align: start;
      }
      .block p,
      .block li {
        line-height: 1.75;
      }
      .block ul {
        margin: 0;
        padding-inline-start: 1.15rem;
        list-style: disc;
      }
      .block li::marker {
        color: var(--accent, #ff6a2b);
      }
      .block li + li {
        margin-block-start: 0.5rem;
      }
      .detail__foot {
        margin-block-start: clamp(2.5rem, 6vw, 4rem);
      }
      .detail__missing {
        padding-block: 3rem;
      }
    `,
  ],
})
export class ProjectDetailComponent implements OnInit {
  /** Which demo field was just copied, so the button can say "Copied". */
  protected readonly copied = signal<'email' | 'password' | null>(null);
  /** Which field failed both ways, so the button can say "press and hold". */
  protected readonly copyFailed = signal<'email' | 'password' | null>(null);

  /**
   * Copy without a selection: text selection is disabled across the site.
   *
   * The clipboard API can sit unresolved for as long as a permission prompt is
   * open, so it gets half a second and no more; after that the textarea fallback
   * runs. Either path that works says "Copied"; if both fail the button says
   * "press and hold to copy" rather than staying silent.
   */
  protected copy(value: string, field: 'email' | 'password'): void {
    this.copyFailed.set(null);
    const ok = () => this.flash(this.copied, field);
    const failed = () => this.flash(this.copyFailed, field);
    const fallback = () => (this.copyFallback(value) ? ok() : failed());

    if (!navigator.clipboard?.writeText) {
      fallback();
      return;
    }

    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      fallback();
    }, 500);

    navigator.clipboard.writeText(value).then(
      () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        ok();
      },
      () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        fallback();
      },
    );
  }

  protected label(field: 'email' | 'password'): string {
    if (this.copied() === field) return this.i18n.t('work.copied');
    if (this.copyFailed() === field) return this.i18n.t('work.copyFailed');
    return this.i18n.t('work.copy');
  }

  private flash(target: typeof this.copied, field: 'email' | 'password'): void {
    target.set(field);
    setTimeout(() => {
      if (target() === field) target.set(null);
    }, 1800);
  }

  /** Older browsers and non-secure contexts have no clipboard API. */
  private copyFallback(value: string): boolean {
    const box = this.doc.createElement('textarea');
    box.value = value;
    box.setAttribute('readonly', '');
    box.style.position = 'fixed';
    box.style.opacity = '0';
    this.doc.body.appendChild(box);
    box.select();
    let copied = false;
    try {
      copied = this.doc.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      box.remove();
    }
    return copied;
  }
  protected readonly i18n = inject(I18nService);
  private readonly store = inject(ProjectsService);
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  /** Back to the home page in the language the visitor is reading. */
  protected readonly homePath = computed(() => this.i18n.basePath());

  private readonly id = signal('');
  protected readonly project = computed(() =>
    this.store.projects().find((item) => item.id === this.id()),
  );

  constructor() {
    // Each case study gets its own title, description and preview picture, so a
    // shared link says which project it is instead of "Project — Ahmed Elhadidy".
    effect(() => {
      const p = this.project();
      const lang = this.i18n.lang();
      if (!p) return;
      const title = this.i18n.pick(p.titleAr, p.titleEn);
      const description = this.i18n.pick(p.summaryAr, p.summaryEn);
      const name = this.i18n.pick('أحمد الحديدي', 'Ahmed Elhadidy');
      const fullTitle = `${title} — ${name}`;
      const image = new URL(p.image, 'https://ahmed-portfolio-oty.pages.dev/').href;

      this.titleService.setTitle(fullTitle);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:type', content: 'article' });
      this.meta.updateTag({ property: 'og:title', content: fullTitle });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ property: 'og:image', content: image });
      this.meta.updateTag({ property: 'og:locale', content: lang === 'ar' ? 'ar_EG' : 'en_US' });
      this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
      this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
      this.meta.updateTag({ name: 'twitter:description', content: description });
      this.meta.updateTag({ name: 'twitter:image', content: image });
      this.doc.documentElement.lang = lang;
    });
  }

  ngOnInit(): void {
    this.id.set(this.route.snapshot.paramMap.get('id') ?? '');
    this.store.load();
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  /** AVIF first: the same picture at about a third less than the WebP. */
  protected avifSrcset(image: string): string {
    const base = image.replace(/\.jpe?g$/i, '');
    return `${base}-800.avif 800w, ${base}.avif 1600w`;
  }

  protected webpSrcset(image: string): string {
    const base = image.replace(/\.jpe?g$/i, '');
    return `${base}-800.webp 800w, ${base}.webp 1600w`;
  }

  protected jpgSrcset(image: string): string {
    const base = image.replace(/\.jpe?g$/i, '');
    return `${base}-800.jpg 800w, ${image} 1600w`;
  }
}
