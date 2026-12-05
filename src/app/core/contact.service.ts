import { Injectable } from '@angular/core';
import { getDb } from './firebase.client';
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
   * Every message goes to two places: the Firestore `messages` collection (the
   * durable record) and Ahmed's inbox, through the Pages Function at
   * /api/contact, which calls Brevo with a key that stays on the server.
   *
   * Firestore decides what the visitor sees: if that write fails the typed text
   * stays on screen and the form offers a retry.
   */
  async send(payload: ContactMessage): Promise<void> {
    const mailed = this.email(payload);
    try {
      await this.store(payload);
    } catch (error) {
      console.warn('[contact] Firestore copy failed', error);
      throw error;
    }
    if (!(await mailed)) console.warn('[contact] email copy failed');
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
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      return response.ok;
    } catch (error) {
      console.warn('[contact] email request failed', error);
      return false;
    }
  }
}
