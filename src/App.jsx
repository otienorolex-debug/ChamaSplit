import AuthCard from "./components/AuthCard";
import BrandHeader from "./components/BrandHeader";
import MarketingPanel from "./components/MarketingPanel";

export default function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07130f] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-32 h-[32rem] w-[32rem] rounded-full bg-teal-300/10 blur-3xl"
      />

      <BrandHeader />
      <section className="relative mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-14 px-6 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-24">
        <MarketingPanel />
        <AuthCard />
      </section>
    </main>
  );
}
