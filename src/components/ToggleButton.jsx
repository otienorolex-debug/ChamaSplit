export default function ToggleButton({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className="rounded-full border border-emerald-500/30 px-4 py-2 text-sm transition-colors hover:bg-emerald-500/10"
    >
      {isDark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}