import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  arrayUnion,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

function nameFromEmail(email) {
  return email.split("@")[0];
}

export default function useGroups(user) {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const email = user && user.email ? user.email.toLowerCase() : null;
  const myName =
    user && user.name
      ? user.name.split(" ")[0]
      : email
      ? nameFromEmail(email)
      : "";

  useEffect(() => {
    if (!email) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "groups"),
      where("memberEmails", "array-contains", email)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => {
          const data = d.data();
          const emails = data.memberEmails || [];
          const saved = data.people || [];
          const people = emails.map((e) => {
            const found = saved.find((p) => p.email === e);
            if (found) return found;
            return { email: e, name: e === email ? myName : nameFromEmail(e) };
          });
          return {
            id: d.id,
            name: data.name,
            ownerUid: data.ownerUid,
            memberEmails: emails,
            people: people,
          };
        });
        setGroups(list);
        setLoading(false);
      },
      (error) => {
        console.error("Could not load groups:", error.code);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [email, myName]);

  async function createGroup(name) {
    await addDoc(collection(db, "groups"), {
      name: name,
      ownerUid: user.uid,
      memberEmails: [email],
      people: [{ email: email, name: myName }],
      createdAt: serverTimestamp(),
    });
  }

  async function addMember(groupId, rawEmail) {
    const memberEmail = rawEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(memberEmail)) {
      throw new Error("That doesn't look like a valid email.");
    }
    const group = groups.find((g) => g.id === groupId);
    if (group && group.memberEmails.includes(memberEmail)) {
      throw new Error("That person is already in this group.");
    }
    await updateDoc(doc(db, "groups", groupId), {
      memberEmails: arrayUnion(memberEmail),
      people: arrayUnion({ email: memberEmail, name: nameFromEmail(memberEmail) }),
    });
  }

  return { groups, loading, createGroup, addMember };
}