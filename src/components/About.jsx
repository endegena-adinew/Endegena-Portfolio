import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siNodedotjs,
  siPostgresql,
  siRedis,
  siTailwindcss,
  siFigma,
  siJest,
  siHtmlacademy,
  siOpenaccess,
} from "simple-icons/icons";

const skills = [
  { name: "React", icon: siReact, color: "#61DAFB" },
  { name: "Next.js", icon: siNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", icon: siTypescript, color: "#3178C6" },
  { name: "JavaScript (ES2022)", icon: siJavascript, color: "#F7DF1E" },
  { name: "Node.js", icon: siNodedotjs, color: "#5FA04E" },
  { name: "PostgreSQL", icon: siPostgresql, color: "#4169E1" },
  { name: "Tailwind CSS", icon: siTailwindcss, color: "#06B6D4" },
  { name: "Figma", icon: siFigma, color: "#F24E1E" },
  { name: "Responsive Design", icon: siHtmlacademy, color: "#E34F26" },
  { name: "Accessibility", icon: siOpenaccess, color: "#F68D2E" },
];

const highlights = [
  {
    title: "Clean, Modern Frontend",
    body: "Component-driven interfaces built with React, Next.js, and TypeScript — accessible, responsive, and a pleasure to use.",
  },
  {
    title: "Reliable Data Layer",
    body: "Schema design, query optimization, and high-availability setups across PostgreSQL, Redis, and Firebase.",
  },
  {
    title: "Performance First",
    body: "Profiling, code-splitting, Web Workers, and virtualization — measured results, not guesswork.",
  },
  {
    title: "Team & Mentorship",
    body: "Comfortable in agile squads: code reviews, pair programming, and helping junior devs level up.",
  },
];

function SvgIcon({ icon, color }) {
  const path = icon.path;
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6"
      fill={color}
      aria-hidden="true"
    >
      <title>{icon.title}</title>
      <path d={path} />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <header className="max-w-[760px] mx-auto mb-14 text-center">
          <span className="inline-block text-[0.78rem] font-semibold tracking-[0.18em] uppercase text-[var(--color-accent)] mb-4 px-4 py-1.5 bg-[var(--color-accent-soft)] border border-[rgba(245,183,76,0.3)] rounded-full">
            About
          </span>
          <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold tracking-tight leading-tight mb-4 text-[var(--color-text)]">
            Developer and Designer.
          </h2>
          <p className="text-[var(--color-text-soft)] text-[1.05rem] max-w-[640px] mx-auto">
            A self-driven web developer with one-plus years of experience turning ideas into
            shipped products. I split my time between polished front-end interfaces and the
            data systems that quietly keep them running.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-14 mb-16 items-start">
          <div className="text-[1.05rem] text-[var(--color-text-soft)] leading-relaxed space-y-5">
            <p className="mt-20">
              I've worked with early-stage startups and established agencies to deliver design
              systems, interactive dashboards, and e-commerce platforms that scale beyond their
              first thousand users. My approach is practical: ship the smallest useful thing,
              measure it, and iterate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h) => (
              <article
                key={h.title}
                className="bg-[var(--color-bg-card)] border border-[var(--color-border-soft)] rounded-[14px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-card-soft)]"
                style={{ boxShadow: "var(--shadow-md)" }}
              >
                <h3 className="text-[1.05rem] font-semibold text-[var(--color-text)] mb-2">
                  {h.title}
                </h3>
                <p className="text-[0.9rem] text-[var(--color-text-mute)] leading-relaxed">
                  {h.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="bg-[var(--color-bg-card)] border border-[var(--color-border-soft)] rounded-[22px] p-8 md:p-10">
          <h3 className="text-[0.78rem] font-bold tracking-[0.2em] uppercase text-[var(--color-accent)] mb-6">
            Toolkit
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-5">
            {skills.map((s) => (
              <div
                key={s.name}
                className="group flex flex-col items-center justify-center gap-2 p-4 rounded-[14px] bg-[var(--color-bg-base)] border border-[var(--color-border-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]"
                title={s.name}
              >
                <SvgIcon icon={s.icon} color={s.color} />
                <span className="text-[0.78rem] font-medium text-[var(--color-text-soft)] text-center leading-tight group-hover:text-[var(--color-text)] transition-colors">
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}