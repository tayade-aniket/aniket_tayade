"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, FileDown, Layers, ShieldCheck, Workflow } from "lucide-react";

const blueprints = [
  {
    id: "agentic",
    tab: "01. Agentic & MCP",
    icon: Workflow,
    accent: "text-sky-600",
    border: "border-sky-200",
    badge: "LangGraph · MCP · Cross-Encoder",
    headline: "13-Node Agentic Orchestration with Zero False Assertions",
    summary:
      "End-to-end agentic systems built with a 13-node LangGraph workflow and a dedicated MCP system to analyze job applicant CVs—identifying skill shortfalls and automatically re-drafting them without introducing new information, matched via pgvector (HNSW) and cross-encoder (ms-marco-MiniLM-L-6-v2).",
    metrics: [
      { k: "Graph Topology", v: "13-Node LangGraph + MCP" },
      { k: "Eval Success", v: "100% · 110 Test Cases" },
      { k: "Factual Integrity", v: "Zero False Assertions" },
    ],
  },
  {
    id: "rag",
    tab: "02. Hybrid RAG",
    icon: Layers,
    accent: "text-emerald-600",
    border: "border-emerald-200",
    badge: "BM25Okapi + pgvector · RRF · Cross-Encoder",
    headline: "Ablation-Tested Retrieval with Verified Source Citations",
    summary:
      "Hybrid RAG pipelines combining BM25Okapi lexical search, BAAI/bge-small-en-v1.5 dense embeddings in pgvector, Reciprocal Rank Fusion (k=60), and cross-encoder reranking. Responses stream over Server-Sent Events (SSE) with on-the-fly source verification, prompt injection defences, and ablation studies.",
    metrics: [
      { k: "Ranking Quality", v: "0.9503 MRR@10 (+21.7% Lift)" },
      { k: "Faithfulness", v: "0.9042 (120-Query Ablation)" },
      { k: "Refusal Accuracy", v: "95%–100% Unanswerable" },
    ],
  },
  {
    id: "safety",
    tab: "03. Guardrails & FedML",
    icon: ShieldCheck,
    accent: "text-indigo-600",
    border: "border-indigo-200",
    badge: "DeBERTa-v3 NLI · RBAC · FedAvg / FedProx",
    headline: "Sub-500ms Guardrails & Privacy-First Federated ML",
    summary:
      "Real-time guardrails that remove sensitive personal and corporate information pre-generation, verify individual statements against ChromaDB (HNSW) using DeBERTa-v3 NLI, and support GDPR/MNPI auditing—paired with multi-tenant SQL RBAC, XML-constrained prompt injection defence, and FedAvg/FedProx + ExecuTorch LoRA.",
    metrics: [
      { k: "Guardrail Latency", v: "<500ms Real-Time Check" },
      { k: "Privacy Stack", v: "FedAvg / FedProx + ExecuTorch" },
      { k: "Observability", v: "MLflow · Prometheus · Grafana" },
    ],
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState(blueprints[0].id);
  const current = blueprints.find((b) => b.id === activeTab) ?? blueprints[0];
  const Icon = current.icon;

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-sky-600 font-semibold mb-3">
            <Cpu size={14} />
            <span>About Me · Gen AI Engineer</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Building AI Systems That{" "}
            <span className="text-gradient-neural">Hold Up in Production.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Bio Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              I&apos;m a <span className="text-slate-900 font-semibold">Junior Data Scientist &amp; Gen AI Engineer</span>{" "}
              with a year&apos;s industrial experience specializing in Machine Learning and
              Computer Vision. Starting from teaching web development (React, Next.js,
              TypeScript) and tutoring Python &amp; FastAPI backend services, to building
              ETL processes and PyTorch computer vision models in industry, I have
              developed 5 AI/ML applications spanning{" "}
              <span className="text-sky-700 font-semibold">
                LLMs, agentic systems, guardrails, and federated learning
              </span>.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Currently studying for an{" "}
              <span className="text-slate-800 font-medium">M.Sc. in Computer Science</span>{" "}
              (9.07/10 CGPA) alongside publishing peer-reviewed research in IJARPR,
              I focus on evaluated, auditable AI systems—conducting retrieval ablation
              studies with MRR@10 and Recall@5, verifying factual statements with
              DeBERTa-v3 NLI, enforcing prompt injection defences and per-row SQL RBAC,
              and tracking experiments in MLflow, Prometheus, and Grafana.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Outside of building RAG and agentic pipelines, I explore federated
              learning (FedAvg, FedProx), QLoRA/PEFT, and on-device personalization
              with ExecuTorch—turning hypotheses into reproducible benchmarks,
              and occasionally into yet another directory named{" "}
              <code className="px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-700 font-mono text-sm">
                eval_ablation_v4
              </code>.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a
                href="/Gen%20AI%20Engineer%20Resume.txt"
                target="_blank"
                download="Gen AI Engineer Resume.txt"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold text-sm hover:brightness-110 transition-all shadow-[0_10px_25px_-6px_rgba(2,132,199,0.4)]"
              >
                <FileDown size={17} />
                Download Full Resume
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold hover:border-sky-400 hover:text-sky-700 shadow-sm transition-colors"
              >
                Inspect 6 Flagship Systems →
              </a>
            </div>
          </motion.div>

          {/* Right Interactive Engineering Blueprint Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 rounded-3xl glass-panel p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Engineering Blueprint
              </span>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                Gen AI &amp; ML Stack
              </span>
            </div>

            {/* Interactive Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {blueprints.map((bp) => {
                const active = bp.id === activeTab;
                return (
                  <button
                    key={bp.id}
                    type="button"
                    onClick={() => setActiveTab(bp.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-sky-600 text-white border border-sky-600 shadow-sm"
                        : "bg-slate-100/80 text-slate-600 border border-slate-200 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {bp.tab}
                  </button>
                );
              })}
            </div>

            {/* Active Blueprint Content */}
            <div
              key={current.id}
              className={`rounded-2xl bg-slate-50/90 border ${current.border} p-5 space-y-4`}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                    <Icon size={18} className={current.accent} />
                  </div>
                  <span className="text-xs font-mono text-slate-600">
                    {current.badge}
                  </span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 leading-snug">
                {current.headline}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {current.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {current.metrics.map((m) => (
                  <div
                    key={m.k}
                    className="rounded-xl bg-white border border-slate-200/90 p-3 shadow-2xs"
                  >
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                      {m.k}
                    </p>
                    <p className={`text-xs font-bold mt-1 ${current.accent}`}>
                      {m.v}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
