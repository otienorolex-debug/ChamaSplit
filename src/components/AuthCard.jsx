import AuthForm from "./AuthForm";
import GoogleIcon from "./GoogleIcon";

export default function AuthCard() {
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-[2rem] border border-slate-900/10 bg-white/90 p-7 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl sm:p-9 dark:border-white/10 dark:bg-[#101d18]/90 dark:shadow-black/30">
        <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl border border-slate-900/10 bg-white text-slate-900 shadow-lg shadow-black/10 dark:border-transparent dark:shadow-black/20">
          <GoogleIcon />
        </div>

        <AuthForm />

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