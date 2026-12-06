import { Component, OnInit, computed, inject, signal } from '@angular/core';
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
      .detail__media img {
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
  protected readonly i18n = inject(I18nService);
  private readonly store = inject(ProjectsService);
  private readonly route = inject(ActivatedRoute);
  /** Back to the home page in the language the visitor is reading. */
  protected readonly homePath = computed(() => this.i18n.basePath());

  private readonly id = signal('');
  protected readonly project = computed(() =>
    this.store.projects().find((item) => item.id === this.id()),
  );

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
