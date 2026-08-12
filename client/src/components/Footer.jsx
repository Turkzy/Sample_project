import React from "react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Tech", href: "#tech" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-cyan-400/20 bg-[#05070d]/80 pb-8 pt-10 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_36%),linear-gradient(180deg,rgba(4,10,20,0.25),rgba(2,6,23,0.85))]" />
        <div className="absolute left-[-8%] top-5 h-px w-[116%] rotate-[-6deg] bg-gradient-to-r from-transparent via-cyan-400/18 to-transparent" />
        <div className="absolute right-8 top-6 h-2.5 w-2.5 rounded-full bg-cyan-300/70 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-4 sm:px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Turkzy Dev Portfolio
            </p>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Built with React, Tailwind CSS, and a focus on modern, reliable full-stack web experiences.
            </p>
          </div>

          <nav className="flex flex-wrap gap-2" aria-label="Footer section links">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition hover:bg-slate-800 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-slate-700/70 pt-4 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>Copyright {year} John Albert Sison. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Turkzy"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-200"
            >
              GitHub
            </a>
            <a
              href="https://www.facebook.com/TurkzyDev/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-200"
            >
              Facebook
            </a>
            <a
              href="mailto:sisonjohnalbert0422@gmail.com"
              className="transition hover:text-cyan-200"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
