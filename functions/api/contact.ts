/**
 * Pages Function: emails a contact-form message through Resend.
 *
 * Runs on Cloudflare Pages (free plan). The Resend API key lives in the project
 * as an encrypted secret (RESEND_API_KEY) and never reaches the browser.
 * Until a domain is verified in Resend, the sender is their test address
 * (onboarding@resend.dev), which may only deliver to the account owner's own
 * inbox - exactly the destination here. The visitor's address goes into
 * Reply-To so Ahmed can answer straight from his inbox.
 *
 * Spam handling, cheapest first:
 *  - honeypot field (`website`) that a human never sees
 *  - a minimum time on the form (`elapsedMs`)
 *  - an origin check so other sites cannot post to this endpoint
 *  - a best-effort per-IP limit kept in the Cloudflare cache (per data centre,
 *    not global: it slows a flood down rather than stopping it dead)
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

const ALLOWED_HOSTS = new Set([
  'ahmed-portfolio-oty.pages.dev',
  'localhost',
  '127.0.0.1',
]);

const WINDOW_SECONDS = 600;
const MAX_PER_WINDOW = 5;

const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const clean = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

/** Silent accept: bots get a normal answer, nothing is sent or stored. */
const drop = (): Response => json({ ok: true });

function hostOf(value: string | null): string {
  if (!value) return '';
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return '';
  }
}

/**
 * Best-effort fixed-window counter in the colo cache.
 * Returns false when this caller has used up the window.
 */
async function withinLimit(ip: string): Promise<boolean> {
  if (!ip) return true;
  try {
    const bucket = Math.floor(Date.now() / (WINDOW_SECONDS * 1000));
    const key = new Request(`https://rate-limit.internal/contact/${encodeURIComponent(ip)}/${bucket}`);
    const cache = caches.default;
    const hit = await cache.match(key);
    const used = hit ? Number(await hit.text()) || 0 : 0;
    if (used >= MAX_PER_WINDOW) return false;
    await cache.put(
      key,
      new Response(String(used + 1), {
        headers: { 'cache-control': `max-age=${WINDOW_SECONDS}` },
      }),
    );
    return true;
  } catch {
    // Never let the limiter take the form down.
    return true;
  }
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
  if (!env.RESEND_API_KEY) return json({ ok: false, error: 'email is not configured' }, 503);

  const origin = request.headers.get('origin');
  const sameOrigin = hostOf(origin) !== '' && ALLOWED_HOSTS.has(hostOf(origin));
  const marked = request.headers.get('x-portfolio-form') === '1';
  if (!sameOrigin && !(marked && !origin)) {
    return json({ ok: false, error: 'forbidden origin' }, 403);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'invalid JSON' }, 400);
  }

  // Honeypot: a real visitor never fills this.
  if (clean(body['website'], 200) !== '') return drop();

  // Submitted faster than a person can type a sentence.
  const elapsed = Number(body['elapsedMs']);
  if (Number.isFinite(elapsed) && elapsed < 1200) return drop();

  const name = clean(body['name'], 120);
  const email = clean(body['email'], 180);
  const message = clean(body['message'], 4000);
  const lang = clean(body['lang'], 5) || 'en';
  const serviceType = clean(body['serviceType'], 40);
  const budget = clean(body['budget'], 40);

  if (name.length < 2 || message.length < 10 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ ok: false, error: 'invalid fields' }, 400);
  }

  // Link dumps are the usual shape of form spam.
  const links = (message.match(/https?:\/\//gi) ?? []).length;
  if (links > 4) return json({ ok: false, error: 'too many links' }, 400);

  const ip = request.headers.get('cf-connecting-ip') ?? '';
  if (!(await withinLimit(ip))) {
    return json({ ok: false, error: 'too many messages, try again later' }, 429);
  }

  const to = env.CONTACT_TO || 'elhaddidiahmed@gmail.com';
  const from = env.CONTACT_FROM || 'Portfolio contact form <onboarding@resend.dev>';
  const escape = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: name ? `${name} <${email}>` : email,
      subject: `Portfolio message from ${name}`,
      html: `<h2>New message from the portfolio</h2>
<p><strong>Name:</strong> ${escape(name)}<br>
<strong>Email:</strong> ${escape(email)}<br>
<strong>Language:</strong> ${escape(lang)}<br>
<strong>Service:</strong> ${escape(serviceType || '-')}<br>
<strong>Budget:</strong> ${escape(budget || '-')}</p>
<p style="white-space:pre-wrap">${escape(message)}</p>`,
      text: `New message from the portfolio\n\nName: ${name}\nEmail: ${email}\nLanguage: ${lang}\nService: ${serviceType || '-'}\nBudget: ${budget || '-'}\n\n${message}`,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    return json({ ok: false, error: 'email provider rejected the message', detail: detail.slice(0, 300) }, 502);
  }
  return json({ ok: true });
}
