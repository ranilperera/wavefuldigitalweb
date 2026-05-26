'use client';

import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError(null);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('cf-name') as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem('cf-email') as HTMLInputElement).value.trim(),
      message: (form.elements.namedItem('cf-msg') as HTMLTextAreaElement).value.trim(),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Request failed (${res.status})`);
      }
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h3>Send a message</h3>
      <label>
        <span>Your name</span>
        <input id="cf-name" name="cf-name" type="text" required placeholder="Jane Doe" />
      </label>
      <label>
        <span>Email</span>
        <input id="cf-email" name="cf-email" type="email" required placeholder="jane@company.com" />
      </label>
      <label>
        <span>Tell us about your project</span>
        <textarea
          id="cf-msg"
          name="cf-msg"
          rows={4}
          required
          placeholder="A few sentences is fine — we'll take it from there."
        />
      </label>
      <button type="submit" className="btn btn-primary btn-full" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
      {status === 'sent' && (
        <p style={{ color: '#3ddad7', fontSize: '.9rem' }}>
          Thanks — we&apos;ll be in touch within one business day.
        </p>
      )}
      {status === 'error' && (
        <p style={{ color: '#ffb4b4', fontSize: '.9rem' }}>
          {error || 'Send failed. Please try again or email admin@wavefuldigital.com.au.'}
        </p>
      )}
    </form>
  );
}
