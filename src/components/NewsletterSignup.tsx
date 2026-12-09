'use client';

import { FormEvent, useState } from 'react';
import { useStore } from '@/context/StoreContext';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useStore();

  const subscribe = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not subscribe.');
      setEmail('');
      showToast('You’re subscribed to Lamora updates.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Could not subscribe.');
    } finally {
      setSubmitting(false);
    }
  };

  return <form className="newsletter-form" onSubmit={subscribe}><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" aria-label="Email address" /><button type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Subscribe'}</button></form>;
}
