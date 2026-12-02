export default function MarketingPanel() {
  return (
    <div className="mx-auto max-w-xl lg:mx-0">
      <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/15 bg-emerald-200/[0.06] px-4 py-2 text-sm font-medium text-emerald-200">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
        A clearer way to share expenses
      </p>
      <h1 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl">
        Good times shouldn’t come with{" "}
        <span className="text-emerald-300">money stress.</span>
      </h1>
      <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">
        Keep shared spending organized and make it easier for everyone to stay
        on the same page.
      </p>

      <div className="mt-12 max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/20 backdrop-blur">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">A little more clarity</p>
            <p className="mt-1 text-lg font-medium text-white">For the whole group</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-300/10 text-emerald-200">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex -space-x-2" aria-label="Group members">
            {["A", "M", "J", "+"].map((initial, index) => (
              <span
                key={initial}
                className={`grid h-9 w-9 place-items-center rounded-full border-2 border-[#101d18] text-xs font-semibold ${
                  index === 3
                    ? "bg-white/10 text-slate-300"
                    : "bg-emerald-200/15 text-emerald-100"
                }`}
              >
                {initial}
              </span>
            ))}
          </div>
          <span className="text-sm text-slate-400">Better together</span>
        </div>
      </div>
    </div>
  );
}
