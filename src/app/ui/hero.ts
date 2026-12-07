import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { PROFILE, STACK, whatsappLink } from '../core/site-data';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  protected readonly i18n = inject(I18nService);
  /** In-page links keep the language prefix; a bare `#work` rewrote the URL to `/#work`. */
  protected readonly homePath = computed(() => this.i18n.basePath());
  protected readonly profile = PROFILE;
  protected readonly stack = [...STACK, ...STACK];
  protected readonly imgFailed = signal(false);

  protected readonly waHref = computed(() =>
    whatsappLink(
      this.i18n.pick(
        'السلام عليكم أحمد، شفت البورتفوليو وحابب أتكلم معاك في مشروع.',
        'Hi Ahmed, I saw your portfolio and would like to talk about a project.',
      ),
    ),
  );
}
