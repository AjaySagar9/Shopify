'use client';

import React, { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = { name: form.name, email: form.email, phone: String(formData.get('phone') || ''), message: form.message };
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (response.ok) {
        showToast('Your message has been sent.');
        setForm({ name: '', email: '', message: '' });
        formElement.reset();
        return;
      }
      if (response.status !== 503) throw new Error(result.error || 'Could not send your message.');
    } catch (error) {
      if (!(error instanceof Error) || !error.message.includes('not configured')) {
        showToast(error instanceof Error ? error.message : 'Could not send your message.');
        return;
      }
    }
    const subject = encodeURIComponent(`Customer enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${payload.phone}`);
    showToast('Opening your email app to send this message.');
    window.location.href = `mailto:hello@lamorademo.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <div className="page-breadcrumb-banner"><h1>Contact</h1><div className="breadcrumb-links"><Link href="/">Home</Link><span>/</span><span>Contact</span></div></div>
      <section className="contact-promise section-container">
        <span>QUESTIONS?</span>
        <h2>We’re here to help with sizing, styling and anything else</h2>
        <div className="contact-promise-points"><span>3 Year Warranty</span><span>Extended 90 Day Returns</span><span>Expedited Shipping</span></div>
        <Link href="/pages/faqs" className="btn-lamora-outline">Read FAQs</Link>
      </section>
      <div className="contact-reference-grid section-container">
        <section className="contact-form-card">
          <h2>Got Any Questions?</h2><p>Use the form below to get in touch with the sales team.</p>
          <form onSubmit={handleSubmit}>
            <div className="lamora-form-field"><label htmlFor="contact-name">Name *</label><input id="contact-name" name="name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
            <div className="lamora-form-field"><label htmlFor="contact-email">Email *</label><input id="contact-email" name="email" type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></div>
            <div className="lamora-form-field"><label htmlFor="contact-phone">Phone *</label><input id="contact-phone" name="phone" type="tel" required /></div>
            <div className="lamora-form-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={5} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></div>
            <button type="submit" className="btn-lamora-dark">Send message</button>
          </form>
        </section>
        <aside className="contact-reference-details">
          <h2>Need more information?</h2>
          <div className="contact-address-card"><img src="/media/Rectangle_755.jpg" alt="Lamora store" width={360} height={460} loading="lazy" /><div><strong>49 Boughtman Street</strong><span>Huntidale, Victoria (VIC), 3166</span><a href="tel:+61392388831">(03) 9238 8831</a></div></div>
          <p>For all customer enquiries please contact us at: <a href="mailto:hello@lamorademo.com">hello@lamorademo.com</a>. Please allow 24 to 48 hours for our team to respond to you.</p>
          <h3>Open hours</h3><p>Monday to Friday 8am to 5pm,<br />Australian Eastern Standard Time.</p>
        </aside>
      </div>
    </>
  );
}
