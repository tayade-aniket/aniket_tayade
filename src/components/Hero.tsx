"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, FileDown, Sparkles, Terminal } from "lucide-react";

const NeuralCore3D = dynamic(
  () => import("@/components/canvas/NeuralCore3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[470px] md:h-[530px] rounded-3xl border border-slate-200 bg-white/80 flex items-center justify-center shadow-sm">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <div className="w-10 h-10 rounded-full border-2 border-sky-600/25 border-t-sky-600 animate-spin" />
          <span className="text-xs font-mono tracking-wider uppercase">
            Initializing 3D Neural Core...
          </span>
        </div>
      </div>
    ),
  }
);

const highlights = [
  { value: "100%", label: "Eval Success (110 Cases)", accent: "text-sky-600" },
  { value: "0.9503", label: "Hybrid RAG MRR@10", accent: "text-emerald-600" },
  { value: "<500ms", label: "NLI Guardrail Latency", accent: "text-indigo-600" },
  { value: "40%", label: "Faster SQL & ETL", accent: "text-violet-600" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-neural-grid pt-28 pb-16"
    >
      {/* Rich daylight radial aurora lighting */}
      <div className="absolute -top-24 right-0 w-[620px] h-[620px] bg-sky-200/45 rounded-full blur-[140px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-[500px] h-[500px] bg-indigo-200/40 rounded-full blur-[130px] -z-10 pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-6">
          {/* Status + Role Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-sky-200 mb-7 shadow-[0_6px_24px_rgba(2,132,199,0.1)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-mono tracking-widest uppercase text-sky-700 font-semibold">
              Gen AI Engineer
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-[11px] text-slate-600 font-medium">
              Pune, India · Open to Relocate
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.08] tracking-tight text-slate-900 mb-5"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient-neural">Aniket Tayade</span>.
            <span className="block mt-2 text-2xl sm:text-3xl xl:text-4xl font-bold text-slate-700">
              Building Agentic AI, Hybrid RAG, Guardrails &amp; Federated ML.
            </span>
          </motion.h1>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-8"
          >
            Junior Data Scientist with 1 year of industrial experience specializing
            in Machine Learning and Computer Vision. Built 5 AI/ML applications
            covering <span className="text-slate-900 font-semibold">LangGraph &amp; MCP</span>{" "}
            agentic systems, evaluation-driven{" "}
            <span className="text-slate-900 font-semibold">Hybrid RAG</span>,
            real-time <span className="text-slate-900 font-semibold">NLI guardrails</span>,
            and <span className="text-slate-900 font-semibold">federated learning</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex flex-wrap items-center gap-3.5 mb-10"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-600 text-white font-bold text-sm tracking-wide hover:brightness-110 transition-all shadow-[0_12px_30px_-8px_rgba(2,132,199,0.45)]"
            >
              <Sparkles size={16} />
              Explore AI Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-semibold text-sm hover:border-sky-400 hover:text-sky-700 shadow-sm transition-all"
            >
              <Terminal size={15} className="text-sky-600" />
              Contact Me
            </a>

            <a
              href="/Gen%20AI%20Engineer%20Resume.txt"
              target="_blank"
              download="Gen AI Engineer Resume.txt"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 font-medium text-sm hover:border-emerald-400 hover:text-emerald-700 hover:bg-emerald-50/70 transition-all"
            >
              <FileDown size={15} />
              Resume
            </a>
          </motion.div>

          {/* Telemetry Benchmarks Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl p-3.5 bg-white/85 border border-slate-200/90 backdrop-blur-md shadow-sm"
              >
                <p className={`text-xl font-extrabold font-mono ${item.accent}`}>
                  {item.value}
                </p>
                <p className="text-[11px] text-slate-600 mt-0.5 leading-tight">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Interactive 3D Viewport */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <NeuralCore3D />
        </motion.div>
      </div>
    </section>
  );
}
