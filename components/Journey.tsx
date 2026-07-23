const steps = [
  {
    n: '01',
    title: 'Map the gap',
    description:
      'Our consultants map skill gaps, business goals, and requirements against your current bench strength.',
  },
  {
    n: '02',
    title: 'Co-create the curriculum',
    description:
      'Build a custom learning journey with our academic partners, tailored to your tech stack and context.',
  },
  {
    n: '03',
    title: 'Onboard your teams',
    description:
      'Platform access, orientation, and mentor assignment — teams are learning within days, not months.',
  },
  {
    n: '04',
    title: 'Track and adapt',
    description:
      'Real-time analytics and monthly business reviews keep ROI measurable and engagement high.',
  },
];

export default function Journey() {
  return (
    <section id="journey" className="bg-ink px-6 py-20 text-parchment">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
            The rollout
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">
            From skill gap to certified team, in four steps
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.n} className="relative">
              <span className="font-mono text-sm text-brass">{step.n}</span>
              <h3 className="mt-3 font-display text-xl">{step.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-parchment/70">
                {step.description}
              </p>
              {i < steps.length - 1 && (
                <div className="mt-6 hidden h-px bg-parchment/15 md:block" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
