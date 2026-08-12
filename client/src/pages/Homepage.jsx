import React, { useEffect, useState } from "react";
import { projects } from "./Projects";

const Homepage = () => {
  const texts = ["Hi! I am John Albert Sison", "Web Developer", "System Developer"];
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    const isTypingComplete = displayText === currentText;
    const isDeleteComplete = displayText.length === 0;

    if (isTypingComplete && !isDeleting) {
      const holdTimeout = setTimeout(() => setIsDeleting(true), 1100);
      return () => clearTimeout(holdTimeout);
    }

    if (isDeleteComplete && isDeleting) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
      return undefined;
    }

    const speed = isDeleting ? 55 : 95;
    const typeTimeout = setTimeout(() => {
      const nextText = isDeleting
        ? currentText.slice(0, displayText.length - 1)
        : currentText.slice(0, displayText.length + 1);
      setDisplayText(nextText);
    }, speed);

    return () => clearTimeout(typeTimeout);
  }, [displayText, isDeleting, textIndex, texts]);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-4 pb-14 pt-24 md:pt-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-120px] top-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-110px] top-36 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl text-center">
        <p
          data-aos="fade-up"
          className="mx-auto mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-cyan-200"
        >
          ASPIRING FULL-STACK DEVELOPER
        </p>

        <h1
          data-aos="fade-up"
          className="mb-6 font-montserrat text-[clamp(1.5rem,8vw,3.75rem)] font-semibold leading-tight text-slate-100"
        >
          <span className="mx-auto block min-h-[1.35em] w-fit max-w-full border-r-2 border-cyan-300 pr-1 text-left text-balance bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent animate-pulse">
            {displayText}
          </span>
        </h1>

        <p data-aos="fade-up" className="mx-auto max-w-3xl text-base text-slate-300 md:text-xl">
          Computer Engineering graduate focused on JavaScript ecosystems, API development,
          and polished UI implementation. I turn ideas into responsive products with clear
          UX and reliable backend architecture.
        </p>

        <div data-aos="fade-up" className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="rounded-lg border border-cyan-400/30 bg-cyan-400/15 px-6 py-3 text-sm font-semibold tracking-[0.12em] text-cyan-200 transition hover:bg-cyan-300/20"
          >
            VIEW PROJECTS
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-slate-600 bg-slate-900/80 px-6 py-3 text-sm font-semibold tracking-[0.12em] text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-200"
          >
            CONTACT ME
          </a>
        </div>

        <div data-aos="fade-up" className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 text-left md:grid-cols-3">
          <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-4">
            <p className="text-2xl font-bold text-cyan-300">{projects.length} Projects</p>
            <p className="text-sm text-slate-300">Web Projects Built</p>
          </div>
          <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-4">
            <p className="text-2xl font-bold text-cyan-300">Full Stack</p>
            <p className="text-sm text-slate-300">Frontend and Backend Focus</p>
          </div>
          <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-4">
            <p className="text-2xl font-bold text-cyan-300">Continuous</p>
            <p className="text-sm text-slate-300">Learning and Improvement</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Homepage;
