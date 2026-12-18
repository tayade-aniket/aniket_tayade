"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, GraduationCap, MapPin, Sparkles } from "lucide-react";

const education = [
  {
    degree: "M.Sc. Computer Science (In Progress)",
    institution: "MAEER’s MIT Arts, Commerce and Science College",
    period: "Jul 2025 – May 2027",
    location: "Pune, India",
    score: "CGPA: 9.07 / 10",
    accent: "text-sky-600",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
  },
  {
    degree: "B.Voc. Software Development",
    institution: "Sant Gadge Baba Amravati University",
    period: "Jun 2016 – May 2019",
    location: "Amravati, India",
    score: "CGPA: 7.60 / 10",
    accent: "text-indigo-600",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
];

const publications = [
  {
    title:
      "Privacy-Preserving On-Device LLM Personalisation via Federated QLoRA (Quantised Low-Rank Adaptation)",
    venue: "IJARPR",
    date: "2026",
    focus: "Federated Learning · QLoRA · On-Device Personalisation",
    accent: "text-emerald-600",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    title: "Artificial Intelligence for Fraud Detection and Market Manipulation",
    venue: "IJARPR",
    date: "Nov 2025",
    focus: "Anomaly Detection · Financial AI · Risk Modeling",
    accent: "text-violet-600",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
  },
];

const certifications = [
  {
    name: "Model Context Protocols – Advanced",
    issuer: "Anthropic",
    tag: "MCP · Agentic AI",
  },
  {
    name: "AI Fluency – Framework & Fundamentals",
    issuer: "Anthropic",
    tag: "AI Fundamentals",
  },
  {
    name: "Generative AI Studio",
    issuer: "Google Cloud",
    tag: "GenAI · Cloud",
  },
  {
    name: "Post Graduate Programme – Data Science & AI",
    issuer: "Digicrome Academy",
    tag: "Data Science & AI",
  },
  {
    name: "UI Full Stack Web Development – React",
    issuer: "NareeshIT",
    tag: "React · Full Stack",
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className="relative py-24 overflow-hidden bg-dot-matrix">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-emerald-600 font-semibold mb-3">
            <GraduationCap size={14} />
            <span>Academic Foundation &amp; Research</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Education, Publications &amp;{" "}
            <span className="text-gradient-neural">Certifications.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 rounded-3xl glass-panel p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center">
                  <GraduationCap size={18} className="text-sky-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Education</h3>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                2 Degrees
              </span>
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border font-semibold ${edu.badgeClass}`}
                    >
                      {edu.score}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {edu.period}
                    </span>
                  </div>

                  <h4 className={`text-base font-bold text-slate-900`}>
                    {edu.degree}
                  </h4>

                  <p className={`text-sm font-semibold ${edu.accent}`}>
                    {edu.institution}
                  </p>

                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                    <MapPin size={12} className="text-slate-400" />
                    {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Publications Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 rounded-3xl glass-panel p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  <BookOpen size={18} className="text-emerald-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Research Publications
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                IJARPR
              </span>
            </div>

            <div className="space-y-4">
              {publications.map((pub) => (
                <div
                  key={pub.title}
                  className="rounded-2xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border font-semibold ${pub.badgeClass}`}
                    >
                      {pub.venue} · {pub.date}
                    </span>
                    <Sparkles size={13} className={pub.accent} />
                  </div>

                  <h4 className="text-base font-bold text-slate-900 leading-snug">
                    {pub.title}
                  </h4>

                  <p className="text-xs font-mono text-slate-600">{pub.focus}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Full-Width Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-12 rounded-3xl glass-panel p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center">
                  <Award size={18} className="text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Certifications
                  </h3>
                  <p className="text-xs text-slate-500">
                    Verified training across MCP, generative AI, data science &amp; full-stack engineering
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600">
                5 Credentials
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="rounded-2xl bg-slate-50/90 border border-slate-200/90 p-4 flex flex-col justify-between gap-2.5 hover:border-sky-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-semibold text-sky-700">
                      {cert.issuer}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                      {cert.tag}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 leading-snug">
                    {cert.name}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
