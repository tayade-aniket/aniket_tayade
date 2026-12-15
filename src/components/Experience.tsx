"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, Cpu, GraduationCap } from "lucide-react";

const experiences = [
  {
    title: "Jr. Data Scientist",
    company: "NextHike IT Solutions",
    date: "2025 – 2026",
    icon: Cpu,
    accent: "text-sky-600",
    glow: "border-sky-200",
    tags: ["PyTorch", "Computer Vision", "MLflow", "Docker", "Model Optimization"],
    points: [
      "Developed computer vision models for object detection and image segmentation using PyTorch.",
      "Built reproducible MLOps workflows using MLflow and Docker for experiment tracking and model versioning.",
      "Optimized model training workflows and pipeline efficiency via preprocessing and systematic hyperparameter tuning.",
      "Collaborated with product teams to translate business requirements into measurable, data-driven ML solutions.",
    ],
  },
  {
    title: "Python Instructor",
    company: "Vision Computer Academy",
    date: "2023 – 2025",
    icon: GraduationCap,
    accent: "text-emerald-600",
    glow: "border-emerald-200",
    tags: ["Python", "FastAPI", "Django", "Git", "CI/CD"],
    points: [
      "Delivered structured training in Python programming and backend development to 400+ students from fundamentals to production patterns.",
      "Built and demonstrated RESTful APIs using Django and FastAPI as hands-on engineering modules.",
      "Mentored developers on Git version control, debugging, clean architecture, and code optimization.",
      "Introduced practical CI/CD automation workflows using GitHub Actions and Jenkins.",
    ],
  },
  {
    title: "Front-End Web Developer",
    company: "Freelance & Independent Projects",
    date: "2022 – 2023",
    icon: Code2,
    accent: "text-indigo-600",
    glow: "border-indigo-200",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    points: [
      "Engineered responsive, high-performance web applications using React, Next.js, and modern Tailwind CSS.",
      "Developed reusable UI component libraries and integrated RESTful APIs for real-time data workflows.",
      "Optimized client-side rendering, Core Web Vitals, and asset delivery for fast load times and accessibility.",
      "Translated Figma designs and product wireframes into clean, production-ready interfaces.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="work" className="relative py-24 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-indigo-600 font-semibold mb-3">
            <Briefcase size={14} />
            <span>Career Trajectory</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Work <span className="text-gradient-neural">Experience.</span>
          </h2>
        </motion.div>

        {/* Custom Modern Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-8">
          {/* Luminous vertical spine */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-sky-500 via-emerald-500 to-indigo-400/50"
          />

          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={`${exp.company}-${exp.title}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Node on spine */}
                <div className="absolute -left-[25px] sm:-left-[34px] top-6 w-5 h-5 rounded-full bg-white border-2 border-sky-500 flex items-center justify-center shadow-[0_0_14px_rgba(14,165,233,0.4)]">
                  <span className="w-2 h-2 rounded-full bg-sky-500" />
                </div>

                <div
                  className={`rounded-3xl glass-panel glass-card-hover p-6 sm:p-7 border ${exp.glow}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                        <Icon size={20} className={exp.accent} />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                          {exp.title}
                        </h3>
                        <p className={`text-sm font-semibold ${exp.accent}`}>
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700 font-medium w-fit">
                      {exp.date}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {exp.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-slate-100 border border-slate-200 text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
