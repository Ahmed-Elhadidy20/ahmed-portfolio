import { Injectable } from '@angular/core';
import { getDb } from './firebase.client';
import { WEB3FORMS_ACCESS_KEY } from './contact.config';
import type { Lang } from './i18n';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  lang: Lang;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  /**
   * Every message goes to two places: the Firestore `messages` collection
   * (the durable record Ahmed reads in the console) and his inbox through
   * Web3Forms. The visitor sees a success as soon as one of the two accepted
   * the message, and the typed text is kept on screen if both failed.
   */
  async send(payload: ContactMessage): Promise<void> {
    const [stored, mailed] = await Promise.allSettled([this.store(payload), this.email(payload)]);
    const storedOk = stored.status === 'fulfilled';
    const mailedOk = mailed.status === 'fulfilled' && mailed.value === true;

    if (!storedOk && !mailedOk) {
      throw new Error('contact: neither the Firestore copy nor the email copy was accepted');
    }
    if (!storedOk) console.warn('[contact] Firestore copy failed', stored.reason);
    if (WEB3FORMS_ACCESS_KEY && !mailedOk) {
      console.warn('[contact] email copy failed', mailed.status === 'rejected' ? mailed.reason : 'rejected');
    }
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

  private async email(payload: ContactMessage): Promise<boolean> {
    if (!WEB3FORMS_ACCESS_KEY) return false;
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Portfolio message from ${payload.name}`,
        from_name: 'ahmed-portfolio-oty.pages.dev',
        name: payload.name,
        email: payload.email,
        message: payload.message,
        lang: payload.lang,
      }),
    });
    return response.ok;
  }
}
