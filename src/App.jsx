import { useState, useEffect } from "react";
import { useAuth } from "./signIn/authContext";
import { logout } from "./signIn/signup";
import AuthCard from "./components/AuthCard";
import BrandHeader from "./components/BrandHeader";
import MarketingPanel from "./components/MarketingPanel";
import Dashboard from "./DashBoard/Dashboard";
import "./App.css";

export default function App() {
  const { user: authUser, loading } = useAuth();

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  // Shape the Firebase user into what the dashboard expects
  const user = authUser
    ? {
        uid: authUser.uid,
        name: authUser.displayName,
        email: authUser.email,
        avatar: authUser.photoURL,
      }
    : null;

  // Avoid flashing the login page while Firebase checks the session
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-emerald-50/40 text-slate-500 dark:bg-[#07130f] dark:text-slate-400">
        Loading...
      </div>
    );
  }

  // Logged in: show the dashboard
  if (user) {
    return (
      <Dashboard
        user={user}
        isDark={isDark}
        onToggle={toggleTheme}
        onLogout={() => logout()}
      />
    );
  }

  // Logged out: show the landing and login page
  return (    <main className="relative min-h-screen overflow-hidden transition-colors duration-300 bg-emerald-50/40 text-slate-900 dark:bg-[#07130f] dark:text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-emerald-500/15 dark:bg-emerald-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-32 h-[32rem] w-[32rem] rounded-full bg-teal-500/15 dark:bg-teal-300/10 blur-3xl"
      />

      <BrandHeader isDark={isDark} onToggle={toggleTheme} />

      <section className="relative mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-14 px-6 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-24">
        <MarketingPanel />
        <AuthCard />
      </section>
    </main>
  );
}