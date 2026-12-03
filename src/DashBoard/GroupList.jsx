function formatKES(amount) {
  return "KES " + Math.abs(amount).toLocaleString();
}

function MemberStack({ members }) {
  const shown = members.slice(0, 4);
  const extra = members.length - shown.length;

  return (
    <div className="flex -space-x-2">
      {shown.map((name, index) => (
        <span
          key={name + index}
          title={name}
          className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-emerald-200 text-[11px] font-semibold uppercase text-emerald-950 dark:border-[#0c1f18]"
        >
          {name[0]}
        </span>
      ))}
      {extra > 0 && (
        <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-slate-200 text-[11px] font-semibold text-slate-700 dark:border-[#0c1f18] dark:bg-slate-700 dark:text-slate-200">
          +{extra}
        </span>
      )}
    </div>
  );
}

function GroupCard({ group, onSettle, onAddMember }) {
  const name = group.name;
  const members = group.members;
  const balance = group.balance;

  let balanceText = "All settled up";
  let balanceClass = "text-slate-500 dark:text-slate-400";

  if (balance > 0) {
    balanceText = "You're owed " + formatKES(balance);
    balanceClass = "text-emerald-600 dark:text-emerald-300";
  } else if (balance < 0) {
    balanceText = "You owe " + formatKES(balance);
    balanceClass = "text-rose-600 dark:text-rose-400";
  }

  return (
    <article className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold tracking-tight">{name}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {members.length} {members.length === 1 ? "member" : "members"}
          </p>
          <button
            onClick={() => onAddMember && onAddMember(group)}
            className="mt-1 text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-300"
          >
            + Add member
          </button>
        </div>
        <MemberStack members={members} />
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className={"text-sm font-medium " + balanceClass}>{balanceText}</p>
        <button
          onClick={() => onSettle && onSettle(group)}
          disabled={balance === 0}
          className="rounded-full bg-emerald-300 px-4 py-1.5 text-sm font-medium text-emerald-950 transition-colors hover:bg-emerald-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Settle up
        </button>
      </div>
    </article>
  );
}

export default function GroupList({ groups, onCreate, onSettle, onAddMember }) {
  return (
    <section aria-label="Your groups">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">Your groups</h2>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {groups.length} active
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((group) => (
          <GroupCard
            key={group.id}
            group={group}
            onSettle={onSettle}
            onAddMember={onAddMember}
          />
        ))}

        <button
          onClick={onCreate}
          className="grid min-h-[132px] place-items-center rounded-2xl border-2 border-dashed border-slate-900/15 text-sm font-medium text-slate-500 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-white/15 dark:text-slate-400 dark:hover:border-emerald-300 dark:hover:text-emerald-300"
        >
          + Create group
        </button>
      </div>
    </section>
  );
}