const testimonials = [
  {
    quote:
      "Within 6 months, our data engineering team's velocity improved by 40%. The ROI is undeniable.",
    name: 'VP of Engineering',
    org: 'Enterprise client',
  },
  {
    quote:
      'The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market.',
    name: 'Head of L&D',
    org: 'Enterprise client',
  },
  {
    quote:
      'We onboarded 300 managers across three geographies simultaneously. Completion rates hit 96%.',
    name: 'CHRO',
    org: 'Enterprise client',
  },
];

export default function Testimonials() {
  return (
    <section id="stories" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
            Client stories
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
            Trusted by L&amp;D leaders and CHROs
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative rounded-2xl border border-ink/10 bg-white/50 p-7"
            >
              {/* wax-seal badge, nods to a verified credential */}
              <div className="absolute -top-4 left-7 flex h-8 w-8 items-center justify-center rounded-full bg-seal text-parchment shadow-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.5 7.2 16.9l.9-5.4-3.9-3.8 5.4-.8L12 2z" />
                </svg>
              </div>
              <blockquote className="mt-3 font-display italic text-ink">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 font-mono text-xs uppercase tracking-wider text-slate">
                {t.name} · {t.org}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
