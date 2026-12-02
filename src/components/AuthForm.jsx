import { useState } from "react";
import {
  loginWithEmail,
  loginWithGoogle,
  signUpWithEmail,
} from "../signIn/signup";
import GoogleIcon from "./GoogleIcon";

function getAuthErrorMessage(error, mode) {
  const messages = {
    "auth/email-already-in-use":
      "That email already has an account. Try logging in instead.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/weak-password": "Choose a password with at least 6 characters.",
    "auth/operation-not-allowed":
      "Email and password sign-in is disabled. Enable it in Firebase Authentication settings.",
    "auth/popup-closed-by-user":
      "The Google sign-in window was closed before finishing.",
    "auth/popup-blocked":
      "Allow pop-ups in your browser and try Google sign-in again.",
  };

  return (
    messages[error?.code] ??
    (mode === "signup"
      ? "We couldn't create your account. Please try again."
      : "We couldn't log you in. Please check your details and try again.")
  );
}

export default function AuthForm() {
  const [mode, setMode] = useState("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleEmailSubmit(event) {
    event.preventDefault();
    setError("");

    if (mode === "signup" && password !== confirmPassword) {
      setError("Your passwords don't match.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "signup") {
        await signUpWithEmail(name.trim(), email, password);
      } else {
        await loginWithEmail(email, password);
      }
    } catch (authError) {
      setError(getAuthErrorMessage(authError, mode));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setError("");
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (authError) {
      setError(getAuthErrorMessage(authError, mode));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <p className="text-sm font-medium uppercase tracking-[0.16em] text-emerald-200">
        Welcome to ChamaSplit
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
        {mode === "signup" ? "Create your account." : "Welcome back."}
      </h2>
      <p className="mt-3 leading-6 text-slate-400">
        {mode === "signup"
          ? "Sign up to start organizing shared expenses."
          : "Log in to continue to your account."}
      </p>
      <div
        className="mt-7 grid grid-cols-2 rounded-xl bg-black/20 p-1"
        role="tablist"
        aria-label="Account access"
      >
        {["signup", "login"].map((option) => (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={mode === option}
            onClick={() => {
              setMode(option);
              setError("");
            }}
            className={`rounded-lg px-4 py-2.5 text-sm font-medium capitalize transition ${
              mode === option
                ? "bg-white/10 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {option === "signup" ? "Sign up" : "Log in"}
          </button>
        ))}
      </div>
      <form className="mt-6 space-y-4" onSubmit={handleEmailSubmit}>
        {mode === "signup" && (
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-300">
              Full name
            </span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              minLength={2}
              maxLength={80}
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-300/60 focus:ring-2 focus:ring-emerald-300/15"
            />
          </label>
        )}
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">
            Email address
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-300/60 focus:ring-2 focus:ring-emerald-300/15"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">
            Password
          </span>
          <input
            type="password"
            name="password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            minLength={mode === "signup" ? 6 : undefined}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 6 characters"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-300/60 focus:ring-2 focus:ring-emerald-300/15"
          />
        </label>
        {mode === "signup" && (
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-300">
              Confirm password
            </span>
            <input
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              minLength={6}
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Re-enter your password"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-300/60 focus:ring-2 focus:ring-emerald-300/15"
            />
          </label>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-emerald-300 px-5 py-3.5 font-semibold text-emerald-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200 disabled:cursor-wait disabled:opacity-60"
        >
          {submitting
            ? "Please wait…"
            : mode === "signup"
              ? "Create account"
              : "Log in"}
        </button>
      </form>
      <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-slate-500">
        <span className="h-px flex-1 bg-white/10" />
        or continue with
        <span className="h-px flex-1 bg-white/10" />
      </div>
      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={submitting}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 font-semibold text-white transition hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200 disabled:cursor-wait disabled:opacity-60"
      >
        <GoogleIcon className="h-5 w-5" />
        Continue with Google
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
  );
}
