import ToggleButton from "../components/ToggleButton";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardHeader({ user, isDark, onToggle, onLogout }) {
  const firstName = user.name.split(" ")[0];
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="mb-8 flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{getGreeting()},</p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{firstName} 👋</h1>
      </div>

      <div className="flex items-center gap-3">
        <ToggleButton isDark={isDark} onToggle={onToggle} />

        {user.avatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <span
            className="grid h-10 w-10 place-items-center rounded-full bg-emerald-300 text-sm font-semibold text-emerald-950"
            aria-label={user.name}
          >
            {initials}
          </span>
        )}

        <button
          onClick={onLogout}
          className="hidden rounded-full border border-slate-900/10 px-4 py-2 text-sm transition-colors hover:bg-slate-900/5 sm:block dark:border-white/10 dark:hover:bg-white/5"
        >
          Log out
        </button>
      </div>
    </header>
  );
}