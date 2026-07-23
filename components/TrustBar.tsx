const partners = ['IIT', 'IIM', 'XLRI', 'SP Jain', 'Global Universities'];

export default function TrustBar() {
  return (
    <section className="border-y border-ink/10 bg-ink py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6">
        {partners.map((p) => (
          <span
            key={p}
            className="font-display text-sm italic tracking-wide text-parchment/70 md:text-base"
          >
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}
