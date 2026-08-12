import React from "react";

const experiences = [
  {
    period: "February - May",
    role: "Intern",
    company: "National Development Company",
    status: "Completed",
    summary:
      "Completed internship work focused on understanding internal workflows, supporting system-related tasks, and contributing to practical development initiatives.",
  },
  {
    period: "July - Current",
    role: "Information System Researcher I",
    company: "National Development Company",
    status: "Current",
    summary:
      "Currently contributing to information systems work involving research, process support, and the development of internal web-based solutions for operational needs.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative overflow-hidden px-4 py-20">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.1),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.07),transparent_32%),linear-gradient(180deg,rgba(8,15,28,0.14),rgba(8,15,28,0.38))]" />
        <div className="absolute left-[-10%] top-24 h-px w-[120%] rotate-[8deg] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
        <div className="absolute left-[-6%] bottom-24 h-px w-[112%] rotate-[-8deg] bg-gradient-to-r from-transparent via-cyan-300/16 to-transparent" />
        <div className="absolute right-16 top-16 h-3 w-3 rounded-full bg-cyan-300/70 shadow-[0_0_18px_rgba(34,211,238,0.85)]" />
        <div className="absolute left-20 bottom-16 h-2.5 w-2.5 rounded-full bg-sky-300/60 shadow-[0_0_14px_rgba(56,189,248,0.75)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl rounded-[28px] border border-cyan-400/15 bg-[linear-gradient(180deg,rgba(7,18,36,0.94)_0%,rgba(5,10,20,0.92)_100%)] p-7 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl md:p-10">
        <div className="mb-10 max-w-3xl">
          <p
            data-aos="fade-up"
            className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-cyan-200"
          >
            PROFESSIONAL TIMELINE
          </p>
          <h2
            data-aos="fade-up"
            className="font-oswald text-4xl font-bold text-slate-100 md:text-5xl"
          >
            WORK <span className="text-cyan-300">EXPERIENCE</span>
          </h2>
          <p
            data-aos="fade-up"
            className="mt-3 font-montserrat text-slate-300"
          >
            My professional experience at National Development Company, from internship to my current role in information systems work.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:left-5 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-cyan-300/70 before:via-cyan-300/20 before:to-transparent md:before:left-1/2 md:before:-translate-x-1/2">
          {experiences.map((item, index) => (
            <div
              key={`${item.role}-${item.period}`}
              data-aos="fade-up"
              className={`relative grid gap-4 md:grid-cols-2 ${
                index % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
              }`}
            >
              <div className="hidden md:block" />

              <div className="relative rounded-2xl border border-slate-700/70 bg-slate-950/80 p-6 shadow-[0_0_24px_rgba(34,211,238,0.08)] md:max-w-[calc(100%-2.5rem)] md:[grid-column:span_1/span_1]">
                <div className="absolute left-5 top-8 h-3 w-3 rounded-full border-2 border-cyan-300 bg-[#081322] shadow-[0_0_12px_rgba(34,211,238,0.8)] md:left-auto md:right-[-2.15rem]" />

                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-100">
                    {item.period}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                      item.status === "Current"
                        ? "border border-emerald-400/20 bg-emerald-400/10 text-emerald-100"
                        : "border border-slate-600 bg-slate-900 text-slate-200"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="font-montserrat text-xl font-semibold text-slate-100">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">
                  {item.company}
                </p>
                <p className="mt-4 font-montserrat text-sm leading-7 text-slate-300">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;