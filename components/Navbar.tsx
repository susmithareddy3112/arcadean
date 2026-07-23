'use client';

import { useState } from 'react';

const links = [
  { href: '#programs', label: 'Programs' },
  { href: '#journey', label: 'How it works' },
  { href: '#analytics', label: 'Analytics' },
  { href: '#stories', label: 'Client stories' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-parchment/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-xl font-semibold tracking-tight text-ink">
          Accredian <span className="text-brass">Enterprise</span>
        </a>

        <ul className="hidden gap-8 font-body text-sm text-ink/80 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-brass">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#lead-form"
            className="rounded-full bg-ink px-5 py-2.5 font-body text-sm font-medium text-parchment transition-colors hover:bg-brass"
          >
            Request a demo
          </a>
        </div>

        <button
          className="text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-parchment px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4 font-body text-sm text-ink/80">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#lead-form"
                onClick={() => setOpen(false)}
                className="inline-block rounded-full bg-ink px-5 py-2.5 text-parchment"
              >
                Request a demo
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
