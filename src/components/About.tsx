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
    badge: "LangGraph · MCP · Deterministic Scoring",
    headline: "Stateful Multi-Node Orchestration with Zero Hallucinated Claims",
    summary:
      "I design deterministic-first agent graphs where specialized nodes handle parsing, semantic retrieval, weighted scoring, and constrained generation—backed by standalone MCP tool servers and automated pass/fail regression suites.",
    metrics: [
      { k: "Graph Topology", v: "13-Node LangGraph + MCP" },
      { k: "Eval Benchmark", v: "100% Pass · 110 Cases" },
      { k: "Extraction F1", v: "0.9616 · Zero Unsupported Claims" },
    ],
  },
  {
    id: "rag",
    tab: "02. Hybrid RAG",
    icon: Layers,
    accent: "text-emerald-600",
    border: "border-emerald-200",
    badge: "BM25 + pgvector HNSW · RRF · Cross-Encoder",
    headline: "Ablation-Tested Retrieval That Proves Every Gain with Metrics",
    summary:
      "Rather than shipping naive top-k vector lookup, I combine lexical BM25Okapi and dense BGE/MiniLM embeddings in pgvector, fuse rankings via Reciprocal Rank Fusion (k=60), rerank with Cross-Encoders, and stream verified inline citations.",
    metrics: [
      { k: "Ranking Quality", v: "0.9503 MRR@10 (+21.7% Lift)" },
      { k: "Faithfulness", v: "0.9042 Verified Citations" },
      { k: "Abstention", v: "95%–100% Refusal Accuracy" },
    ],
  },
  {
    id: "safety",
    tab: "03. Guardrails & Edge ML",
    icon: ShieldCheck,
    accent: "text-indigo-600",
    border: "border-indigo-200",
    badge: "DeBERTa-v3 NLI · RBAC · FedAvg / ExecuTorch",
    headline: "Sub-500ms Compliance Guardrails & Privacy-Preserving Intelligence",
    summary:
      "Production AI demands strict trust boundaries. I implement XML-bounded prompt-injection defenses, SQL row-level RBAC isolation, DeBERTa-v3 NLI claim verification for GDPR/MNPI compliance, and federated/on-device LoRA personalization.",
    metrics: [
      { k: "Guardrail Latency", v: "<500ms Pre & Post Verification" },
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
            <span>About Me · AI/ML Engineer</span>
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
              I&apos;m an <span className="text-slate-900 font-semibold">AI/ML Engineer</span>{" "}
              who turns ambiguous problems and messy datasets into measurable,
              production-ready intelligence. Starting from front-end web instruction
              and teaching Python &amp; FastAPI backend engineering, to shipping
              scalable ETL pipelines and PyTorch computer vision models in industry,
              my focus today is squarely on{" "}
              <span className="text-sky-700 font-semibold">
                agentic workflows, evaluation-driven RAG, and trustworthy LLM systems
              </span>.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Currently pursuing an{" "}
              <span className="text-slate-800 font-medium">M.Sc. in Computer Science</span>{" "}
              (9.07 CGPA) alongside publishing peer-reviewed research in IJARPR,
              I don&apos;t believe in demo-only AI wrappers. Every system I build is
              instrumented from day one—benchmarking retrieval ablations with MRR@10
              and Recall@5, verifying factual entailment with NLI models, enforcing
              strict prompt-injection and RBAC guardrails, and tracking experiments in
              MLflow and Prometheus.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Outside of shipping architectures, I enjoy exploring on-device training
              with ExecuTorch, federated personalization research, and turning late-night
              hypotheses into reproducible benchmarks—and occasionally into yet another
              directory named{" "}
              <code className="px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-700 font-mono text-sm">
                eval_ablation_v4
              </code>.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a
                href="/Aniket_Tayade_AI_ML_Engineer_Resume.pdf"
                target="_blank"
                download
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
                AI/ML Production Stack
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
