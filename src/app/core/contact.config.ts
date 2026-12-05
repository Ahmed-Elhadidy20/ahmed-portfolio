/**
 * Email delivery for the contact form.
 *
 * Firestore stores every message; this key makes the same message land in
 * Ahmed's inbox without a server. Web3Forms free plan: 250 submissions a
 * month, no card, no account to keep alive. The key is public by design: it
 * can only post a message to the address it was created for.
 *
 * Leave it empty and the form still works, storing to Firestore only.
 */
export const WEB3FORMS_ACCESS_KEY = '046a4915-f750-4eac-aeee-8001b2a98980';
