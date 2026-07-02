const socials = [
  { label: "GitHub", href: "https://github.com/endegenafanaye1-web", icon: "fa-brands fa-github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/endegena-adinew-tesfaye/", icon: "fa-brands fa-linkedin-in" },
  { label: "Instagram", href: "https://www.instagram.com/endegena_crafts/", icon: "fa-brands fa-instagram" },
  { label: "Email", href: "mailto:endegena@gmail.com", icon: "fa-solid fa-envelope" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(700px 400px at 80% 100%, rgba(245, 183, 76, 0.08), transparent 70%)",
        }}
      />
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-14 items-start relative">
        <div className="max-w-[600px]">
          <span className="inline-block text-[0.78rem] font-semibold tracking-[0.18em] uppercase text-[var(--color-accent)] mb-4 px-4 py-1.5 bg-[var(--color-accent-soft)] border border-[rgba(245,183,76,0.3)] rounded-full">
            Get in touch
          </span>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight tracking-tight mt-3 mb-6 text-[var(--color-text)]">
            <span className="text-[var(--color-accent)]"> Let's talk.</span>
          </h2>
          <p className="text-[var(--color-text-soft)] text-[1.05rem] leading-relaxed mb-10">
            I'm currently open to freelance collaborations, full-time roles,
            and the occasional design critique. Tell me what you're working on
            — even a single sentence is enough to start the conversation.
          </p>

          <a
            href="mailto:endegena@gmail.com"
            className="inline-flex items-center gap-3.5 px-6 py-4 bg-[var(--color-bg-card)] border border-[var(--color-border-strong)] rounded-[14px] transition-all duration-300 hover:border-[var(--color-accent)] hover:bg-[var(--color-bg-card-soft)] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] w-fit"
            style={{ boxShadow: "var(--shadow-md)" }}
          >
            <div className="flex flex-col">
              <span className="text-[0.72rem] uppercase tracking-[0.18em] text-[var(--color-text-mute)] block mb-0.5">
                Drop a line
              </span>
              <span className="block font-semibold text-[var(--color-text)] text-[1.05rem]">
                endegena@gmail.com
              </span>
            </div>
            <i
              className="fa-solid fa-arrow-up-right-from-square text-[var(--color-accent)] text-[1.1rem]"
              aria-hidden="true"
            ></i>
          </a>
        </div>

        <aside className="flex flex-col gap-5">
          <div className="bg-[var(--color-bg-card)] border border-[var(--color-border-soft)] rounded-[14px] p-6">
            <h3 className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[var(--color-accent)] mb-4">
              Open to
            </h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Frontend / full-stack roles",
                "Database & backend consulting",
                "Freelance product builds",
                "Mentorship & code reviews",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[var(--color-text-soft)] text-[0.95rem]"
                >
                  <i
                    className="fa-solid fa-check text-[var(--color-accent)] text-[0.85rem]"
                    aria-hidden="true"
                  ></i>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[var(--color-bg-card)] border border-[var(--color-border-soft)] rounded-[14px] p-6">
            <span className="block text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[var(--color-text-mute)] mb-4">
              Find me online
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-3 bg-[var(--color-bg-base)] border border-[var(--color-border-soft)] rounded-[8px] text-[0.9rem] font-medium text-[var(--color-text-soft)] transition-all duration-300 hover:text-[var(--color-text)] hover:bg-[var(--color-bg-card-soft)] hover:border-[var(--color-accent)] hover:-translate-y-0.5"
                >
                  <i
                    className={`${s.icon} text-[var(--color-text-mute)] text-base transition-colors duration-300 group-hover:text-[var(--color-accent)]`}
                    aria-hidden="true"
                  ></i>
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}