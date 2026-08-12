import React, { useState, useEffect } from "react";
import LOGO from "../assets/logo.png";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    ["HOME", "#home"],
    ["ABOUT", "#about"],
    ["TECH", "#tech"],
    ["PROJECTS", "#projects"],
    ["CONTACT", "#contact"],
  ];

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full select-none border-b border-cyan-400/20 bg-[#05070d]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-5 md:h-20 md:px-10">
        <img src={LOGO} alt="Logo" className="h-9 md:h-11" />

        <ul className="hidden items-center gap-3 md:flex font-montserrat">
          {links.map(([title, url]) => {
            const isActive = menu === title.toLowerCase();

            return (
              <li key={title}>
                <AnchorLink
                  href={url}
                  onClick={() => setMenu(title.toLowerCase())}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] transition ${
                    isActive
                      ? "bg-cyan-400/15 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.2)]"
                      : "text-slate-300 hover:bg-slate-800 hover:text-cyan-300"
                  }`}
                >
                  {title}
                </AnchorLink>
              </li>
            );
          })}
        </ul>

        <button
          className="z-[80] ml-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-400/10 md:hidden"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
        >
          {isMenuOpen ? (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 text-cyan-200"
            >
              <path
                d="M6 6L18 18M18 6L6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 text-cyan-200"
            >
              <path
                d="M4 7H20M4 12H20M4 17H20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`fixed inset-x-0 top-16 z-[70] border-b border-cyan-400/20 bg-[#04070f]/95 p-5 backdrop-blur-xl transition-all duration-300 md:hidden ${
          isMenuOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-2 font-montserrat text-sm font-semibold tracking-[0.12em]">
          {links.map(([title, url]) => (
            <li key={title}>
              <AnchorLink
                href={url}
                onClick={() => {
                  setMenu(title.toLowerCase());
                  setIsMenuOpen(false);
                }}
                className="block rounded-lg px-3 py-3 text-center text-slate-200 transition hover:bg-slate-800 hover:text-cyan-300"
              >
                {title}
              </AnchorLink>
            </li>
          ))}
        </ul>
      </div>

      {isMenuOpen && (
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Close menu overlay"
          className="fixed inset-0 top-16 z-[60] bg-black/60 md:hidden"
        />
      )}
    </header>
  );
};

export default Navbar;
