import { Component, HostListener, computed, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import type { Lang } from '../core/i18n';
import { ThemeService } from '../core/theme.service';
import { PROFILE, whatsappLink } from '../core/site-data';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly theme = inject(ThemeService);
  protected readonly profile = PROFILE;
  private readonly router = inject(Router);
  /** Every in-site link keeps the current language prefix, so `/ar` stays `/ar`. */
  protected readonly homePath = computed(() => this.i18n.basePath());
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  protected readonly waHref = computed(() =>
    whatsappLink(
      this.i18n.pick(
        'السلام عليكم أحمد، شفت البورتفوليو وحابب أتكلم معاك في مشروع.',
        'Hi Ahmed, I saw your portfolio and would like to talk about a project.',
      ),
    ),
  );

  protected readonly links = computed(() => [
    { fragment: 'services', label: this.i18n.t('nav.services') },
    { fragment: 'work', label: this.i18n.t('nav.work') },
    { fragment: 'about', label: this.i18n.t('nav.about') },
    { fragment: 'contact', label: this.i18n.t('nav.contact') },
  ]);

  constructor() {
    effect(() => {
      const open = this.menuOpen();
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMenu();
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }

  /**
   * Switches language: the page flips first, then the URL follows to the other
   * language prefix, same page.
   *
   * The prefix pattern only accepted a `/` or the end of the URL after the
   * language. A nav link leaves a fragment in the URL (`/en#contact`), so nothing
   * was stripped, the toggle navigated to `/ar/en#contact`, the wildcard route
   * swallowed that back to `/#contact`, and the language never changed: the click
   * looked dead. The lookahead now also accepts `?` and `#`.
   *
   * The language is set before the navigation as well, so the click always flips
   * the page even if the navigation itself is ignored or cancelled; the URL then
   * catches up for shareable links.
   *
   * The router resets the scroll position to the top on every navigation, so the
   * offset is put back once that reset has run: switching language should keep
   * the reader where they were, not throw them back to the hero.
   */
  protected switchLang(): void {
    const next: Lang = this.i18n.lang() === 'ar' ? 'en' : 'ar';
    const rest = this.router.url.replace(/^\/(ar|en)(?=[/?#]|$)/, '');
    const target = `/${next}${rest === '/' ? '' : rest}`;
    const y = typeof window === 'undefined' ? 0 : window.scrollY;

    this.i18n.set(next);

    this.router
      .navigateByUrl(target)
      .catch(() => false)
      .finally(() => {
        if (typeof window === 'undefined') return;
        const restore = () => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        // Two frames: the router's own scroll reset runs on the frame after NavigationEnd.
        requestAnimationFrame(() => {
          restore();
          requestAnimationFrame(restore);
        });
      });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
