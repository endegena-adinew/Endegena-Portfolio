export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-40 pb-20 px-6 md:px-10 max-w-[1200px] mx-auto overflow-hidden"
    >
      {/* Static glow — no animation */}
      <div
        className="absolute top-[10%] -right-[10%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 183, 76, 0.10), transparent 60%)",
          filter: "blur(40px)",
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-[1.05fr_1.3fr] gap-10 md:gap-16 items-center relative max-md:text-center">
        {/* Photo */}
        <div className="flex flex-col items-center gap-5">
          <div
            className="relative w-[200px] h-[200px] md:w-[320px] md:h-[320px] rounded-full p-[6px]"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent), var(--color-accent-2))",
              boxShadow: "0 20px 60px rgba(245, 183, 76, 0.15)",
            }}
          >
            <img
              src="/profile.png"
              alt="Endegena — portrait"
              className="w-full h-full object-cover rounded-full border-4 border-[var(--color-bg-base)]"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col max-md:items-center">
          <p className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--color-text-soft)] uppercase tracking-[0.18em] mb-5">
            <span className="inline-block w-9 h-px bg-[var(--color-accent)]"></span>
            Hello, I'm
          </p>
          <h1 className="font-serif text-[clamp(3rem,6.5vw,5.2rem)] font-bold leading-none tracking-tight mb-3 text-[var(--color-text)]">
            Endegena<span className="text-[var(--color-accent)]">.</span>
          </h1>
          <h2 className="text-[clamp(1.1rem,2vw,1.4rem)] font-medium text-[var(--color-accent)] mb-5 tracking-tight">
            Web Developer{" "}
            <span className="text-[var(--color-text-mute)] mx-1.5">/</span>{" "}
            Database Administrator
          </h2>
          <p className="text-[1.05rem] text-[var(--color-text-soft)] max-w-[560px] mb-8 leading-relaxed">
            I architect efficient, scalable web applications and engineer
            robust data systems that help products perform at their best — from
            first prototype to enterprise scale.
          </p>

          <div className="flex flex-wrap gap-3.5 mb-12 max-md:justify-center">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[var(--color-accent)] text-[#0b0d12] font-semibold text-[0.95rem] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(245,183,76,0.35)] transition-all duration-300 shadow-[0_6px_20px_rgba(245,183,76,0.25)]"
            >
              <span>View My Work</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-transparent text-[var(--color-text)] border border-[var(--color-border-strong)] font-semibold text-[0.95rem] hover:bg-[var(--color-bg-card)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[var(--color-border-soft)] max-w-[540px] max-md:mx-auto">
            <div className="flex flex-col gap-1">
              <span className="font-serif text-2xl font-bold text-[var(--color-text)] leading-none">
                1+
              </span>
              <span className="text-[0.82rem] text-[var(--color-text-mute)] uppercase tracking-[0.08em]">
                Years building
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-serif text-2xl font-bold text-[var(--color-text)] leading-none">
                5+
              </span>
              <span className="text-[0.82rem] text-[var(--color-text-mute)] uppercase tracking-[0.08em]">
                Projects shipped
              </span>
            </div>
            <div className="flex flex-col gap-1">
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}