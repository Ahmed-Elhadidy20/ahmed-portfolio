import { Injectable, signal } from '@angular/core';
import { getDb } from './firebase.client';

export interface Testimonial {
  id: string;
  quoteAr: string;
  quoteEn: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  /** Where the words came from, so a reader can check them. */
  sourceAr: string;
  sourceEn: string;
}

interface TestimonialDoc {
  quoteAr?: string;
  quoteEn?: string;
  nameAr?: string;
  nameEn?: string;
  roleAr?: string;
  roleEn?: string;
  sourceAr?: string;
  sourceEn?: string;
  order?: number;
}

/**
 * Client words, read from the Firestore `testimonials` collection.
 *
 * The section is honest by construction: there is no seed list and no fallback
 * text. While the collection is empty (it is today) the service returns an
 * empty array and the section renders nothing at all - no heading, no empty
 * card, no placeholder. A quote only appears once a real one is stored.
 */
@Injectable({ providedIn: 'root' })
export class TestimonialsService {
  readonly items = signal<Testimonial[]>([]);
  readonly loading = signal(true);
  private started = false;

  load(): void {
    if (this.started) return;
    this.started = true;
    void this.fetch();
  }

  private async fetch(): Promise<void> {
    try {
      const db = await getDb();
      const { collection, getDocs, query, orderBy } = await import('firebase/firestore/lite');
      const snapshot = await getDocs(query(collection(db, 'testimonials'), orderBy('order')));
      const list = snapshot.docs
        .map((doc) => {
          const data = doc.data() as TestimonialDoc;
          return {
            id: doc.id,
            quoteAr: data.quoteAr ?? data.quoteEn ?? '',
            quoteEn: data.quoteEn ?? data.quoteAr ?? '',
            nameAr: data.nameAr ?? data.nameEn ?? '',
            nameEn: data.nameEn ?? data.nameAr ?? '',
            roleAr: data.roleAr ?? data.roleEn ?? '',
            roleEn: data.roleEn ?? data.roleAr ?? '',
            sourceAr: data.sourceAr ?? data.sourceEn ?? '',
            sourceEn: data.sourceEn ?? data.sourceAr ?? '',
          } satisfies Testimonial;
        })
        // A quote with no words or no name is not a testimonial; skip it.
        .filter((item) => item.quoteEn !== '' && item.nameEn !== '');
      this.items.set(list);
    } catch (error) {
      console.warn('[testimonials] Firestore unavailable, showing none.', error);
      this.items.set([]);
    } finally {
      this.loading.set(false);
    }
  }
}
