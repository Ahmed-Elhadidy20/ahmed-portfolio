import type { Firestore } from 'firebase/firestore/lite';
import { FIREBASE_ENABLED, firebaseConfig } from './firebase.config';

let dbPromise: Promise<Firestore> | null = null;

/** Lazily creates the Firestore (lite) client so the SDK stays out of the first bundle. */
export function getDb(): Promise<Firestore> {
  if (!FIREBASE_ENABLED) {
    return Promise.reject(new Error('firebase-not-configured'));
  }
  if (!dbPromise) {
    dbPromise = (async () => {
      const { initializeApp, getApps } = await import('firebase/app');
      const { getFirestore } = await import('firebase/firestore/lite');
      const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
      return getFirestore(app);
    })();
  }
  return dbPromise;
}
