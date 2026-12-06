import { Injectable, signal } from '@angular/core';
import type { Project } from './site-data';
import { REPO_BY_ID, SEED_PROJECTS } from './site-data';
import { getDb } from './firebase.client';

export type ProjectsSource = 'seed' | 'firestore';

interface ProjectDoc {
  kickerAr?: string;
  kickerEn?: string;
  titleAr?: string;
  titleEn?: string;
  summaryAr?: string;
  summaryEn?: string;
  problemAr?: string;
  problemEn?: string;
  resultAr?: string;
  resultEn?: string;
  builtAr?: string[];
  builtEn?: string[];
  stack?: string[];
  tags?: string[];
  url?: string;
  repo?: string;
  image?: string;
  imageAltAr?: string;
  imageAltEn?: string;
  order?: number;
}

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  readonly projects = signal<Project[]>(SEED_PROJECTS);
  readonly source = signal<ProjectsSource>('seed');
  readonly loading = signal(true);
  private started = false;

  load(): void {
    if (this.started) return;
    this.started = true;
    void this.fetchFromFirestore();
  }

  private async fetchFromFirestore(): Promise<void> {
    try {
      const db = await getDb();
      const { collection, getDocs, query, orderBy } = await import('firebase/firestore/lite');
      const snapshot = await getDocs(query(collection(db, 'projects'), orderBy('order')));
      const list: Project[] = snapshot.docs.map((doc) => {
        const data = doc.data() as ProjectDoc;
        const titleEn = data.titleEn ?? data.titleAr ?? '';
        const titleAr = data.titleAr ?? titleEn;
        return {
          id: doc.id,
          kickerAr: data.kickerAr ?? data.kickerEn ?? '',
          kickerEn: data.kickerEn ?? data.kickerAr ?? '',
          titleAr,
          titleEn,
          summaryAr: data.summaryAr ?? data.summaryEn ?? '',
          summaryEn: data.summaryEn ?? data.summaryAr ?? '',
          problemAr: data.problemAr ?? data.summaryAr ?? '',
          problemEn: data.problemEn ?? data.summaryEn ?? '',
          resultAr: data.resultAr ?? '',
          resultEn: data.resultEn ?? '',
          builtAr: data.builtAr ?? data.builtEn ?? [],
          builtEn: data.builtEn ?? data.builtAr ?? [],
          stack: data.stack ?? data.tags ?? [],
          url: data.url ?? '#',
          repo: data.repo ?? REPO_BY_ID[doc.id] ?? '',
          image: data.image ?? 'img/projects/admin.jpg',
          imageAltAr: data.imageAltAr ?? titleAr,
          imageAltEn: data.imageAltEn ?? titleEn,
        };
      });
      if (list.length > 0) {
        this.projects.set(list);
        this.source.set('firestore');
      }
    } catch (error) {
      console.warn('[projects] Firestore unavailable, serving the local list.', error);
    } finally {
      this.loading.set(false);
    }
  }
}
