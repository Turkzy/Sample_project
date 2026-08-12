import React from "react";
import { GitHubCalendar } from "react-github-calendar";

const calendarTheme = {
  dark: ["#0f172a", "#0e7490", "#0891b2", "#06b6d4", "#22d3ee"],
};

const GithubActivity = () => {
  return (
    <section id="github-activity" className="relative overflow-hidden px-4 py-20">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.08),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(251,113,133,0.06),transparent_28%),linear-gradient(180deg,rgba(5,10,20,0.08),rgba(5,10,20,0.32))]" />
        <div className="absolute left-[-10%] top-20 h-px w-[120%] rotate-[-12deg] bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent" />
        <div className="absolute right-[-8%] top-48 h-px w-[118%] rotate-[10deg] bg-gradient-to-r from-transparent via-pink-400/15 to-transparent" />
        <div className="absolute left-16 top-20 h-3 w-3 rounded-full bg-cyan-300/70 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
        <div className="absolute right-20 top-36 h-2.5 w-2.5 rounded-full bg-pink-300/60 shadow-[0_0_16px_rgba(251,113,133,0.75)]" />
        <div className="absolute left-1/3 bottom-20 h-2.5 w-2.5 rounded-full bg-cyan-200/55 shadow-[0_0_14px_rgba(103,232,249,0.8)]" />
        <div className="absolute right-1/4 bottom-10 h-48 w-48 rotate-45 rounded-[34px] border border-cyan-400/10" />
      </div>

      <div className="mx-auto w-full max-w-6xl rounded-[28px] border border-cyan-400/15 bg-[linear-gradient(180deg,rgba(7,18,36,0.94)_0%,rgba(5,10,20,0.92)_100%)] p-7 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl md:p-10">
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p data-aos="fade-up" className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-cyan-200">
              LIVE CONTRIBUTION TRACE
            </p>
            <h2 data-aos="fade-up" className="font-oswald text-4xl font-bold text-slate-100 md:text-5xl">
              GITHUB <span className="text-cyan-300">ACTIVITY</span>
            </h2>
            <p data-aos="fade-up" className="mt-3 max-w-3xl font-montserrat text-slate-300">
              A polished view of my coding rhythm, consistency, and build momentum across the year.
            </p>
          </div>
        </div>

        <div data-aos="fade-up" className="overflow-x-auto rounded-2xl border border-cyan-400/15 bg-[#071520]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <GitHubCalendar
            username="Turkzy"
            colorScheme="dark"
            blockSize={14}
            blockMargin={5}
            fontSize={14}
            theme={calendarTheme}
          />
        </div>
      </div>
    </section>
  );
};

export default GithubActivity;
