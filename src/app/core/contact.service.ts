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

@Injectable({ providedIn: 'root' })
export class ContactService {
  /**
   * Every message goes to two places: the Firestore `messages` collection (the
   * durable record) and Ahmed's inbox, through the Pages Function at
   * /api/contact, which calls Resend with a key that stays on the server.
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
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            accept: 'application/json',
            'x-portfolio-form': '1',
          },
          body: JSON.stringify(payload),
        });
        if (response.ok) return true;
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
