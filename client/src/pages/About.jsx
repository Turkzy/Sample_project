import React from "react";
import ME from "../assets/me1.png";

const About = () => {
  return (
    <section id="about" className="px-4 py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div data-aos="zoom-in" className="mx-auto w-full max-w-md">
          <div className="relative rounded-[28px] p-4">
            <div className="pointer-events-none absolute inset-0 text-cyan-300/90">
              <div className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-cyan-300/90" />
              <div className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-cyan-300/90" />
              <div className="absolute left-0 bottom-0 h-8 w-8 border-b-2 border-l-2 border-cyan-300/90" />
              <div className="absolute right-0 bottom-0 h-8 w-8 border-b-2 border-r-2 border-cyan-300/90" />

              <div className="absolute left-14 top-1 h-1.5 w-24 bg-cyan-300/80 shadow-[0_0_12px_rgba(34,211,238,0.55)]" />
              <div className="absolute right-10 top-1 h-1.5 w-28 bg-cyan-300/65 shadow-[0_0_12px_rgba(34,211,238,0.45)]" />
              <div className="absolute left-14 bottom-1 h-1.5 w-20 bg-cyan-300/75 shadow-[0_0_12px_rgba(34,211,238,0.45)]" />
              <div className="absolute right-14 bottom-1 h-1.5 w-24 bg-cyan-300/65 shadow-[0_0_12px_rgba(34,211,238,0.4)]" />

              <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-cyan-300 bg-[#0b1324] shadow-[0_0_14px_rgba(34,211,238,0.75)]" />
              <div className="absolute left-1/2 bottom-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-cyan-300 bg-[#0b1324] shadow-[0_0_14px_rgba(34,211,238,0.75)]" />

              <div className="absolute left-4 top-10 h-[calc(100%-5rem)] w-px bg-gradient-to-b from-cyan-300/80 via-cyan-300/20 to-cyan-300/80" />
              <div className="absolute right-4 top-10 h-[calc(100%-5rem)] w-px bg-gradient-to-b from-cyan-300/80 via-cyan-300/20 to-cyan-300/80" />
            </div>

            <div className="relative overflow-hidden rounded-[20px] border border-cyan-300/30 bg-slate-950/70 p-2 shadow-[0_0_28px_rgba(34,211,238,0.14)]">
              <img
                src={ME}
                alt="John Albert Sison"
                className="h-full w-full rounded-[16px] object-cover shadow-[0_16px_45px_rgba(34,211,238,0.28)]"
              /> 
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-8">
          <h2 data-aos="fade-up" className="mb-6 font-oswald text-4xl font-bold text-slate-100 md:text-5xl">
            ABOUT <span className="text-cyan-300">ME</span>
          </h2>

          <p data-aos="fade-up" className="mb-4 font-oswald text-2xl font-semibold text-cyan-200">
            Kamusta!
          </p>

          <p data-aos="fade-up" className="mb-5 font-montserrat text-base leading-7 text-slate-300 md:text-lg">
            I am John Albert Sison, a Computer Engineering graduate from Universidad De Manila.
            I am passionate about technology and software development, with hands-on experience
            building practical web applications.
          </p>

          <p data-aos="fade-up" className="mb-8 font-montserrat text-base leading-7 text-slate-300 md:text-lg">
            I continue to sharpen my skills through personal projects, collaboration, and
            focused self-study. My goal is to grow into a dependable full-stack developer
            who creates user-centered and maintainable products.
          </p>

          <div data-aos="fade-up" className="flex flex-wrap gap-4">
            <a
              href="../assets/cv.pdf"
              className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold tracking-[0.08em] text-cyan-200 transition hover:bg-cyan-400/20"
            >
              DOWNLOAD CV
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-slate-600 bg-slate-900 px-5 py-3 text-sm font-semibold tracking-[0.08em] text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-200"
            >
              CONTACT
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
