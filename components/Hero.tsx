export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-20 pt-16 md:pt-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-brass">
          For L&amp;D leaders &amp; CHROs
        </p>
        <h1 className="reveal font-display text-4xl italic leading-tight text-ink md:text-6xl">
          Upskill your workforce
          <span className="not-italic font-medium"> at scale.</span>
        </h1>
        <p
          className="reveal mx-auto mt-6 max-w-2xl font-body text-lg text-slate md:text-xl"
          style={{ animationDelay: '0.15s' }}
        >
          Partner with IITs, IIMs, and global universities to upskill your teams with
          curated programs, live mentorship, and real-time analytics — the operating
          system for ambitious learning organizations.
        </p>

        <div
          className="reveal mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="#lead-form"
            className="w-full rounded-full bg-ink px-7 py-3.5 text-center font-body font-medium text-parchment transition-colors hover:bg-brass sm:w-auto"
          >
            Talk to our team
          </a>
          <a
            href="#programs"
            className="w-full rounded-full border border-ink/25 px-7 py-3.5 text-center font-body font-medium text-ink transition-colors hover:border-brass hover:text-brass sm:w-auto"
          >
            Explore programs
          </a>
        </div>
      </div>

      {/* signature element: a torn transcript strip, evoking a certificate stub */}
      <div className="reveal mx-auto mt-16 max-w-3xl" style={{ animationDelay: '0.45s' }}>
        <div className="h-px bg-perforation" />
        <div className="mt-6 grid grid-cols-3 gap-4 text-center font-mono text-ink md:gap-8">
          <div>
            <div className="text-2xl font-medium md:text-3xl">500+</div>
            <div className="mt-1 text-[11px] uppercase tracking-wider text-slate">
              Industry mentors
            </div>
          </div>
          <div>
            <div className="text-2xl font-medium md:text-3xl">94%</div>
            <div className="mt-1 text-[11px] uppercase tracking-wider text-slate">
              Completion rate
            </div>
          </div>
          <div>
            <div className="text-2xl font-medium md:text-3xl">40%</div>
            <div className="mt-1 text-[11px] uppercase tracking-wider text-slate">
              Avg. velocity gain
            </div>
          </div>
        </div>
        <div className="mt-6 h-px bg-perforation" />
      </div>
    </section>
  );
}
