"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-0 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? "bg-[#0b0d12]/90 border-[var(--color-border-soft)] py-3"
          : "bg-[#0b0d12]/60 border-transparent"
      }`}
    >
      <a
        href="#home"
        onClick={(e) => handleLink(e, "#home")}
        aria-label="Endegena — home"
        className="flex items-center gap-2.5 font-bold text-lg py-0"
      >
        <img
          src="/logo-white.png"
          alt="Endegena logo"
          className="w-20 h-20 object-contain py-0"
          style={{ filter: "drop-shadow(0 0 12px rgba(245, 183, 76, 0.15))" }}
        />
      </a>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle navigation"
        aria-expanded={open}
        className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-[5px] rounded-full border border-[var(--color-border-soft)] bg-[var(--color-bg-card)]"
      >
        <span className="block w-[18px] h-0.5 bg-[var(--color-text)] rounded-sm transition-transform duration-300"></span>
        <span className="block w-[18px] h-0.5 bg-[var(--color-text)] rounded-sm transition-opacity duration-300"></span>
        <span className="block w-[18px] h-0.5 bg-[var(--color-text)] rounded-sm transition-transform duration-300"></span>
      </button>

      <nav
        aria-label="Main navigation"
        className={`hidden md:flex items-center gap-1 ${
          open
            ? "max-md:!flex max-md:fixed max-md:top-[70px] max-md:left-4 max-md:right-4 max-md:flex-col max-md:items-stretch max-md:bg-[var(--color-bg-elev)] max-md:border max-md:border-[var(--color-border-soft)] max-md:rounded-[14px] max-md:p-4 max-md:opacity-100 max-md:translate-y-0 max-md:pointer-events-auto"
            : "max-md:!hidden max-md:fixed max-md:top-[70px] max-md:left-4 max-md:right-4 max-md:flex-col max-md:items-stretch max-md:bg-[var(--color-bg-elev)] max-md:border max-md:border-[var(--color-border-soft)] max-md:rounded-[14px] max-md:p-4 max-md:opacity-0 max-md:-translate-y-3 max-md:pointer-events-none"
        }`}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => handleLink(e, l.href)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.92rem] font-medium text-[var(--color-text-soft)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-card)] transition-all duration-300 max-md:w-full max-md:justify-start"
          >
            {l.label}
          </a>
        ))}
        <a
          href="mailto:endegena@gmail.com"
          className="ml-2 bg-[var(--color-accent)] text-[#0b0d12] font-semibold px-5 py-2 rounded-full hover:bg-[#ffc869] hover:-translate-y-px transition-all duration-300 max-md:ml-0 max-md:mt-1.5 max-md:text-center max-md:justify-center"
        >
          Hire Me
        </a>
      </nav>
    </header>
  );
}