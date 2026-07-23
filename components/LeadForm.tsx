'use client';

import { useState, FormEvent } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function LeadForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      company: (form.elements.namedItem('company') as HTMLInputElement).value,
      teamSize: (form.elements.namedItem('teamSize') as HTMLInputElement).value,
    };

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="lead-form" className="bg-ink px-6 py-20 text-parchment">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
          Get started
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl">
          Talk to our enterprise team
        </h2>
        <p className="mt-3 font-body text-parchment/70">
          Tell us about your team and we&apos;ll get back within one business day.
        </p>

        {status === 'success' ? (
          <p className="mt-10 rounded-xl border border-brass/40 bg-parchment/5 p-6 font-body text-brass">
            Thanks — your request has been sent. We&apos;ll be in touch shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
            <div className="sm:col-span-1">
              <label htmlFor="name" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-parchment/60">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-lg border border-parchment/20 bg-transparent px-4 py-2.5 text-parchment placeholder:text-parchment/40"
                placeholder="Jane Doe"
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="email" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-parchment/60">
                Work email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-parchment/20 bg-transparent px-4 py-2.5 text-parchment placeholder:text-parchment/40"
                placeholder="jane@company.com"
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="company" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-parchment/60">
                Company
              </label>
              <input
                id="company"
                name="company"
                required
                className="w-full rounded-lg border border-parchment/20 bg-transparent px-4 py-2.5 text-parchment placeholder:text-parchment/40"
                placeholder="Acme Corp"
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="teamSize" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-parchment/60">
                Team size
              </label>
              <input
                id="teamSize"
                name="teamSize"
                className="w-full rounded-lg border border-parchment/20 bg-transparent px-4 py-2.5 text-parchment placeholder:text-parchment/40"
                placeholder="e.g. 50-100"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="mt-2 rounded-full bg-brass px-7 py-3 font-body font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-60 sm:col-span-2"
            >
              {status === 'loading' ? 'Sending…' : 'Send request'}
            </button>

            {status === 'error' && (
              <p className="font-body text-sm text-red-300 sm:col-span-2">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
