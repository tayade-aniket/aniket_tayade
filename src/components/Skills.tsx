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
  { name: "TypeScript", note: "Next.js & Full-Stack" },
  { name: "SQL", note: "ETL, RBAC & pgvector" },
  { name: "JavaScript", note: "Web & Node.js" },
  { name: "Bash", note: "Automation & CI/CD" },
];

const domains: SkillDomain[] = [
  {
    id: "agentic",
    title: "Agentic AI & LLMs",
    subtitle: "Stateful multi-agent graphs, MCP servers, Bedrock & PEFT fine-tuning",
    icon: BrainCircuit,
    accent: "text-sky-600",
    barClass: "from-sky-500 to-blue-600",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    skills: [
      { name: "LangGraph & Stateful Workflows", level: 94, tag: "13-Node Agents" },
      { name: "Model Context Protocol (MCP)", level: 92, tag: "Tool Servers" },
      { name: "AWS Bedrock (Claude 3 / Titan) & Routing", level: 90, tag: "9 Providers" },
      { name: "LangChain & Prompt Defense", level: 91, tag: "XML Guarded" },
      { name: "QLoRA / PEFT Fine-Tuning", level: 88, tag: "Personalization" },
    ],
  },
  {
    id: "rag",
    title: "Hybrid RAG & Vector Search",
    subtitle: "High-precision retrieval, fusion ranking & semantic reranking",
    icon: Database,
    accent: "text-emerald-600",
    barClass: "from-emerald-500 to-teal-600",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    skills: [
      { name: "Hybrid Search (BM25 + Dense)", level: 95, tag: "MRR@10 0.9503" },
      { name: "Reciprocal Rank Fusion (RRF)", level: 93, tag: "k=60 Fusion" },
      { name: "Cross-Encoder Reranking", level: 92, tag: "ms-marco-MiniLM" },
      { name: "PostgreSQL + pgvector (HNSW)", level: 91, tag: "Vector Indexing" },
      { name: "SentenceTransformers (BGE / MiniLM)", level: 92, tag: "Embeddings" },
      { name: "ChromaDB & Semantic Search", level: 89, tag: "HNSW Retrieval" },
    ],
  },
  {
    id: "eval",
    title: "AI Guardrails & Evaluation",
    subtitle: "Faithfulness, NLI entailment, safety & ablation benchmarking",
    icon: ShieldAlert,
    accent: "text-purple-600",
    barClass: "from-purple-500 to-indigo-600",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200",
    skills: [
      { name: "Hallucination & NLI (DeBERTa-v3)", level: 92, tag: "<500ms Overhead" },
      { name: "Prompt Injection Defense", level: 91, tag: "XML / Guardrails" },
      { name: "LLM Evaluation & Ablations", level: 94, tag: "Quality Gates" },
      { name: "Calibrated Abstention & Citations", level: 93, tag: "100% Precision" },
      { name: "PII & Compliance (GDPR / MNPI)", level: 88, tag: "Risk Routing" },
    ],
  },
  {
    id: "ml-edge",
    title: "ML, Edge & Vision",
    subtitle: "Model training, federated learning, on-device LoRA, ONNX & CV",
    icon: Cpu,
    accent: "text-amber-600",
    barClass: "from-amber-500 to-orange-600",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    skills: [
      { name: "PyTorch & Hugging Face", level: 91, tag: "Fine-Tuning" },
      { name: "Federated Learning (FedAvg / FedProx)", level: 87, tag: "IJARPR 2026" },
      { name: "ExecuTorch LoRA & ONNX Runtime", level: 85, tag: "Edge AI" },
      { name: "YOLO, OpenCV & Azure OCR", level: 89, tag: "Computer Vision" },
      { name: "Scikit-Learn & XGBoost", level: 90, tag: "Classical ML" },
    ],
  },
  {
    id: "mlops",
    title: "Backend, Cloud & MLOps",
    subtitle: "Production APIs, observability, cloud infra & modern AI UIs",
    icon: Server,
    accent: "text-indigo-600",
    barClass: "from-indigo-500 to-sky-500",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    skills: [
      { name: "FastAPI (SSE) & Async APIs", level: 95, tag: "Streaming" },
      { name: "AWS (CDK, Lambda, S3, SQS)", level: 86, tag: "Cloud Infra" },
      { name: "Docker, MLflow, Pytest & CI/CD", level: 90, tag: "uv · GitHub Actions" },
      { name: "Prometheus & Grafana", level: 85, tag: "Observability" },
      { name: "Next.js 15/16, React 19, TypeScript", level: 89, tag: "AI Interfaces" },
      { name: "PostgreSQL, Drizzle ORM & Power BI", level: 88, tag: "Data & BI" },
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
              <span>AI/ML Engineering Stack</span>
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
