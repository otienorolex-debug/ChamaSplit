import { useState } from "react";
import { useAuth } from "../signIn/authContext";
import { logout } from "../signIn/signup";
import AuthForm from "./AuthForm";
import GoogleIcon from "./GoogleIcon";

export default function AuthCard() {
  const { user, loading } = useAuth();
  const [error, setError] = useState("");

  async function handleSignOut() {
    setError("");
    try {
      await logout();
    } catch {
      setError("We couldn't sign you out. Please try again.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-[2rem] border border-white/10 bg-[#101d18]/90 p-7 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9">
        <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-white text-slate-900 shadow-lg shadow-black/20">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              className="h-full w-full rounded-2xl object-cover"
            />
          ) : (
            <GoogleIcon />
          )}
        </div>

        {loading ? (
          <div className="py-8 text-center" role="status">
            <span className="mx-auto block h-8 w-8 animate-spin rounded-full border-2 border-emerald-300/25 border-t-emerald-300" />
            <p className="mt-4 text-sm text-slate-400">Checking your account…</p>
          </div>
        ) : user ? (
          <>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-emerald-200">
              You’re signed in
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              Welcome{user.displayName ? `, ${user.displayName}` : " back"}.
            </h2>
            <p className="mt-3 leading-6 text-slate-400">
              Your ChamaSplit account is ready.
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-8 w-full rounded-xl border border-white/10 bg-white/[0.06] px-5 py-3.5 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              Sign out
            </button>
            {error && (
              <p
                className="mt-4 rounded-lg border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-200"
                role="alert"
              >
                {error}
              </p>
            )}
          </>
        ) : (
          <AuthForm />
        )}

        <p className="mt-6 text-center text-xs leading-5 text-slate-500">
          By continuing, you agree to keep your account details secure.
        </p>
      </div>
      <p className="mt-5 text-center text-xs text-slate-500">
        Simple, secure access for your group.
      </p>
    </div>
  );
}
