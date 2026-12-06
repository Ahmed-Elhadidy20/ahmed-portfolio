import { Injectable } from '@angular/core';
import { getDb } from './firebase.client';
import type { Lang } from './i18n';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  lang: Lang;
  /** Which system the visitor wants, and the budget range they picked. */
  serviceType?: string;
  budget?: string;
}

export interface ContactSubmission extends ContactMessage {
  /** Honeypot: hidden from people, filled by bots. */
  website: string;
  /** Milliseconds between the form appearing and the submit. */
  elapsedMs: number;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
/** Public form id from the Web3Forms dashboard; the receiving address is set there. */
const WEB3FORMS_ACCESS_KEY = '2a6c6380-3af9-4a29-8bff-510a2a37e421';

@Injectable({ providedIn: 'root' })
export class ContactService {
  /**
   * Every message goes to two places: the Firestore `messages` collection (the
   * durable record) and Ahmed's inbox, through Web3Forms. The access key is a
   * public form id, so it is safe in client code; the address that receives the
   * mail is a setting in the Web3Forms dashboard, not in this file.
   *
   * Order matters. The Firestore write runs first: if it fails the visitor sees
   * the error state with their text still in the form, and no success is shown.
   * The email copy is retried a few times; if every attempt fails the visitor is
   * told to try again or use WhatsApp rather than being told it went through,
   * because the inbox copy is the one Ahmed actually reads.
   */
  async send(submission: ContactSubmission): Promise<void> {
    const { website, elapsedMs, ...payload } = submission;
    await this.store(payload);
    const mailed = await this.email({ ...submission, website, elapsedMs });
    if (!mailed) throw new Error('email copy failed');
  }

  private async store(payload: ContactMessage): Promise<void> {
    const db = await getDb();
    const { collection, addDoc, serverTimestamp } = await import('firebase/firestore/lite');
    await addDoc(collection(db, 'messages'), {
      ...payload,
      source: 'portfolio',
      createdAt: serverTimestamp(),
      userAgent: typeof navigator === 'undefined' ? '' : navigator.userAgent.slice(0, 180),
    });
  }

  private async email(payload: ContactSubmission): Promise<boolean> {
    const waits = [0, 1200, 3000];
    for (const wait of waits) {
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
      try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: { 'content-type': 'application/json', accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: 'Portfolio contact form',
            from_name: 'Ahmed portfolio',
            // Web3Forms uses this field as the Reply-To, so replying reaches the visitor.
            replyto: payload.email,
            name: payload.name,
            email: payload.email,
            message: payload.message,
            service: payload.serviceType ?? '',
            budget: payload.budget ?? '',
            language: payload.lang,
            botcheck: false,
          }),
        });
        if (response.ok) {
          const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
          if (result?.success) return true;
          // A rejected key or blocked address is not worth retrying.
          console.warn('[contact] email rejected by form service', result);
          return false;
        }
        // 4xx means the request itself is wrong; retrying cannot help.
        if (response.status >= 400 && response.status < 500 && response.status !== 429) {
          console.warn('[contact] email rejected', response.status, await response.text().catch(() => ''));
          return false;
        }
      } catch (error) {
        console.warn('[contact] email request failed', error);
      }
    }
    return false;
  }
}
