type Prop = {
  title: string;
  description: string;
};

const props: Prop[] = [
  {
    title: 'Curriculum, co-designed',
    description:
      'Programs built with IITs, IIMs, and global universities — structured for real-world applicability, not just theory.',
  },
  {
    title: 'Live mentorship',
    description:
      'Over 500 mentors across AI/ML, Data Science, Product, and Leadership run 1:1 sessions with your teams.',
  },
  {
    title: 'Real-time analytics',
    description:
      'Track completion, engagement, and ROI in one command center — no waiting on a quarterly report.',
  },
  {
    title: 'Verifiable credentials',
    description:
      'Globally recognized certifications from partner institutions. Shareable, and career-defining for your people.',
  },
  {
    title: 'Cohort-based learning',
    description:
      'Structured cohorts foster accountability and peer learning, driving completion rates above 94%.',
  },
  {
    title: 'Built for your org',
    description:
      "Tailored to your organization's skill gaps, industry context, and strategic goals. No one-size-fits-all.",
  },
];

function Card({ title, description }: Prop) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white/40 p-7 transition-colors hover:border-brass/60">
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <p className="mt-3 font-body text-sm leading-relaxed text-slate">{description}</p>
    </div>
  );
}

export default function ValueProps() {
  return (
    <section id="programs" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
            The platform
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
            An operating system for enterprise learning
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {props.map((p) => (
            <Card key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
