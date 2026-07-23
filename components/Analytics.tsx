const metrics = [
  { label: 'Completion rate', value: '96%' },
  { label: 'Active learners', value: '1,240' },
  { label: 'Avg. engagement', value: '87%' },
];

export default function Analytics() {
  return (
    <section id="analytics" className="px-6 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
            Command center
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
            See ROI, not just activity
          </h2>
          <p className="mt-4 max-w-md font-body text-slate">
            An adaptive learning engine surfaces the right content at the right time.
            Monthly business reviews, completion nudges, and adaptive recommendations
            keep learning sticky long after a program ends.
          </p>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white/60 p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-ink/10 pb-4">
            <span className="font-display italic text-ink">Cohort dashboard</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-brass">
              Live
            </span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-4">
            {metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-xl text-ink">{m.value}</div>
                <div className="mt-1 text-[11px] text-slate">{m.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 h-24 w-full rounded-lg bg-gradient-to-r from-brass/20 via-brass/40 to-brass/20" />
        </div>
      </div>
    </section>
  );
}
