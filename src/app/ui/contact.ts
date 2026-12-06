import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { I18nService } from '../core/i18n.service';
import { ContactService } from '../core/contact.service';
import { PROFILE, whatsappLink } from '../core/site-data';
import { RevealDirective } from '../core/reveal.directive';

type SendState = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly profile = PROFILE;
  private readonly contacts = inject(ContactService);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly state = signal<SendState>('idle');
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    /** Optional, but a message that says which system and what budget is answerable in one reply. */
    serviceType: [''],
    budget: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
    /** Honeypot: kept out of sight, so only bots fill it in. */
    website: [''],
  });

  private readonly openedAt = Date.now();

  protected readonly waHref = computed(() =>
    whatsappLink(
      this.i18n.pick(
        'السلام عليكم أحمد، شفت البورتفوليو وحابب أتكلم معاك في مشروع.',
        'Hi Ahmed, I saw your portfolio and would like to talk about a project.',
      ),
    ),
  );

  protected readonly mailto = computed(() => `mailto:${PROFILE.email}`);

  protected async submit(): Promise<void> {
    if (this.state() === 'sending') return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.state.set('sending');
    try {
      const { name, email, message, website, serviceType, budget } = this.form.getRawValue();
      await this.contacts.send({
        name,
        email,
        message,
        serviceType,
        budget,
        lang: this.i18n.lang(),
        website,
        elapsedMs: Date.now() - this.openedAt,
      });
      this.form.reset();
      this.state.set('success');
    } catch (error) {
      // The typed text stays in the form so nothing is lost.
      console.warn('[contact] send failed', error);
      this.state.set('error');
    }
  }

  protected retry(): void {
    this.state.set('idle');
  }

  protected startOver(): void {
    this.form.reset();
    this.state.set('idle');
  }
}
