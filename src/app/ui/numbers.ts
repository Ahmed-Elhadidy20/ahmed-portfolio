import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { ProjectsService } from '../core/projects.service';
import { RevealDirective } from '../core/reveal.directive';

/**
 * Numbers and features in the place where client quotes would go.
 *
 * There are no paying clients yet, so there is nothing to quote. Every figure
 * below is counted in the project's own code - routed screens, Firestore
 * collections, user roles - or visible in its live demo, so a reader can check
 * it. No marketing numbers: no client counts, no satisfaction percentages.
 */
@Component({
  selector: 'app-numbers',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="section" id="numbers">
      <div class="container">
        <header class="section-head" appReveal>
          <span class="eyebrow"><b>{{ i18n.t('numbers.index') }}</b>{{ i18n.t('numbers.label') }}</span>
          <h2 class="section-title">{{ i18n.t('numbers.title') }}</h2>
          <p class="section-lead">{{ i18n.t('numbers.lead') }}</p>
        </header>

        <ul class="nums">
          @for (project of projects(); track project.id) {
            <li class="nums__card card" appReveal>
              <h3 class="nums__title">{{ i18n.pick(project.titleAr, project.titleEn) }}</h3>

              <dl class="nums__list">
                @for (metric of project.metrics; track metric.labelEn) {
                  <div class="nums__row">
                    <dt>{{ metric.value }}</dt>
                    <dd>{{ i18n.pick(metric.labelAr, metric.labelEn) }}</dd>
                  </div>
                }
              </dl>

              <ul class="nums__feats">
                @for (item of (i18n.isAr() ? project.builtAr : project.builtEn).slice(0, 2); track item) {
                  <li>{{ item }}</li>
                }
              </ul>

              <a class="nums__link" [routerLink]="['/', i18n.lang(), 'work', project.id]">
                {{ i18n.t('numbers.cta') }}
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: [
    `
      .nums {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 1rem;
        grid-template-columns: 1fr;
      }
      @media (min-width: 720px) {
        .nums {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (min-width: 1080px) {
        .nums {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      .nums__card {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
        padding: clamp(1.1rem, 2.4vw, 1.6rem);
        text-align: start;
      }
      .nums__title {
        margin: 0;
        font-size: 1.05rem;
        line-height: 1.4;
      }
      .nums__list {
        display: grid;
        gap: 0.5rem;
        margin: 0;
      }
      .nums__row {
        display: flex;
        align-items: baseline;
        gap: 0.55rem;
      }
      .nums__row dt {
        font-size: clamp(1.4rem, 3vw, 1.75rem);
        font-weight: 700;
        color: var(--accent-text, #ff6a2b);
        font-variant-numeric: tabular-nums;
        line-height: 1;
      }
      .nums__row dd {
        margin: 0;
        color: var(--muted);
        font-size: 0.9rem;
      }
      .nums__feats {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.3rem;
        font-size: 0.88rem;
        color: var(--muted);
      }
      .nums__feats li::before {
        content: '·';
        color: var(--accent, #ff6a2b);
        margin-inline-end: 0.4rem;
      }
      .nums__link {
        margin-block-start: auto;
        padding-block-start: 0.3rem;
        font-weight: 600;
        font-size: 0.9rem;
      }
    `,
  ],
})
export class NumbersComponent {
  protected readonly i18n = inject(I18nService);
  private readonly store = inject(ProjectsService);
  /** Only projects with checked numbers get a card. */
  protected readonly projects = computed(() => this.store.projects().filter((p) => (p.metrics?.length ?? 0) > 0));
}
