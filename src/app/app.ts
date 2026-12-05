import { Component, inject } from '@angular/core';
import { HeaderComponent } from './ui/header';
import { HeroComponent } from './ui/hero';
import { ServicesComponent } from './ui/services';
import { WorkComponent } from './ui/work';
import { AboutComponent } from './ui/about';
import { ContactComponent } from './ui/contact';
import { FooterComponent } from './ui/footer';
import { I18nService } from './core/i18n.service';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    HeroComponent,
    ServicesComponent,
    WorkComponent,
    AboutComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly i18n = inject(I18nService);
}
