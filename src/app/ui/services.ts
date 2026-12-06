import { Component, inject } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { SERVICES, whatsappLink, type ServiceItem } from '../core/site-data';
import { RevealDirective } from '../core/reveal.directive';

@Component({
  selector: 'app-services',
  imports: [RevealDirective],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly services = SERVICES;

  /** Egyptian-pound figure, printed with thousands separators. */
  protected egp(service: ServiceItem): string {
    return service.priceEgp === undefined ? '' : service.priceEgp.toLocaleString('en-US');
  }

  protected wa(service: ServiceItem): string {
    return whatsappLink(this.i18n.pick(service.waTextAr, service.waTextEn));
  }
}
