import { useState } from "react";
import Sidebar from "./Sidebar";
import DashboardHeader from "./DashboardHeader";
import SummaryCards from "./SummaryCards";
import GroupList from "./GroupList";
import ActivityFeed from "./ActivityFeed";
import AddExpenseModal from "./AddExpenseModal";
import useGroups from "./useGroups";
import useExpenses, { computeBalances } from "./useExpenses";

function formatDate(date) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diff = Math.round((today - day) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return date.getDate() + " " + date.toLocaleString("en-GB", { month: "short" });
}

export default function Dashboard({ user, isDark, onToggle, onLogout }) {
  const [active, setActive] = useState("dashboard");
  const [showExpense, setShowExpense] = useState(false);

  const myEmail = user.email ? user.email.toLowerCase() : "";
  const { groups, loading, createGroup, addMember } = useGroups(user);
  const { expenses, addExpense } = useExpenses(user);

  const balances = computeBalances(expenses, myEmail);

  // Shape the groups the way GroupList expects
  const groupCards = groups.map((g) => ({
    id: g.id,
    name: g.name,
    members: g.people.map((p) => p.name),
    balance: balances[g.id] || 0,
  }));

  const youOwe = groupCards
    .filter((g) => g.balance < 0)
    .reduce((sum, g) => sum + Math.abs(g.balance), 0);
  const youAreOwed = groupCards
    .filter((g) => g.balance > 0)
    .reduce((sum, g) => sum + g.balance, 0);

  const activity = expenses.slice(0, 8).map((e) => ({
    id: e.id,
    description: e.description,
    paidBy: e.paidBy === myEmail ? "You" : e.paidByName,
    group: e.groupName,
    date: formatDate(e.createdAt),
    amount: e.amount,
    yourShare: e.splitBetween.includes(myEmail)
      ? Math.round(e.amount / e.splitBetween.length)
      : 0,
  }));

  async function handleCreateGroup() {
    const name = window.prompt("Group name (e.g. Weekend Chama)");
    if (!name || !name.trim()) return;
    try {
      await createGroup(name.trim());
    } catch (error) {
      console.error("Could not create group:", error.code);
      window.alert("Could not create the group.");
    }
  }

  async function handleAddMember(group) {
    const email = window.prompt(
      "Google email of the person to add to " + group.name
    );
    if (!email) return;
    try {
      await addMember(group.id, email);
    } catch (error) {
      if (error.code === "permission-denied") {
        window.alert("Only the person who created this group can add members.");
      } else {
        window.alert(error.message || "Could not add that person.");
      }
    }
  }

  function openExpense() {
    if (groups.length === 0) {
      window.alert("Create a group first, then add an expense.");
      return;
    }
    setShowExpense(true);
  }

  return (
    <div className="min-h-screen transition-colors duration-300 bg-emerald-50/40 text-slate-900 dark:bg-[#07130f] dark:text-slate-100">
      <Sidebar active={active} onNavigate={setActive} />

      <main className="px-6 pb-28 pt-6 lg:pb-8 lg:pl-72 lg:pr-10">
        <DashboardHeader
          user={user}
          isDark={isDark}
          onToggle={onToggle}
          onLogout={onLogout}
        />

        <SummaryCards youOwe={youOwe} youAreOwed={youAreOwed} />

        <div className="mt-8 grid gap-8 xl:grid-cols-[1.4fr_1fr]">
          {loading ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Loading your groups...
            </p>
          ) : (
            <GroupList
              groups={groupCards}
              onCreate={handleCreateGroup}
              onAddMember={handleAddMember}
              onSettle={(group) => console.log("settle", group.name)}
            />
          )}

          <ActivityFeed items={activity} />
        </div>
      </main>

      {/* Floating add button (sits above the mobile tab bar) */}
      <button
        onClick={openExpense}
        className="fixed bottom-20 right-5 z-30 rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-950/30 transition-colors hover:bg-emerald-200 lg:bottom-8 lg:right-8"
      >
        + Add expense
      </button>

      {showExpense && (
        <AddExpenseModal
          groups={groups}
          myEmail={myEmail}
          onClose={() => setShowExpense(false)}
          onSave={addExpense}
        />
      )}
    </div>
  );
}