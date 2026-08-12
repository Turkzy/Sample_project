import React from "react";
import vite from "../assets/vite.svg";
import react from "../assets/react.svg";
import tailwind from "../assets/tailwind-css.svg";
import javascript from "../assets/javascript-js.svg";
import CSS from "../assets/file-type-css.svg";
import HTML from "../assets/file-type-html.svg";
import Node from "../assets/node-js.svg";
import Express from "../assets/express-original.svg";
import Sequelize from "../assets/sequelize.svg";
import mysql from "../assets/mysql-original-wordmark.svg";
import mongo from "../assets/mongodb.svg";
import cloudinary from "../assets/cloudinary.svg";
import postman from "../assets/postman.svg";
import github from "../assets/github.svg";
import vercel from "../assets/vercel.svg";
import render from "../assets/render.svg";
import netlify from "../assets/netlify.svg";
import vscode from "../assets/vscode.svg";
import cursoride from "../assets/cursor.png";

const techGroups = [
  {
    title: "Frontend",
    items: [
      ["HTML", HTML],
      ["CSS", CSS],
      ["JavaScript", javascript],
      ["Tailwind CSS", tailwind],
      ["React", react],
      ["Vite", vite],
    ],
  },
  {
    title: "Backend",
    items: [
      ["Node.js", Node],
      ["Express", Express],
      ["Sequelize", Sequelize],
    ],
  },
  {
    title: "Database",
    items: [
      ["MySQL", mysql],
      ["MongoDB", mongo],
      ["Cloudinary", cloudinary],
    ],
  },
  {
    title: "Tools",
    items: [
      ["Postman", postman],
      ["GitHub", github],
      ["Vercel", vercel],
      ["Render", render],
      ["Netlify", netlify],
      ["VS Code", vscode],
      ["Cursor", cursoride],
    ],
  },
];

const TechStack = () => {
  return (
    <section id="tech" className="relative overflow-hidden px-4 py-20">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.08),transparent_30%),linear-gradient(180deg,rgba(8,15,28,0.15),rgba(8,15,28,0.42))]" />
        <div className="absolute left-[-10%] top-20 h-px w-[120%] rotate-[-8deg] bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
        <div className="absolute left-[-10%] top-44 h-px w-[120%] rotate-[9deg] bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent" />
        <div className="absolute left-[-8%] bottom-28 h-px w-[118%] rotate-[-4deg] bg-gradient-to-r from-transparent via-cyan-400/12 to-transparent" />
        <div className="absolute right-12 top-12 h-3 w-3 rounded-full bg-cyan-300/70 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
        <div className="absolute left-24 top-32 h-2.5 w-2.5 rounded-full bg-cyan-200/60 shadow-[0_0_16px_rgba(103,232,249,0.8)]" />
        <div className="absolute right-1/4 bottom-20 h-2.5 w-2.5 rounded-full bg-cyan-300/60 shadow-[0_0_16px_rgba(34,211,238,0.75)]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10" />
        <div className="absolute -left-24 bottom-8 h-48 w-48 rounded-full border border-cyan-400/10" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/60 p-7 md:p-10">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute left-[-8%] top-24 h-px w-[115%] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent rotate-[-10deg]" />
          <div className="absolute left-[-5%] top-56 h-px w-[110%] bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent rotate-[7deg]" />
          <div className="absolute right-10 top-8 h-3 w-3 rounded-full bg-cyan-300/70 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
          <div className="absolute left-28 top-40 h-2.5 w-2.5 rounded-full bg-cyan-200/60 shadow-[0_0_16px_rgba(103,232,249,0.8)]" />
          <div className="absolute right-1/4 bottom-28 h-2.5 w-2.5 rounded-full bg-cyan-300/60 shadow-[0_0_16px_rgba(34,211,238,0.75)]" />
          <div className="absolute left-1/2 bottom-14 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent" />
          <div className="absolute -left-20 bottom-10 h-40 w-40 rounded-full border border-cyan-400/10" />
          <div className="absolute right-[-3rem] top-1/2 h-52 w-52 rounded-full border border-cyan-400/10" />
        </div>

        <div className="relative z-10">
          <h2 data-aos="fade-up" className="mb-3 font-oswald text-4xl font-bold text-slate-100 md:text-5xl">
            TECH <span className="text-cyan-300">STACK</span>
          </h2>
          <p data-aos="fade-up" className="mb-10 max-w-2xl font-montserrat text-slate-300">
            Technologies and tools I use to design, build, deploy, and maintain modern web applications.
          </p>

          <div className="space-y-10">
            {techGroups.map((group) => (
              <div key={group.title} data-aos="fade-up">
                <h3 className="mb-4 font-montserrat text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  {group.title}
                </h3>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {group.items.map(([label, icon]) => (
                    <div
                      key={label}
                      className="group flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-400/15 bg-cyan-400/10">
                        <img src={icon} alt={label} className="h-6 w-6 object-contain" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-montserrat text-sm font-medium text-slate-200 transition group-hover:text-cyan-200">
                          {label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
