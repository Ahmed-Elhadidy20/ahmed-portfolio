/**
 * Firebase (Spark / free tier) web config.
 * Fill these values from Firebase console -> Project settings -> Your apps -> Web app.
 * While `enabled` is false the site runs on the local project list and the contact
 * form shows a clear error instead of pretending to send.
 */
export const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

export const FIREBASE_ENABLED = false;
