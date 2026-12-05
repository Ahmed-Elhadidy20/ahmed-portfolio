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
   * Web3Forms. Firestore decides what the visitor sees: if that write fails the
   * typed text stays on screen and the form offers a retry.
   */
  async send(payload: ContactMessage): Promise<void> {
    const mailed = this.email(payload);
    try {
      await this.store(payload);
    } catch (error) {
      console.warn('[contact] Firestore copy failed', error);
      throw error;
    }
    await mailed;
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

  /**
   * Web3Forms has no CORS headers on its API, so a fetch() is blocked by the
   * browser. A plain form POST into a hidden frame is not subject to CORS and
   * delivers the same submission. It is fire-and-forget: the page cannot read
   * the result of a cross-origin form post, and the Firestore copy is what the
   * visitor's success message depends on.
   */
  private email(payload: ContactMessage): Promise<void> {
    if (!WEB3FORMS_ACCESS_KEY || typeof document === 'undefined') return Promise.resolve();

    const frame = document.createElement('iframe');
    frame.name = 'w3f-' + Math.random().toString(36).slice(2);
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:absolute;width:0;height:0;border:0;opacity:0;';

    const form = document.createElement('form');
    form.action = 'https://api.web3forms.com/submit';
    form.method = 'POST';
    form.target = frame.name;
    form.style.display = 'none';

    const fields: Record<string, string> = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Portfolio message from ${payload.name}`,
      from_name: 'ahmed-portfolio-oty.pages.dev',
      name: payload.name,
      email: payload.email,
      message: payload.message,
      lang: payload.lang,
    };
    for (const [name, value] of Object.entries(fields)) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    }

    document.body.append(frame, form);
    form.submit();
    setTimeout(() => {
      form.remove();
      frame.remove();
    }, 8000);
    return Promise.resolve();
  }
}
