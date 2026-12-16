"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  Layers,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";

interface ProjectItem {
  rank: string;
  matchLabel: string;
  category: "agentic-rag" | "safety-eval" | "research-doc";
  categoryLabel: string;
  title: string;
  benchmark: string;
  description: string;
  skills: string[];
  github: string;
  live: string;
  accent: string;
  badgeClass: string;
}

// Ordered from highest matching to lowest matching for AI/ML Engineer
const projects: ProjectItem[] = [
  {
    rank: "01",
    matchLabel: "Highest Match · Agentic + RAG + Eval",
    category: "agentic-rag",
    categoryLabel: "Agentic & RAG",
    title:
      "HireMatch AI — Agentic Resume-to-Job Matching & Recruitment Intelligence Platform",
    benchmark: "100% Pass Rate · 0.9616 F1 · 110 Cases",
    description:
      "Engineered a production-grade, agentic recruitment intelligence platform featuring a 13-node LangGraph workflow and standalone MCP server. Built semantic resume-to-JD matching using all-MiniLM-L6-v2 embeddings in pgvector (HNSW) and ms-marco-MiniLM-L-6-v2 Cross-Encoder reranking, paired with deterministic weighted scoring, automated skill-gap analysis, and factual resume rewriting. Achieved a 100% pass rate, 0.9616 skill-extraction F1, and zero unsupported claims across a 110-case reproducible evaluation benchmark.",
    skills: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Model Context Protocol (MCP)",
      "SentenceTransformers",
      "Cross-Encoder Reranking",
      "PostgreSQL + pgvector",
      "Semantic Search",
      "Next.js 15",
      "TypeScript",
      "MLflow",
      "Docker",
      "Pytest",
    ],
    github: "https://github.com/tayade-aniket/hire-match-ai",
    live: "",
    accent: "#0284c7",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
  },
  {
    rank: "02",
    matchLabel: "Core Match · Evaluation-Driven RAG",
    category: "agentic-rag",
    categoryLabel: "Agentic & RAG",
    title:
      "DocuMind AI — Evaluation-Driven Document Intelligence & Hybrid RAG Platform",
    benchmark: "0.9503 MRR@10 · 0.9042 Faithfulness · 95% Refusal",
    description:
      "Architected an end-to-end, evaluation-driven RAG platform combining BM25Okapi lexical search, BAAI/bge-small-en-v1.5 dense embeddings in pgvector, Reciprocal Rank Fusion (k=60), and ms-marco-MiniLM-L-6-v2 Cross-Encoder reranking. Implemented SSE streaming with inline citation verification, prompt-injection defenses, calibrated abstention, and Prometheus/Grafana observability. Benchmarked across 8 ablation experiments on 120 queries, lifting MRR@10 to 0.9503, faithfulness to 0.9042, and unanswerable query refusal accuracy to 95%.",
    skills: [
      "Python",
      "FastAPI",
      "RAG",
      "Hybrid Search (BM25 + Dense)",
      "Reciprocal Rank Fusion (RRF)",
      "Cross-Encoder Reranking",
      "SentenceTransformers (BGE)",
      "PostgreSQL + pgvector",
      "Prompt Injection Guardrails",
      "React",
      "TypeScript",
      "Prometheus & Grafana",
      "Docker",
    ],
    github: "https://github.com/tayadeaniket/docu_mind_ai",
    live: "",
    accent: "#059669",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    rank: "03",
    matchLabel: "Strong Match · Cloud Enterprise RAG",
    category: "agentic-rag",
    categoryLabel: "Agentic & RAG",
    title: "Enterprise RAG & AI Knowledge Assistant",
    benchmark: "+21.7% MRR@10 · +16.6% Recall@5 · 100% Citation",
    description:
      "Engineered a multi-tenant enterprise knowledge assistant powered by FastAPI, Next.js 15, PostgreSQL/pgvector, and AWS (Bedrock Claude 3/Titan, S3, SQS, Lambda, CDK). Implemented hybrid dense-sparse retrieval with Reciprocal Rank Fusion, Cross-Encoder reranking, SQL row-level RBAC isolation, XML-bounded prompt-injection defenses, and automated citation validation. Improved MRR@10 by 21.7% and Recall@5 by 16.6% over dense baselines while achieving 100% citation precision and 100% abstention accuracy.",
    skills: [
      "Python",
      "FastAPI",
      "RAG",
      "Hybrid Search (RRF)",
      "Cross-Encoder Reranking",
      "PostgreSQL + pgvector",
      "AWS Bedrock",
      "AWS CDK / Lambda / S3 / SQS",
      "Multi-Tenant RBAC",
      "Prompt Injection Defense",
      "Next.js 15",
      "TypeScript",
      "Docker",
    ],
    github: "https://github.com/tayade-aniket/enterprise-rag-assistant",
    live: "",
    accent: "#4f46e5",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    rank: "04",
    matchLabel: "High Match · AI Safety & NLI",
    category: "safety-eval",
    categoryLabel: "Safety & Guardrails",
    title: "Corporate Document Hallucination & Compliance Guardrail System",
    benchmark: "<500ms Overhead · DeBERTa-v3 NLI · GDPR/MNPI",
    description:
      "Built a real-time pre- and post-generation AI guardrail layer that validates LLM responses against authoritative corporate policies with under 500ms latency overhead. Designed a multi-stage verification pipeline combining PII/topic pre-filtering, atomic claim extraction, ChromaDB HNSW retrieval, DeBERTa-v3 NLI entailment scoring, and GDPR/MNPI compliance checks with risk-based routing (pass, warn, escalate, block), a Streamlit audit dashboard, and human-reviewer feedback loops.",
    skills: [
      "Python",
      "FastAPI",
      "Natural Language Inference (DeBERTa-v3)",
      "AI Guardrails & Safety",
      "Hallucination Detection",
      "RAG",
      "ChromaDB",
      "LLM Evaluation",
      "PII & Compliance Detection (GDPR/MNPI)",
      "Streamlit",
      "SQLite",
      "Docker",
    ],
    github: "https://github.com/tayade-aniket/llm-hallucination-guardrail",
    live: "",
    accent: "#7c3aed",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    rank: "05",
    matchLabel: "Research Match · Federated & Edge AI",
    category: "research-doc",
    categoryLabel: "Research & Document AI",
    title:
      "Niva — Privacy-First AI Document Workspace & Federated Personalization Research",
    benchmark: "FedAvg / FedProx · 9 Providers · ExecuTorch LoRA",
    description:
      "Developed a privacy-first AI document workspace and on-device personalization research suite combining local extractive RAG, consent-gated routing across 9 local/cloud LLM providers, live citation scrubbing, and ES256 Web3Auth session authentication. Engineered a reproducible Python evaluation framework simulating FedAvg and FedProx federated learning against local baselines with bootstrap confidence intervals, fail-closed holdout quality gates, and an experimental Android ExecuTorch on-device training runner.",
    skills: [
      "Python",
      "Federated Learning (FedAvg / FedProx)",
      "On-Device LoRA / ExecuTorch",
      "RAG",
      "LLM Routing & Guardrails",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Web3Auth (JWKS)",
      "Evaluation & Quality Gates",
    ],
    github: "https://github.com/tayade-aniket/niva-ai",
    live: "",
    accent: "#d97706",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    rank: "06",
    matchLabel: "Applied AI · Document OCR & HITL",
    category: "research-doc",
    categoryLabel: "Research & Document AI",
    title:
      "Invoice Review — Automated Multilingual Document Extraction & Finance Compliance System",
    benchmark: "Multilingual OCR · Rule Audit · HITL Workflow",
    description:
      "Built an end-to-end automated invoice and receipt processing workflow designed to extract, validate, and audit multilingual financial documents. Integrated Azure AI document extraction with deterministic financial compliance rules, SQLite persistence, and an interactive human-in-the-loop review interface to streamline exception handling and accelerate accounts-payable verification.",
    skills: [
      "Python",
      "Azure Document Intelligence (OCR)",
      "Document Extraction",
      "Rule-Based Validation",
      "SQLite",
      "REST APIs",
      "TypeScript",
      "Human-in-the-Loop Workflows",
      "uv",
      "pnpm",
    ],
    github: "https://github.com/tayade-aniket/invoice-review",
    live: "",
    accent: "#0ea5e9",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
  },
];

const filters = [
  { id: "all", label: "All Projects (6)" },
  { id: "agentic-rag", label: "Agentic & RAG (3)" },
  { id: "safety-eval", label: "Guardrails & Safety (1)" },
  { id: "research-doc", label: "Edge & Document AI (2)" },
] as const;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header + Filter bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-sky-600 font-semibold mb-3"
            >
              <Layers size={14} />
              <span>Selected Systems · Ranked by AI/ML Role Alignment</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900"
            >
              Flagship <span className="text-gradient-neural">AI/ML Projects.</span>
            </motion.h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-[0_8px_20px_-6px_rgba(2,132,199,0.4)]"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-sky-300 hover:text-slate-900 shadow-2xs"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((proj, idx) => (
            <motion.article
              key={proj.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative rounded-3xl glass-panel glass-card-hover flex flex-col overflow-hidden"
            >
              {/* Top luminous bar */}
              <div
                className="h-1 w-full transition-all duration-300 opacity-85 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, ${proj.accent}, transparent)`,
                }}
              />

              <div className="p-6 flex flex-col flex-1 gap-4">
                {/* Rank + Category */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-slate-500">
                    #{proj.rank} · {proj.matchLabel}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border font-semibold ${proj.badgeClass}`}
                  >
                    {proj.categoryLabel}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-sky-700 transition-colors">
                  {proj.title}
                </h3>

                {/* Benchmark Pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-mono text-emerald-700 font-semibold w-fit">
                  <Sparkles size={12} className="text-emerald-600 shrink-0" />
                  <span>{proj.benchmark}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-4">
                  {proj.description}
                </p>

                {/* Skills Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.skills.slice(0, 6).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-slate-100 border border-slate-200 text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                  {proj.skills.length > 6 && (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer font-semibold"
                    >
                      +{proj.skills.length - 6} more
                    </button>
                  )}
                </div>

                {/* Bottom Action Row */}
                <div className="mt-auto pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-900 text-xs font-semibold text-white transition-all shadow-2xs"
                    >
                      <Code2 size={14} className="text-sky-300" />
                      GitHub
                      <ArrowUpRight size={12} className="text-slate-300" />
                    </a>

                    {proj.live ? (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white text-xs font-bold hover:brightness-110 transition-all"
                      >
                        <ExternalLink size={13} />
                        Live
                      </a>
                    ) : (
                      <span
                        title="Live deployment URL not yet published"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-[11px] font-mono text-slate-500"
                      >
                        <Clock size={12} />
                        Live Soon
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-sky-700 hover:text-sky-900 transition-colors cursor-pointer"
                  >
                    <Maximize2 size={12} />
                    Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Deep-Dive Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-[0_30px_90px_rgba(15,23,42,0.25)] overflow-hidden"
            >
              <div
                className="h-1.5 w-full"
                style={{ background: selectedProject.accent }}
              />
              <div className="p-6 sm:p-8 space-y-5 max-h-[85vh] overflow-y-auto">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono text-slate-500">
                        #{selectedProject.rank} · {selectedProject.matchLabel}
                      </span>
                      <span
                        className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border font-semibold ${selectedProject.badgeClass}`}
                      >
                        {selectedProject.categoryLabel}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono font-semibold text-emerald-700">
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  {selectedProject.benchmark}
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">
                    Architecture &amp; Results
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2.5">
                    Complete Tech Stack ({selectedProject.skills.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-100 border border-slate-200 text-slate-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold text-sm hover:brightness-110 transition-all shadow-sm"
                  >
                    <Code2 size={16} />
                    View GitHub Repository
                    <ArrowUpRight size={14} />
                  </a>

                  {selectedProject.live ? (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-sm hover:bg-emerald-100 transition-all"
                    >
                      <ExternalLink size={15} />
                      Open Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono text-slate-500">
                      <Clock size={14} />
                      Live Deployment Link: Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
