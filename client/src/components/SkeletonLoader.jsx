import React from "react";

const SkeletonBlock = ({ className = "" }) => (
  <div className={`rounded-3xl bg-slate-800/70 ${className}`}>
    <div className="h-full w-full animate-pulse rounded-3xl bg-slate-700/50" />
  </div>
);

const SkeletonLoader = () => {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden px-4 py-20">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_30%),radial-gradient(circle_at_center_right,rgba(56,189,248,0.05),transparent_28%),linear-gradient(180deg,rgba(8,15,28,0.08),rgba(8,15,28,0.34))]" />
        </div>

        <div className="mx-auto w-full max-w-6xl space-y-10">
          <section className="rounded-3xl border border-slate-700/70 bg-slate-900/60 p-8 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl">
            <div className="mb-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
              <div className="space-y-4">
                <div className="h-6 w-56 rounded-full bg-slate-700/60" />
                <div className="h-14 w-full rounded-full bg-slate-700/60" />
                <div className="h-6 w-3/4 rounded-full bg-slate-700/60" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="h-20 rounded-3xl bg-slate-800/70" />
                  <div className="h-20 rounded-3xl bg-slate-800/70" />
                </div>
              </div>
              <div className="h-72 rounded-[28px] bg-slate-800/70" />
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <SkeletonBlock className="h-96 p-6" />
            <SkeletonBlock className="h-96 p-6" />
          </section>

          <section className="rounded-3xl border border-slate-700/70 bg-slate-900/60 p-8 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl">
            <div className="mb-8 h-8 w-64 rounded-full bg-slate-700/60" />
            <div className="grid gap-6 md:grid-cols-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-44 rounded-3xl bg-slate-800/70" />
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-700/70 bg-slate-900/60 p-8 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl">
            <div className="mb-8 h-8 w-48 rounded-full bg-slate-700/60" />
            <div className="grid gap-4 sm:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-28 rounded-3xl bg-slate-800/70" />
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-700/70 bg-slate-900/60 p-8 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl">
            <div className="mb-8 h-8 w-56 rounded-full bg-slate-700/60" />
            <div className="h-80 rounded-3xl bg-slate-800/70" />
          </section>

          <section className="rounded-3xl border border-slate-700/70 bg-slate-900/60 p-8 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl">
            <div className="mb-8 h-8 w-60 rounded-full bg-slate-700/60" />
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-4">
                <div className="h-6 w-36 rounded-full bg-slate-700/60" />
                <div className="h-6 w-52 rounded-full bg-slate-700/60" />
                <div className="h-6 w-full rounded-full bg-slate-700/60" />
                <div className="h-6 w-full rounded-full bg-slate-700/60" />
              </div>
              <div className="space-y-4">
                <div className="h-20 rounded-3xl bg-slate-800/70" />
                <div className="h-20 rounded-3xl bg-slate-800/70" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default SkeletonLoader;
