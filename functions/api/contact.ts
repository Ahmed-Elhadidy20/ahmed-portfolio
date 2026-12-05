/**
 * Pages Function: emails a contact-form message through Resend.
 *
 * Runs on Cloudflare Pages (free plan). The Resend API key lives in the project
 * as an encrypted secret (RESEND_API_KEY) and never reaches the browser.
 * Until a domain is verified in Resend, the sender is their test address
 * (onboarding@resend.dev), which may only deliver to the account owner's own
 * inbox - exactly the destination here. The visitor's address goes into
 * Reply-To so Ahmed can answer straight from his inbox.
 */

interface Env {
  RESEND_API_KEY?: string;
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
  if (!env.RESEND_API_KEY) return json({ ok: false, error: 'email is not configured' }, 503);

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
<strong>Language:</strong> ${escape(lang)}</p>
<p style="white-space:pre-wrap">${escape(message)}</p>`,
      text: `New message from the portfolio\n\nName: ${name}\nEmail: ${email}\nLanguage: ${lang}\n\n${message}`,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    return json({ ok: false, error: 'email provider rejected the message', detail: detail.slice(0, 300) }, 502);
  }
  return json({ ok: true });
}
