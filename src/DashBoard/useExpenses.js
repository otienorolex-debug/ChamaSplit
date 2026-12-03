import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

// Balance per group for one person: positive = you are owed, negative = you owe.
// Expenses are split equally between the people picked in splitBetween.
export function computeBalances(expenses, myEmail) {
  const balances = {};
  expenses.forEach((e) => {
    const share = e.amount / e.splitBetween.length;
    const mine = e.splitBetween.includes(myEmail) ? share : 0;
    const paid = e.paidBy === myEmail ? e.amount : 0;
    balances[e.groupId] = (balances[e.groupId] || 0) + paid - mine;
  });
  Object.keys(balances).forEach((id) => {
    balances[id] = Math.round(balances[id]);
  });
  return balances;
}

export default function useExpenses(user) {
  const [expenses, setExpenses] = useState([]);
  const email = user && user.email ? user.email.toLowerCase() : null;

  useEffect(() => {
    if (!email) return;

    const q = query(
      collection(db, "expenses"),
      where("memberEmails", "array-contains", email)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => {
          const data = d.data({ serverTimestamps: "estimate" });
          return {
            id: d.id,
            ...data,
            createdAt: data.createdAt ? data.createdAt.toDate() : new Date(),
          };
        });
        // Newest first (sorted here so no Firestore index is needed)
        list.sort((a, b) => b.createdAt - a.createdAt);
        setExpenses(list);
      },
      (error) => {
        console.error("Could not load expenses:", error.code);
      }
    );

    return unsubscribe;
  }, [email]);

  async function addExpense(group, fields) {
    await addDoc(collection(db, "expenses"), {
      groupId: group.id,
      groupName: group.name,
      description: fields.description,
      amount: fields.amount,
      paidBy: fields.paidBy,
      paidByName: fields.paidByName,
      splitBetween: fields.splitBetween,
      memberEmails: group.memberEmails,
      createdAt: serverTimestamp(),
    });
  }

  return { expenses, addExpense };
}