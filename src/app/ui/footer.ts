import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { PROFILE } from '../core/site-data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
  protected readonly homePath = computed(() => this.i18n.basePath());

  /**
   * Back to top scrolls; it does not navigate. Following the link re-runs the
   * route and reloads the page, which is what it used to do.
   */
  protected toTop(event: Event): void {
    if (typeof window === 'undefined') return;
    event.preventDefault();
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
}
