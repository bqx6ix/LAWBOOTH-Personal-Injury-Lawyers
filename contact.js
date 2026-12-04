export async function onRequestPost({ request, env }) {
  const headers = { 'content-type': 'application/json; charset=utf-8' };
  try {
    const data = await request.json();
    const name = String(data.name || '').trim().slice(0,120);
    const email = String(data.email || '').trim().slice(0,180);
    const phone = String(data.phone || '').trim().slice(0,60);
    const matter = String(data.matter || '').trim().slice(0,100);
    const message = String(data.message || '').trim().slice(0,2500);
    const consent = data.consent === 'yes';
    if (!name || !email || !consent || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: 'Please provide your name, a valid email address and consent to be contacted.' }), { status: 400, headers });
    }
    if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
      return new Response(JSON.stringify({ error: 'The contact form has not been configured yet.' }), { status: 503, headers });
    }
    const safe = s => s.replace(/[<>]/g, '');
    const body = `New Law Booth website inquiry\n\nName: ${safe(name)}\nEmail: ${safe(email)}\nPhone: ${safe(phone)}\nMatter: ${safe(matter)}\n\nMessage:\n${safe(message)}\n\nSubmitted through lawbooth.ca. This inquiry does not create a lawyer-client relationship.`;
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: email, subject: `New personal injury inquiry — ${name}`, text: body })
    });
    if (!sent.ok) return new Response(JSON.stringify({ error: 'We could not send your inquiry right now. Please call our office.' }), { status: 502, headers });
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Please check your details and try again.' }), { status: 400, headers });
  }
}
