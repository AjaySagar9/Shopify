import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const endpoint = process.env.CONTACT_FORM_ENDPOINT;
  const token = process.env.CONTACT_FORM_TOKEN;
  const body = await request.json().catch(() => null);
  const name = String(body?.name || '').trim();
  const email = String(body?.email || '').trim();
  const phone = String(body?.phone || '').trim();
  const message = String(body?.message || '').trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !message) return NextResponse.json({ error: 'Complete all contact fields with a valid email address.' }, { status: 400 });
  if (!endpoint) return NextResponse.json({ error: 'Contact form delivery is not configured.' }, { status: 503 });

  const response = await fetch(endpoint, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ name, email, phone, message }), cache: 'no-store',
  });
  if (!response.ok) return NextResponse.json({ error: 'We could not send your message. Please try again later.' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
