import { useState } from "react";

const inputClass =
  "w-full rounded-xl border border-slate-900/10 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:focus:border-emerald-300";

export default function AddExpenseModal({ groups, myEmail, onClose, onSave }) {
  const [groupId, setGroupId] = useState(groups[0].id);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidByChoice, setPaidByChoice] = useState("");
  const [excluded, setExcluded] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const group = groups.find((g) => g.id === groupId) || groups[0];
  const emails = group.people.map((p) => p.email);
  const paidBy = emails.includes(paidByChoice)
    ? paidByChoice
    : emails.includes(myEmail)
    ? myEmail
    : emails[0];
  const payer = group.people.find((p) => p.email === paidBy);
  const split = emails.filter((e) => !excluded.includes(e));
  const value = Number(amount);
  const perPerson = value > 0 && split.length > 0 ? Math.round(value / split.length) : 0;

  function changeGroup(id) {
    setGroupId(id);
    setPaidByChoice("");
    setExcluded([]);
  }

  function toggleMember(email) {
    if (excluded.includes(email)) {
      setExcluded(excluded.filter((e) => e !== email));
    } else {
      setExcluded([...excluded, email]);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!description.trim()) {
      setError("Add a short description.");
      return;
    }
    if (!value || value <= 0) {
      setError("Enter an amount above 0.");
      return;
    }
    if (split.length === 0) {
      setError("Pick at least one person to split with.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSave(group, {
        description: description.trim(),
        amount: value,
        paidBy: paidBy,
        paidByName: payer ? payer.name : paidBy,
        splitBetween: split,
      });
      onClose();
    } catch (err) {
      console.error("Could not save expense:", err.code || err.message);
      setError("Could not save the expense. Please try again.");
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-40 grid place-items-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-slate-900/10 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#101d18]"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">Add expense</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full px-2 text-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <label className="block text-sm">
            <span className="mb-1 block text-slate-500 dark:text-slate-400">Group</span>
            <select
              value={group.id}
              onChange={(e) => changeGroup(e.target.value)}
              className={inputClass}
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-slate-500 dark:text-slate-400">Description</span>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Groceries"
              className={inputClass}
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-slate-500 dark:text-slate-400">Amount (KES)</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="4500"
              className={inputClass}
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-slate-500 dark:text-slate-400">Paid by</span>
            <select
              value={paidBy}
              onChange={(e) => setPaidByChoice(e.target.value)}
              className={inputClass}
            >
              {group.people.map((p) => (
                <option key={p.email} value={p.email}>
                  {p.email === myEmail ? "You" : p.name}
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend className="mb-2 text-sm text-slate-500 dark:text-slate-400">
              Split equally between
            </legend>
            <div className="space-y-2">
              {group.people.map((p) => (
                <label key={p.email} className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={!excluded.includes(p.email)}
                    onChange={() => toggleMember(p.email)}
                    className="h-4 w-4 accent-emerald-500"
                  />
                  {p.email === myEmail ? "You" : p.name}
                </label>
              ))}
            </div>
            {perPerson > 0 && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Each person pays about KES {perPerson.toLocaleString()}
              </p>
            )}
          </fieldset>
        </div>

        {error && (
          <p
            className="mt-4 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-600 dark:text-rose-300"
            role="alert"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="mt-6 w-full rounded-xl bg-emerald-300 px-5 py-3 font-semibold text-emerald-950 transition-colors hover:bg-emerald-200 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save expense"}
        </button>
      </form>
    </div>
  );
}