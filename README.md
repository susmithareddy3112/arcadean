# Accredian Enterprise — Partial Clone

A partial clone of [enterprise.accredian.com](https://enterprise.accredian.com/), built for the
Full Stack Developer Intern assignment.
**Live Demo:** https://accredian-rho-nine.vercel.app/

## Setup instructions

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm start
```

Deploy on Vercel: push this repo to GitHub, import it at vercel.com, and deploy — no
extra config needed.

## Approach

- **Framework**: Next.js 14 with the App Router, TypeScript, functional components + hooks.
- **Styling**: Tailwind CSS with a custom design token set (see `tailwind.config.js`) —
  a navy/parchment/brass palette and Fraunces/Inter/IBM Plex Mono type pairing, chosen to
  echo the "credential and academic partnership" identity of the brand rather than a
  generic SaaS look.
- **Structure**: each landing page section (`Navbar`, `Hero`, `TrustBar`, `ValueProps`,
  `Journey`, `Analytics`, `Testimonials`, `LeadForm`, `Footer`) is its own component under
  `components/`, composed in `app/page.tsx`. Data (testimonials, value props, steps) is
  kept as small local arrays at the top of each file so content is easy to edit without
  touching markup.
- **API integration**: the lead capture form (bonus) posts JSON to `app/api/lead/route.ts`,
  a Next.js API route that validates the payload and stores it in memory (swap for a real
  database in production).
- **Responsiveness**: mobile-first Tailwind breakpoints throughout; nav collapses to a
  toggled menu below `md`.

## AI usage

Claude (Anthropic) was used to:
- Scaffold the Next.js project structure and all component files.
- Draft section copy adapted from the live reference site's content.
- Propose the design token system (palette, type pairing, and the perforated-transcript /
  wax-seal motifs used as the page's signature visual elements).

What was modified/should be reviewed manually before submission:
- Copy should be checked against the live reference site for accuracy, since some content
  was reconstructed from search results rather than a direct page render.
- Partner/university logos are currently text wordmarks — swap in real SVG logos if available.
- The in-memory lead store in `app/api/lead/route.ts` is a placeholder; connect it to a
  real database or CRM webhook for production use.

## Improvements with more time

- Add real logo assets and optimize images with `next/image`.
- Add form validation feedback (inline field errors, not just a top-level error state).
- Add scroll-triggered reveal animations using `IntersectionObserver` instead of the
  current load-time animation.
- Write component-level tests (React Testing Library) for the lead form and API route.
- Add an accessible mobile nav focus trap.
