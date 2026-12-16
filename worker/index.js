// Cloudflare Worker: serves the static Astro build and handles POST /api/contact.
// Email is sent through Resend (https://resend.com). Set the secret with:
//   npx wrangler secret put RESEND_API_KEY
// CONTACT_TO / CONTACT_FROM are set in wrangler.jsonc. The FROM domain must be verified in Resend.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405);

      let data;
      try {
        data = Object.fromEntries(await request.formData());
      } catch {
        return json({ ok: false, error: 'Bad request' }, 400);
      }

      // Honeypot: pretend success for bots.
      if (data.company) return json({ ok: true });

      const name = String(data.name || '').trim().slice(0, 200);
      const email = String(data.email || '').trim().slice(0, 200);
      const phone = String(data.phone || '').trim().slice(0, 50);
      const message = String(data.message || '').trim().slice(0, 5000);

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: 'Invalid email' }, 400);
      if (!env.RESEND_API_KEY) return json({ ok: false, error: 'Email not configured' }, 503);

      const html = `
        <h2>New website inquiry — Memphis Adoption Attorneys</h2>
        <p><strong>Name:</strong> ${esc(name)}<br/>
        <strong>Email:</strong> ${esc(email)}<br/>
        <strong>Phone:</strong> ${esc(phone)}</p>
        <p><strong>Message:</strong><br/>${esc(message).replace(/\n/g, '<br/>')}</p>`;

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          from: env.CONTACT_FROM,
          to: [env.CONTACT_TO],
          reply_to: email,
          subject: `Website inquiry from ${name || email}`,
          html,
        }),
      });

      return res.ok ? json({ ok: true }) : json({ ok: false, error: 'Send failed' }, 502);
    }

    return env.ASSETS.fetch(request);
  },
};
