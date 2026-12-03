import ToggleButton from "./ToggleButton";

export default function BrandHeader({ isDark, onToggle }) {
  return (
    <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
      <a href="/" className="flex items-center gap-3" aria-label="ChamaSplit home">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-300 text-emerald-950 shadow-lg shadow-emerald-950/30">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
            <path d="M7 7h10M7 12h10M7 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M5 3.75h14A1.25 1.25 0 0 1 20.25 5v14A1.25 1.25 0 0 1 19 20.25H5A1.25 1.25 0 0 1 3.75 19V5A1.25 1.25 0 0 1 5 3.75Z" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
        <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          ChamaSplit
        </span>
      </a>

      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-2 rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-4 py-2 text-sm text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-300" />
          Shared money, made simpler!
        </span>
        <ToggleButton isDark={isDark} onToggle={onToggle} />
      </div>
    </header>
  );
}