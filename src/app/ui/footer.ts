import { Component, inject } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { PROFILE } from '../core/site-data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
}
