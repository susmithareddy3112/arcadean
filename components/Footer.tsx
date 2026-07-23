const columns = [
  {
    title: 'Programs',
    links: ['Data Science', 'AI/ML', 'Product Management', 'Leadership'],
  },
  {
    title: 'Company',
    links: ['About', 'Partner universities', 'Careers'],
  },
  {
    title: 'Resources',
    links: ['Case studies', 'ROI calculator', 'Blog'],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-lg font-semibold text-ink">
              Accredian <span className="text-brass">Enterprise</span>
            </span>
            <p className="mt-3 max-w-xs font-body text-sm text-slate">
              India&apos;s most trusted enterprise learning platform.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs uppercase tracking-wider text-brass">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="font-body text-sm text-slate hover:text-ink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 h-px bg-perforation" />
        <p className="mt-6 font-body text-xs text-slate">
          © {new Date().getFullYear()} Accredian Enterprise. Built as a partial clone for
          assignment purposes — not affiliated with Accredian.
        </p>
      </div>
    </footer>
  );
}
