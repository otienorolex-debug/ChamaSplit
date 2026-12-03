const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10" },
  { id: "groups", label: "Groups", icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
  { id: "expenses", label: "Expenses", icon: "M6 2h12v20l-3-2-3 2-3-2-3 2V2zM9 8h6M9 12h6" },
  { id: "settle", label: "Settle up", icon: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" },
  { id: "settings", label: "Settings", icon: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" },
];

function NavIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export default function Sidebar({ active = "dashboard", onNavigate }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-900/10 bg-white/70 px-4 py-6 backdrop-blur lg:flex dark:border-white/10 dark:bg-[#07130f]/80">
        {/* Brand */}
        <a
          href="/"
          className="mb-8 flex items-center gap-3 px-2"
          aria-label="ChamaSplit home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-300 text-emerald-950 shadow-lg shadow-emerald-950/30">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M7 7h10M7 12h10M7 17h6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M5 3.75h14A1.25 1.25 0 0 1 20.25 5v14A1.25 1.25 0 0 1 19 20.25H5A1.25 1.25 0 0 1 3.75 19V5A1.25 1.25 0 0 1 5 3.75Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            ChamaSplit
          </span>
        </a>

        {/* Links */}
        <nav className="flex flex-1 flex-col gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate && onNavigate(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors " +
                  (isActive
                    ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-300/10 dark:text-emerald-300"
                    : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white")
                }
              >
                <NavIcon path={item.icon} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Bottom tagline */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-900/10 bg-slate-900/[0.04] px-3 py-2 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-300" />
          Shared money, made simpler!
        </div>
      </aside>

      {/* Mobile bottom tab bar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-around border-t border-slate-900/10 bg-white/90 px-2 py-2 backdrop-blur lg:hidden dark:border-white/10 dark:bg-[#07130f]/90"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate && onNavigate(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={
                "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[11px] font-medium transition-colors " +
                (isActive
                  ? "text-emerald-600 dark:text-emerald-300"
                  : "text-slate-500 dark:text-slate-400")
              }
            >
              <NavIcon path={item.icon} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </>
  );
}