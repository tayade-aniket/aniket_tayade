"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Database, ShieldAlert, Server, Sparkles, type LucideIcon } from "lucide-react";

interface SkillItem {
  name: string;
  level: number;
  tag: string;
}

interface SkillDomain {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: string;
  barClass: string;
  badgeClass: string;
  skills: SkillItem[];
}

const coreLanguages = [
  { name: "Python", note: "Primary · AI/ML & APIs" },
  { name: "SQL", note: "ETL, RBAC & pgvector" },
  { name: "TypeScript", note: "Next.js 15/16 & UI" },
  { name: "JavaScript", note: "Web & Frontend" },
  { name: "Bash", note: "Scripting & CI/CD" },
];

const domains: SkillDomain[] = [
  {
    id: "agentic",
    title: "LLMs & NLP",
    subtitle: "Agentic workflows, MCP, AWS Bedrock, RAG & prompt injection defence",
    icon: BrainCircuit,
    accent: "text-sky-600",
    barClass: "from-sky-500 to-blue-600",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    skills: [
      { name: "LangGraph & LangChain", level: 94, tag: "13-Node Graph" },
      { name: "Model Context Protocol (MCP)", level: 92, tag: "Dedicated Server" },
      { name: "AWS Bedrock (Claude 3, Titan)", level: 90, tag: "Multi-Tenant" },
      { name: "Retrieval Augmented Generation (RAG)", level: 94, tag: "Hybrid & Private" },
      { name: "SentenceTransformers (BGE)", level: 92, tag: "Dense Vectors" },
      { name: "Prompt Injection Defence", level: 91, tag: "XML Constrained" },
    ],
  },
  {
    id: "rag",
    title: "Retrieval & Vector Search",
    subtitle: "Hybrid BM25 + dense search, RRF fusion & cross-encoder re-ranking",
    icon: Database,
    accent: "text-emerald-600",
    barClass: "from-emerald-500 to-teal-600",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    skills: [
      { name: "Hybrid Search (BM25 & Dense)", level: 95, tag: "MRR@10 0.9503" },
      { name: "Reciprocal Rank Fusion (RRF)", level: 93, tag: "k=60 Fusion" },
      { name: "Cross-Encoder Re-Ranking", level: 92, tag: "ms-marco-MiniLM" },
      { name: "pgvector (HNSW Index)", level: 91, tag: "PostgreSQL" },
      { name: "ChromaDB (HNSW Index)", level: 89, tag: "Guardrail Store" },
    ],
  },
  {
    id: "eval",
    title: "Guardrails & Evaluation",
    subtitle: "Real-time NLI verification, ablations & compliance auditing",
    icon: ShieldAlert,
    accent: "text-purple-600",
    barClass: "from-purple-500 to-indigo-600",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200",
    skills: [
      { name: "DeBERTa-v3 NLI Verification", level: 92, tag: "<500ms Latency" },
      { name: "PII & MNPI Sanitization", level: 88, tag: "GDPR Compliance" },
      { name: "Ablation Studies & Evaluation", level: 94, tag: "8 Runs · 120 Qs" },
      { name: "Source Verification & Refusal", level: 93, tag: "95%–100% Acc." },
      { name: "Automated QA Checks", level: 89, tag: "FedML Gating" },
    ],
  },
  {
    id: "ml-edge",
    title: "ML, Deep Learning & CV",
    subtitle: "PyTorch, computer vision, federated learning & QLoRA/PEFT",
    icon: Cpu,
    accent: "text-amber-600",
    barClass: "from-amber-500 to-orange-600",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    skills: [
      { name: "PyTorch & HuggingFace", level: 91, tag: "Deep Learning" },
      { name: "Scikit-Learn & XGBoost", level: 90, tag: "Supervised ML" },
      { name: "Computer Vision (YOLO, OpenCV)", level: 89, tag: "Detection & Seg." },
      { name: "Federated Learning (FedAvg, FedProx)", level: 87, tag: "IJARPR 2026" },
      { name: "QLoRA / PEFT & ExecuTorch LoRA", level: 86, tag: "Android Edge" },
    ],
  },
  {
    id: "mlops",
    title: "Deployment & MLOps",
    subtitle: "FastAPI, Docker, AWS cloud infra, observability & testing",
    icon: Server,
    accent: "text-indigo-600",
    barClass: "from-indigo-500 to-sky-500",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    skills: [
      { name: "FastAPI (SSE) & PostgreSQL", level: 95, tag: "Backend & DB" },
      { name: "AWS (CDK, Lambda, S3, SQS)", level: 86, tag: "Cloud Infra" },
      { name: "Docker, CI/CD & Git", level: 90, tag: "Reproducible" },
      { name: "MLflow & Pytest", level: 90, tag: "Tracking & QA" },
      { name: "Prometheus & Grafana", level: 85, tag: "Observability" },
      { name: "Next.js 15/16, React & PowerBI", level: 89, tag: "UI & Dashboards" },
    ],
  },
];

export default function Skills() {
  const [selectedDomain, setSelectedDomain] = useState<string>("all");

  const visibleDomains =
    selectedDomain === "all"
      ? domains
      : domains.filter((d) => d.id === selectedDomain);

  return (
    <section id="skills" className="relative py-24 overflow-hidden bg-dot-matrix">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-emerald-600 font-semibold mb-3"
            >
              <Sparkles size={14} />
              <span>Gen AI &amp; ML Engineering Stack</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900"
            >
              Skills &amp; <span className="text-gradient-neural">Technologies.</span>
            </motion.h2>
          </div>

          {/* Domain Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedDomain("all")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedDomain === "all"
                  ? "bg-gradient-to-r from-sky-600 to-emerald-600 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:text-slate-900 hover:border-sky-300 shadow-2xs"
              }`}
            >
              All Domains
            </button>
            {domains.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDomain(d.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedDomain === d.id
                    ? "bg-gradient-to-r from-sky-600 to-emerald-600 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:text-slate-900 hover:border-sky-300 shadow-2xs"
                }`}
              >
                {d.title}
              </button>
            ))}
          </div>
        </div>

        {/* Core Languages Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 rounded-2xl glass-panel p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
            Core Languages
          </span>
          <div className="flex flex-wrap gap-2.5">
            {coreLanguages.map((lang) => (
              <div
                key={lang.name}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90"
              >
                <span className="text-xs font-bold text-slate-900">
                  {lang.name}
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  {lang.note}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bento Domain Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleDomains.length === 1
              ? "lg:grid-cols-1 max-w-3xl"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleDomains.map((domain, di) => {
            const Icon = domain.icon;
            return (
              <motion.div
                key={domain.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: di * 0.06 }}
                className="rounded-3xl glass-panel glass-card-hover p-6 flex flex-col gap-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                      <Icon size={20} className={domain.accent} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {domain.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-snug mt-0.5">
                        {domain.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {domain.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs sm:text-sm font-medium text-slate-800">
                          {skill.name}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-md border shrink-0 font-semibold ${domain.badgeClass}`}
                        >
                          {skill.tag}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200/80 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.85,
                            delay: di * 0.05 + si * 0.04,
                            ease: "easeOut",
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${domain.barClass}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
