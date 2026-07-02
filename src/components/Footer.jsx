export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[var(--color-bg-elev)] border-t border-[var(--color-border-soft)] py-4 mt-auto">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <div>
            <p className="font-serif text-[1.1rem] font-bold text-[var(--color-text)] leading-tight">Endegena Adinew</p>
            <p className="text-[0.8rem] text-[var(--color-text-mute)] mt-0.5">Web Developer · Database Administrator</p>
          </div>
        </div>
        <p className="text-[var(--color-text-mute)] text-[0.85rem] sm:text-right">
          &copy; {year} — All rights reserved.
        </p>
      </div>
    </footer>
  );
}