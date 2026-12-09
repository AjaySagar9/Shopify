import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const endpoint = process.env.NEWSLETTER_SUBSCRIBE_URL;
  const token = process.env.NEWSLETTER_SUBSCRIBE_TOKEN;
  let email = '';
  try {
    email = String((await request.json()).email || '').trim();
  } catch {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  if (!endpoint) return NextResponse.json({ error: 'Newsletter signup is not connected yet.' }, { status: 503 });

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ email }),
    cache: 'no-store',
  });
  if (!response.ok) return NextResponse.json({ error: 'We could not subscribe you right now. Please try again later.' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
