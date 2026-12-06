import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HeaderComponent } from './ui/header';
import { HeroComponent } from './ui/hero';
import { ServicesComponent } from './ui/services';
import { WorkComponent } from './ui/work';
import { AboutComponent } from './ui/about';
import { ContactComponent } from './ui/contact';
import { TestimonialsComponent } from './ui/testimonials';
import { FooterComponent } from './ui/footer';
import { I18nService } from './core/i18n.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    HeroComponent,
    ServicesComponent,
    WorkComponent,
    AboutComponent,
    ContactComponent,
    TestimonialsComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly i18n = inject(I18nService);
  private readonly router = inject(Router);
  private readonly url = signal(this.router.url);
  /** The home page is the long scrolling page; project pages replace it. */
  protected readonly isDetail = computed(() => this.url().startsWith('/work/'));

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.url.set(this.router.url));
  }
}
