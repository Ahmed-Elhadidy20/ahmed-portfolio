import { Injectable, signal } from '@angular/core';
import type { Project } from './site-data';
import { SEED_PROJECTS } from './site-data';

/**
 * The project list is content that lives in this repository, in `site-data.ts`.
 *
 * It used to be read from Firestore. It is not any more: the order, the copy and the
 * live links belong next to the code that renders them, so a change is a reviewed
 * commit instead of a console edit, and the first paint no longer waits on a network
 * read. Firestore still holds contact messages.
 */
@Injectable({ providedIn: 'root' })
export class ProjectsService {
  readonly projects = signal<Project[]>(SEED_PROJECTS);
  readonly loading = signal(false);

  /** Kept so callers do not have to know the list is local. */
  load(): void {
    this.loading.set(false);
  }
}
