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
   * Switches language by navigating to the other language URL, same page.
   * The router resets the scroll position to the top on every navigation, so the
   * offset is put back once that reset has run: switching language should keep
   * the reader where they were, not throw them back to the hero.
   */
  protected async switchLang(): Promise<void> {
    const next: Lang = this.i18n.lang() === 'ar' ? 'en' : 'ar';
    const rest = this.router.url.replace(/^\/(ar|en)(?=\/|$)/, '');
    const y = typeof window === 'undefined' ? 0 : window.scrollY;
    await this.router.navigateByUrl(`/${next}${rest === '/' ? '' : rest}`);
    if (typeof window === 'undefined') return;
    const restore = () => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    // Two frames: the router's own scroll reset runs on the frame after NavigationEnd.
    requestAnimationFrame(() => {
      restore();
      requestAnimationFrame(restore);
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
