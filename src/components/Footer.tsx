"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export default function Footer() {
  const year = useSyncExternalStore(subscribe, getClientYear, getServerYear);
  const copyrightText = `© ${year} Aniket Tayade · Built with Next.js, Three.js & Framer Motion`;

  return (
    <footer className="border-t border-slate-200/90 py-10 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-600 to-indigo-600 flex items-center justify-center text-white font-black text-[11px] shadow-sm">
            AT
          </span>
          <span className="text-base font-bold tracking-tight text-slate-900">
            Aniket <span className="text-sky-600">Tayade</span>
          </span>
          <span className="text-xs font-mono text-slate-500 hidden sm:inline">
            · Gen AI Engineer
          </span>
        </div>

        <p
          suppressHydrationWarning
          className="text-xs font-mono text-slate-500 text-center"
        >
          {copyrightText}
        </p>

        <ul className="flex gap-5 text-xs font-mono text-slate-600 tracking-wider uppercase">
          {[
            { label: "About", href: "#about" },
            { label: "Projects", href: "#projects" },
            { label: "Skills", href: "#skills" },
            { label: "Experience", href: "#work" },
            { label: "Credentials", href: "#credentials" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="hover:text-sky-600 transition-colors duration-200"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
