function formatKES(amount) {
  return "KES " + Math.abs(amount).toLocaleString();
}

function StatCard({ label, amount, hint, tone }) {
  const tones = {
    owe: "text-rose-600 dark:text-rose-400",
    owed: "text-emerald-600 dark:text-emerald-300",
    net: "text-slate-900 dark:text-white",
  };

  return (
    <div className="rounded-2xl border border-slate-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p
        className={
          "mt-2 text-2xl font-semibold tracking-tight sm:text-3xl " + tones[tone]
        }
      >
        {formatKES(amount)}
      </p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
    </div>
  );
}

export default function SummaryCards({ youOwe, youAreOwed }) {
  const net = youAreOwed - youOwe;

  return (
    <section className="grid gap-4 sm:grid-cols-3" aria-label="Balance summary">
      <StatCard
        label="You owe"
        amount={youOwe}
        hint="Across all your groups"
        tone="owe"
      />
      <StatCard
        label="You're owed"
        amount={youAreOwed}
        hint="Waiting to be paid back"
        tone="owed"
      />
      <StatCard
        label="Net balance"
        amount={net}
        hint={net >= 0 ? "You're in the green 🎉" : "You owe more than you're owed"}
        tone="net"
      />
    </section>
  );
}