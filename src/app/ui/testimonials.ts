import { Component, OnInit, inject } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { TestimonialsService } from '../core/testimonials.service';
import { RevealDirective } from '../core/reveal.directive';

/**
 * Client words. Renders nothing while there are none - no heading, no empty
 * state, no placeholder - so the page never shows praise that does not exist.
 */
@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective],
  template: `
    @if (items().length) {
      <section class="section" id="testimonials">
        <div class="container">
          <header class="section-head" appReveal>
            <span class="eyebrow"><b>{{ i18n.t('testimonials.index') }}</b>{{ i18n.t('testimonials.label') }}</span>
            <h2 class="section-title">{{ i18n.t('testimonials.title') }}</h2>
          </header>

          <ul class="quotes">
            @for (item of items(); track item.id) {
              <li class="quote card" appReveal>
                <blockquote>{{ i18n.pick(item.quoteAr, item.quoteEn) }}</blockquote>
                <p class="quote__by">
                  <strong>{{ i18n.pick(item.nameAr, item.nameEn) }}</strong>
                  @if (i18n.pick(item.roleAr, item.roleEn)) {
                    <small>{{ i18n.pick(item.roleAr, item.roleEn) }}</small>
                  }
                </p>
                @if (i18n.pick(item.sourceAr, item.sourceEn)) {
                  <small class="quote__src">{{ i18n.pick(item.sourceAr, item.sourceEn) }}</small>
                }
              </li>
            }
          </ul>
        </div>
      </section>
    }
  `,
  styles: [
    `
      .quotes {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 1.25rem;
        grid-template-columns: 1fr;
      }
      @media (min-width: 860px) {
        .quotes {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .quote {
        margin: 0;
        padding: clamp(1.25rem, 3vw, 1.9rem);
        text-align: start;
      }
      .quote blockquote {
        margin: 0 0 1rem;
        font-size: clamp(1rem, 1.6vw, 1.12rem);
        line-height: 1.75;
      }
      .quote blockquote::before {
        content: '\\201C';
        color: var(--accent, #ff6a2b);
        font-size: 1.6rem;
        line-height: 0;
        margin-inline-end: 0.15rem;
      }
      .quote__by {
        display: grid;
        gap: 0.15rem;
        margin: 0;
      }
      .quote__by small,
      .quote__src {
        color: var(--muted);
        font-size: 0.85rem;
      }
      .quote__src {
        display: inline-block;
        margin-block-start: 0.6rem;
      }
    `,
  ],
})
export class TestimonialsComponent implements OnInit {
  protected readonly i18n = inject(I18nService);
  private readonly store = inject(TestimonialsService);
  protected readonly items = this.store.items;

  ngOnInit(): void {
    this.store.load();
  }
}
