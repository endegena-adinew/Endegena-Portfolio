const projects = [
  {
    title: "Deep JavaScript Mastery",
    summary:
      "A multi-month deep dive into modern JavaScript: closures, prototypes, the event loop, async patterns, and ES2022 internals — distilled into a custom mini-library.",
    tags: ["JavaScript", "ES2022", "Jest"],
    cta: "Read the case study",
  },
  {
    title: "EduPlatform Learning Dashboard",
    summary:
      "Cross-functional team of five engineers building an interactive learning dashboard — agile sprints, paired reviews, and a shared component library.",
    tags: ["React", "Firebase", "Git"],
    cta: "Open live demo",
  },
  {
    title: "Warehouse Inventory System",
    summary:
      "Role-based warehouse management platform handling 10k+ daily transactions. Built for performance, real-time sync, and bullet-proof access control.",
    tags: ["Next.js", "PostgreSQL", "Redis"],
    cta: "See the architecture",
  },
  {
    title: "Logistics Analytics Suite",
    summary:
      "Data-heavy dashboard for a logistics client — millions of records surfaced fast using Web Workers and virtualized tables, with a custom D3 layer for charts.",
    tags: ["TypeScript", "D3", "Node.js"],
    cta: "Explore the build",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-[var(--color-bg-elev)] relative"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 relative">
        <header className="max-w-[760px] mx-auto mb-14 text-center">
          <span className="inline-block text-[0.78rem] font-semibold tracking-[0.18em] uppercase text-[var(--color-accent)] mb-4 px-4 py-1.5 bg-[var(--color-accent-soft)] border border-[rgba(245,183,76,0.3)] rounded-full">
            Selected work
          </span>
          <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold tracking-tight leading-tight mb-4 text-[var(--color-text)]">
            Projects that earned their place on the shelf.
          </h2>
          <p className="text-[var(--color-text-soft)] text-[1.05rem] max-w-[640px] mx-auto">
            A small, honest selection of recent work — each one pushed me to
            learn something new and ship something I'd be proud to maintain.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="relative bg-[var(--color-bg-card)] border border-[var(--color-border-strong)] rounded-[22px] p-9 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:bg-[var(--color-bg-card-soft)]"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <h3 className="font-serif text-[1.55rem] font-bold text-[var(--color-text)] mb-3 leading-tight tracking-tight">
                {p.title}
              </h3>
              <p className="text-[var(--color-text-soft)] text-[0.95rem] leading-relaxed mb-6 flex-1">
                {p.summary}
              </p>
              <ul className="flex flex-wrap gap-2 mb-6">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="text-[0.78rem] font-medium text-[var(--color-text-mute)] px-3 py-1.5 bg-[var(--color-bg-base)] border border-[var(--color-border-soft)] rounded-full tracking-wide"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-semibold text-[0.92rem] text-[var(--color-accent)] w-fit transition-all duration-300 hover:gap-3 hover:text-[#ffc869]"
              >
                <span>{p.cta}</span>
                <i
                  className="fa-solid fa-arrow-right transition-transform duration-300"
                  aria-hidden="true"
                ></i>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}