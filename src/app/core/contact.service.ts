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
  async send(payload: ContactMessage): Promise<void> {
    const db = await getDb();
    const { collection, addDoc, serverTimestamp } = await import('firebase/firestore/lite');
    await addDoc(collection(db, 'messages'), {
      ...payload,
      source: 'portfolio',
      createdAt: serverTimestamp(),
      userAgent: typeof navigator === 'undefined' ? '' : navigator.userAgent.slice(0, 180),
    });
  }
}
