/**
 * Seeds the Firestore `projects` collection from scripts/projects.seed.json.
 * Needs a service account key (Firebase console -> Project settings -> Service accounts
 * -> Generate new private key) saved as scripts/service-account.json.
 *
 *   npm run seed
 */
import { readFile } from 'node:fs/promises';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const keyPath = new URL('./service-account.json', import.meta.url);
const key = JSON.parse(await readFile(keyPath, 'utf8'));
const projects = JSON.parse(await readFile(new URL('./projects.seed.json', import.meta.url), 'utf8'));

initializeApp({ credential: cert(key) });
const db = getFirestore();

let order = 0;
for (const project of projects) {
  const { id, ...data } = project;
  await db.collection('projects').doc(id).set({ ...data, order: order++ });
  console.log('seeded', id);
}
console.log('done:', projects.length, 'projects');
