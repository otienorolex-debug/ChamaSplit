function formatKES(amount) {
  return "KES " + amount.toLocaleString();
}

export default function ActivityFeed({ items }) {
  return (
    <section
      aria-label="Recent activity"
      className="rounded-2xl border border-slate-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
    >
      <h2 className="mb-4 text-lg font-semibold tracking-tight">Recent activity</h2>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No expenses yet. Add your first one!
        </p>
      ) : (
        <ul className="divide-y divide-slate-900/5 dark:divide-white/5">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{item.description}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {item.paidBy} paid · {item.group} · {item.date}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm font-semibold">{formatKES(item.amount)}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  your share {formatKES(item.yourShare)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}