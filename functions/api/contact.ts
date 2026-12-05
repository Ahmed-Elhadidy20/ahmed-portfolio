/**
 * Pages Function: emails a contact-form message through Brevo.
 *
 * Runs on Cloudflare Pages (free plan). The Brevo API key lives in the project
 * as an encrypted secret (BREVO_API_KEY) and never reaches the browser.
 * Sender must be an address verified in Brevo; the visitor's address goes into
 * Reply-To so Ahmed can answer straight from his inbox.
 */

interface Env {
  BREVO_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const clean = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
  if (!env.BREVO_API_KEY) return json({ ok: false, error: 'email is not configured' }, 503);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'invalid JSON' }, 400);
  }

  const name = clean(body['name'], 120);
  const email = clean(body['email'], 180);
  const message = clean(body['message'], 4000);
  const lang = clean(body['lang'], 5) || 'en';

  if (name.length < 2 || message.length < 10 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ ok: false, error: 'invalid fields' }, 400);
  }

  const to = env.CONTACT_TO || 'elhaddidiahmed@gmail.com';
  const from = env.CONTACT_FROM || 'elhaddidiahmed@gmail.com';
  const escape = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: 'Portfolio contact form', email: from },
      to: [{ email: to }],
      replyTo: { email, name },
      subject: `Portfolio message from ${name}`,
      htmlContent: `<h2>New message from the portfolio</h2>
<p><strong>Name:</strong> ${escape(name)}<br>
<strong>Email:</strong> ${escape(email)}<br>
<strong>Language:</strong> ${escape(lang)}</p>
<p style="white-space:pre-wrap">${escape(message)}</p>`,
      textContent: `New message from the portfolio\n\nName: ${name}\nEmail: ${email}\nLanguage: ${lang}\n\n${message}`,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    return json({ ok: false, error: 'email provider rejected the message', detail: detail.slice(0, 300) }, 502);
  }
  return json({ ok: true });
}
