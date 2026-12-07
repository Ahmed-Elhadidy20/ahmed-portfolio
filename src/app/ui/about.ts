import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { EXPERIENCE, PROFILE, type ExperienceItem } from '../core/site-data';
import { RevealDirective } from '../core/reveal.directive';
import type { DictKey } from '../core/i18n';

@Component({
  selector: 'app-about',
  imports: [RevealDirective, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  protected readonly i18n = inject(I18nService);
  /** In-page links keep the language prefix; a bare `#contact` rewrote the URL to `/#contact`. */
  protected readonly homePath = computed(() => this.i18n.basePath());
  protected readonly profile = PROFILE;
  protected readonly experience = EXPERIENCE;
  protected readonly imgFailed = signal(false);
  protected readonly skillKeys: DictKey[] = [
    'about.skill1',
    'about.skill2',
    'about.skill3',
    'about.skill4',
    'about.skill5',
    'about.skill6',
  ];

  protected note(item: ExperienceItem): string {
    return item.noteAr ? this.i18n.pick(item.noteAr, item.noteEn ?? '') : '';
  }
}
