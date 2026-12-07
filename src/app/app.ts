import { Component, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HeaderComponent } from './ui/header';
import { FooterComponent } from './ui/footer';
import { I18nService } from './core/i18n.service';
import type { Lang } from './core/i18n';

const SITE = 'https://ahmed-portfolio-oty.pages.dev';

/**
 * The shell: header, the routed page, footer. The home page is a route now
 * (`HomeComponent`), so this component holds no section markup and no idea
 * which page is showing.
 *
 * It also keeps the URL and the language in step: `/ar/...` means Arabic,
 * `/en/...` means English, and a page without a prefix keeps whatever the
 * visitor last chose. The canonical link is rewritten on every navigation so
 * the two language URLs are not counted as duplicates.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly i18n = inject(I18nService);
  private readonly router = inject(Router);

  constructor() {
    this.sync();
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.sync());
  }

  private sync(): void {
    const lang = this.routeLang();
    this.i18n.applyRouteLang(lang);
    this.setCanonical(lang ?? this.i18n.lang());
  }

  /** The `data.lang` of the deepest matched route, if it declares one. */
  private routeLang(): Lang | null {
    let node: ActivatedRoute | null = this.router.routerState.root;
    let found: Lang | null = null;
    while (node) {
      const value = node.snapshot?.data['lang'];
      if (value === 'ar' || value === 'en') found = value;
      node = node.firstChild;
    }
    return found;
  }

  private setCanonical(lang: Lang): void {
    // `/`, `?` or `#` can follow the prefix; a nav link leaves a fragment there.
    const path = this.router.url.replace(/^\/(ar|en)(?=[/?#]|$)/, '').split('?')[0].split('#')[0];
    const url = `${SITE}/${lang}${path === '/' ? '' : path}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = url;
  }
}
