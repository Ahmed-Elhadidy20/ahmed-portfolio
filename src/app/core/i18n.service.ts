import { Injectable, computed, effect, signal } from '@angular/core';
import { DICTS, type DictKey, type Lang } from './i18n';

const STORAGE_KEY = 'eh-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Lang>(this.readStored());
  readonly dir = computed(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly isAr = computed(() => this.lang() === 'ar');
  /** The URL prefix for the current language: `/ar` or `/en`. */
  readonly basePath = computed(() => `/${this.lang()}`);

  constructor() {
    effect(() => {
      const lang = this.lang();
      const root = document.documentElement;
      root.setAttribute('lang', lang);
      root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* storage can be blocked; the site still works */
      }
    });
  }

  t(key: DictKey): string {
    return DICTS[this.lang()][key];
  }

  pick(ar: string, en: string): string {
    return this.lang() === 'ar' ? ar : en;
  }

  set(lang: Lang): void {
    this.lang.set(lang);
  }

  toggle(): void {
    this.lang.set(this.lang() === 'ar' ? 'en' : 'ar');
  }

  /** Called on every navigation: `/ar/...` forces Arabic, `/en/...` forces English. */
  applyRouteLang(lang: Lang | null): void {
    if (lang && lang !== this.lang()) this.lang.set(lang);
  }

  private readStored(): Lang {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      if (value === 'en' || value === 'ar') return value;
    } catch {
      /* ignore */
    }
    return 'ar';
  }
}
