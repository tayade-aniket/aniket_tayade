"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Command, ArrowRight, FileDown, Mail, Sparkles } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#work", id: "work" },
  { label: "Credentials", href: "#credentials", id: "credentials" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const quickCommands = [
  { label: "Jump to Customer Support Intelligence System", href: "#projects", tag: "Project #1" },
  { label: "Jump to Customer Feedback Intelligence", href: "#projects", tag: "Project #2" },
  { label: "Jump to Customer Churn Prediction & Retention", href: "#projects", tag: "Project #3" },
  { label: "Jump to Build Your Own GPT (LoRA / QLoRA)", href: "#projects", tag: "Project #4" },
  { label: "Jump to Intelligent Document Processing (OCR)", href: "#projects", tag: "Project #5" },
  { label: "Jump to AI Codebase Assistant (RAG + AST)", href: "#projects", tag: "Project #6" },
  { label: "Explore Gen AI & ML Tech Stack", href: "#skills", tag: "Skills" },
  { label: "View Career Timeline", href: "#work", tag: "Experience" },
  { label: "Education, IJARPR Publications & Certs", href: "#credentials", tag: "Credentials" },
  { label: "Download Resume (TXT)", href: "/Gen%20AI%20Engineer%20Resume.txt", tag: "TXT", external: true },
  { label: "Send a Message", href: "#contact", tag: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPosition = window.scrollY + 220;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].label);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return quickCommands;
    return quickCommands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-xl py-3 border-b border-slate-200/80 shadow-[0_10px_35px_-15px_rgba(15,23,42,0.12)]"
            : "bg-transparent py-5"
        }`}
      >
        {/* Top reading progress beam */}
        <motion.div
          style={{ scaleX }}
          className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500"
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center gap-4">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-600 to-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-[0_6px_18px_rgba(2,132,199,0.3)] group-hover:scale-105 transition-transform">
              AT
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold tracking-tight text-slate-900">Aniket</span>
              <span className="text-lg font-bold tracking-tight text-sky-600">Tayade</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1 bg-white/85 p-1.5 rounded-full border border-slate-200/90 backdrop-blur-md shadow-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.label;
              return (
                <li key={item.label} className="relative">
                  <a
                    href={item.href}
                    onClick={() => setActiveSection(item.label)}
                    className={`relative z-10 block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors duration-200 ${
                      isActive ? "text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <motion.div
                      layoutId="navbarMorphPill"
                      className="absolute inset-0 bg-gradient-to-r from-sky-600 to-indigo-600 rounded-full shadow-[0_4px_14px_rgba(2,132,199,0.35)]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/90 border border-slate-200 hover:border-sky-400 text-xs text-slate-600 hover:text-slate-900 shadow-sm transition-colors cursor-pointer"
              title="Open Quick Navigation (Ctrl+K)"
            >
              <Command size={13} className="text-sky-600" />
              <span>Quick Jump</span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-100 text-slate-600 border border-slate-200">
                ⌘K
              </kbd>
            </button>

            <a
              href="/Gen%20AI%20Engineer%20Resume.txt"
              target="_blank"
              download="Gen AI Engineer Resume.txt"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold text-xs tracking-wide hover:brightness-110 transition-all shadow-[0_8px_20px_-6px_rgba(2,132,199,0.4)]"
            >
              <FileDown size={14} /> Resume
            </a>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation"
              className="lg:hidden p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-sky-600 shadow-sm transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-2xl border-b border-slate-200 px-6 py-4 shadow-lg"
            >
              <ul className="flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const isActive = activeSection === item.label;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveSection(item.label);
                          setMobileMenuOpen(false);
                        }}
                        className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white"
                            : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
                <li className="pt-2">
                  <a
                    href="/Gen%20AI%20Engineer%20Resume.txt"
                    target="_blank"
                    download="Gen AI Engineer Resume.txt"
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 text-sm font-semibold"
                  >
                    <FileDown size={15} /> Download Resume
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[70] bg-slate-900/35 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-[0_25px_80px_rgba(15,23,42,0.22)] overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
                <Sparkles size={16} className="text-sky-600 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a project, skill, or action..."
                  className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="text-xs font-mono text-slate-500 hover:text-slate-900 px-2 py-1 rounded bg-slate-100 cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {filteredCommands.map((cmd) => (
                  <a
                    key={cmd.label}
                    href={cmd.href}
                    target={cmd.external ? "_blank" : undefined}
                    download={cmd.external ? "Gen AI Engineer Resume.txt" : undefined}
                    onClick={() => setPaletteOpen(false)}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-sky-50 text-sm text-slate-700 hover:text-sky-700 transition-colors group"
                  >
                    <span className="flex items-center gap-2.5">
                      <ArrowRight size={14} className="text-slate-400 group-hover:text-sky-600 transition-colors" />
                      {cmd.label}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-sky-700">
                      {cmd.tag}
                    </span>
                  </a>
                ))}
                {filteredCommands.length === 0 && (
                  <p className="text-center text-xs text-slate-500 py-6">
                    No matching sections or projects found.
                  </p>
                )}
              </div>
              <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Mail size={12} className="text-sky-600" /> tayadeanni@gmail.com
                </span>
                <span className="font-mono">Gen AI Engineer Portfolio</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
