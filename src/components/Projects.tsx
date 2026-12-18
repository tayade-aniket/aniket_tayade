"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  ExternalLink,
  GitBranch,
  Layers,
  LayoutGrid,
  List,
  Maximize2,
  Search,
  Sparkles,
  Tag,
  Workflow,
  X,
} from "lucide-react";

interface PipelineStep {
  step: string;
  label: string;
  detail: string;
}

interface ProjectItem {
  rank: string;
  groupLabel: string;
  category: "customer-ai" | "genai-llm";
  categoryLabel: string;
  projectTitle: string;
  highlight: string;
  projectDescription: string;
  skills: string[];
  githubLink: string;
  liveLink: string;
  projectImage: string;
  accent: string;
  badgeClass: string;
  pipeline: PipelineStep[];
}

const projects: ProjectItem[] = [
  {
    rank: "01",
    groupLabel: "Core Project · RAG & Support",
    category: "customer-ai",
    categoryLabel: "Customer AI & ML",
    projectTitle: "Customer Support Intelligence System",
    highlight: "Ticket Classification · pgvector RAG · Source Citations",
    projectDescription:
      "An end-to-end AI-powered customer support application that automatically classifies incoming support tickets, retrieves relevant information from a company knowledge base, and generates context-aware responses using Retrieval-Augmented Generation (RAG). The system provides source citations for generated answers and avoids generating responses when reliable supporting information cannot be found.",
    skills: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
      "Retrieval-Augmented Generation (RAG)",
      "LLMs",
      "Sentence Transformers",
      "Semantic Search",
      "PostgreSQL",
      "pgvector",
      "FastAPI",
      "Streamlit",
      "Pytest",
      "Docker",
    ],
    githubLink: "",
    liveLink: "",
    projectImage: "/projects/customer-support-intelligence.jpg",
    accent: "#0284c7",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    pipeline: [
      {
        step: "01",
        label: "Ticket Ingestion & Vectorization",
        detail: "Incoming support tickets are cleaned and encoded with TF-IDF.",
      },
      {
        step: "02",
        label: "Automated Classification",
        detail: "Logistic Regression routes each ticket to the right support category.",
      },
      {
        step: "03",
        label: "Semantic Knowledge Retrieval",
        detail: "Sentence Transformers and PostgreSQL + pgvector locate relevant KB passages.",
      },
      {
        step: "04",
        label: "Cited RAG Generation & Guard",
        detail: "LLM returns cited answers or abstains when reliable support is missing.",
      },
    ],
  },
  {
    rank: "02",
    groupLabel: "Core Project · NLP & Insights",
    category: "customer-ai",
    categoryLabel: "Customer AI & ML",
    projectTitle: "Customer Feedback Intelligence",
    highlight: "Sentiment Analysis · Topic Discovery · LLM Summaries",
    projectDescription:
      "An intelligent customer feedback analysis platform that processes customer reviews, identifies sentiment, discovers recurring topics, and generates structured summaries of customer complaints and positive experiences. The application combines traditional NLP and machine learning techniques with LLM-based analysis to transform unstructured feedback into actionable business insights.",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Natural Language Processing (NLP)",
      "TF-IDF",
      "Logistic Regression",
      "Sentiment Analysis",
      "Text Classification",
      "LLMs",
      "Prompt Engineering",
      "FastAPI",
      "Streamlit",
    ],
    githubLink: "",
    liveLink: "",
    projectImage: "/projects/customer-feedback-intelligence.jpg",
    accent: "#059669",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pipeline: [
      {
        step: "01",
        label: "Review Processing",
        detail: "Raw customer feedback is normalized with Pandas and NumPy pipelines.",
      },
      {
        step: "02",
        label: "Sentiment & Classification",
        detail: "TF-IDF and Logistic Regression classify sentiment and recurring themes.",
      },
      {
        step: "03",
        label: "Prompt-Engineered Synthesis",
        detail: "LLMs distill complaints and positive experiences into structured summaries.",
      },
      {
        step: "04",
        label: "Actionable Dashboard",
        detail: "FastAPI serves insights to an interactive Streamlit analysis workspace.",
      },
    ],
  },
  {
    rank: "03",
    groupLabel: "Core Project · Predictive ML",
    category: "customer-ai",
    categoryLabel: "Customer AI & ML",
    projectTitle: "Customer Churn Prediction & Retention System",
    highlight: "XGBoost · Churn Probability · SHAP Explainability",
    projectDescription:
      "A machine learning-based customer analytics application that predicts which customers are at risk of leaving a service. It analyzes customer behavior, calculates churn probabilities, identifies important factors influencing churn, and provides explainable insights that can help businesses make better customer retention decisions.",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Machine Learning",
      "Logistic Regression",
      "XGBoost",
      "Feature Engineering",
      "Classification",
      "SHAP",
      "Model Evaluation",
      "FastAPI",
      "Streamlit",
    ],
    githubLink: "",
    liveLink: "",
    projectImage: "/projects/customer-churn-prediction.jpg",
    accent: "#4f46e5",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    pipeline: [
      {
        step: "01",
        label: "Behavior Feature Engineering",
        detail: "Customer activity metrics are transformed into predictive signals.",
      },
      {
        step: "02",
        label: "Model Training & Evaluation",
        detail: "Logistic Regression and XGBoost models are benchmarked for classification.",
      },
      {
        step: "03",
        label: "Churn Probability Scoring",
        detail: "Computes calibrated risk scores highlighting accounts likely to churn.",
      },
      {
        step: "04",
        label: "SHAP Explainability UI",
        detail: "Exposes key churn drivers through FastAPI and Streamlit for retention teams.",
      },
    ],
  },
  {
    rank: "04",
    groupLabel: "Gen AI Build · LLM Adaptation",
    category: "genai-llm",
    categoryLabel: "Gen AI & LLM Apps",
    projectTitle: "Build Your Own GPT – LLM Fine-Tuning & Chat Application",
    highlight: "Transformer · LoRA / QLoRA · Instruction Tuning",
    projectDescription:
      "Develop a GPT-style conversational AI application using an open-source language model. Explore the Transformer architecture, tokenization, attention mechanisms, and text generation. Fine-tune a small pretrained model using LoRA or QLoRA on a carefully prepared instruction dataset, then build a chat interface with conversation history, configurable generation parameters, and model evaluation. The objective is to understand how modern language models work and how to adapt them for specific tasks rather than training a massive foundation model from scratch.",
    skills: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "Tokenization",
      "Transformer Architecture",
      "Self-Attention",
      "LLM Fine-Tuning",
      "LoRA",
      "QLoRA",
      "PEFT",
      "Instruction Tuning",
      "Model Evaluation",
      "FastAPI",
      "Streamlit",
    ],
    githubLink: "",
    liveLink: "",
    projectImage: "/projects/build-your-own-gpt.jpg",
    accent: "#7c3aed",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200",
    pipeline: [
      {
        step: "01",
        label: "Transformer Foundations",
        detail: "Implements and studies tokenization, self-attention, and decoding mechanics.",
      },
      {
        step: "02",
        label: "Instruction Dataset Prep",
        detail: "Curates and formats task-specific instruction pairs for adaptation.",
      },
      {
        step: "03",
        label: "LoRA / QLoRA Fine-Tuning",
        detail: "Applies PEFT adapters to a compact open-source Hugging Face model.",
      },
      {
        step: "04",
        label: "Chat Interface & Evaluation",
        detail: "FastAPI + Streamlit chat supporting history, sampling controls, and eval.",
      },
    ],
  },
  {
    rank: "05",
    groupLabel: "Gen AI Build · Document AI",
    category: "genai-llm",
    categoryLabel: "Gen AI & LLM Apps",
    projectTitle: "Intelligent Document Processing & Extraction System",
    highlight: "Mistral & Tesseract OCR · Pydantic JSON · HITL Review",
    projectDescription:
      "Build an AI-powered document intelligence platform that can process PDFs, scanned documents, invoices, contracts, and other business documents. Extract text and relevant fields using OCR and document understanding techniques, convert unstructured information into structured JSON, and use an LLM to interpret and validate extracted information. Include confidence indicators, field-level validation, and human review for uncertain results. The application should provide traceability to the original document wherever possible.",
    skills: [
      "Python",
      "Generative AI",
      "LLMs",
      "Prompt Engineering",
      "Structured Output",
      "Pydantic",
      "Mistral OCR",
      "Tesseract OCR",
      "Document AI",
      "PDF Processing",
      "JSON",
      "FastAPI",
      "Streamlit",
      "Pytest",
    ],
    githubLink: "",
    liveLink: "",
    projectImage: "/projects/intelligent-document-processing.jpg",
    accent: "#d97706",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    pipeline: [
      {
        step: "01",
        label: "Multi-Format OCR Parsing",
        detail: "Extracts text from PDFs, scans, invoices, and contracts via Mistral & Tesseract OCR.",
      },
      {
        step: "02",
        label: "Structured JSON Extraction",
        detail: "Prompt-engineered LLM maps raw text into strict Pydantic JSON schemas.",
      },
      {
        step: "03",
        label: "Confidence & Field Validation",
        detail: "Scores extracted values, validates schemas, and tests behavior with Pytest.",
      },
      {
        step: "04",
        label: "Human Review & Traceability",
        detail: "Routes uncertain fields to human review with links to source documents.",
      },
    ],
  },
  {
    rank: "06",
    groupLabel: "Gen AI Build · Developer AI",
    category: "genai-llm",
    categoryLabel: "Gen AI & LLM Apps",
    projectTitle: "AI Codebase Assistant – Repository Understanding & Q&A",
    highlight: "AST Chunking · FAISS Embeddings · File-Level Citations",
    projectDescription:
      "Develop an AI-powered coding assistant that understands an existing GitHub repository and answers questions about its architecture, functions, classes, dependencies, and implementation. The system indexes source files, splits code into meaningful chunks, generates embeddings, and retrieves relevant code context before generating answers with an LLM. Include file-level citations, code explanations, and the ability to identify relevant files when debugging or understanding an unfamiliar codebase.",
    skills: [
      "Python",
      "Generative AI",
      "LLMs",
      "RAG",
      "Code Embeddings",
      "Semantic Search",
      "Vector Databases",
      "FAISS",
      "Hugging Face",
      "GitHub API",
      "AST Parsing",
      "Prompt Engineering",
      "FastAPI",
      "Streamlit",
      "Evaluation",
    ],
    githubLink: "",
    liveLink: "",
    projectImage: "/projects/ai-codebase-assistant.jpg",
    accent: "#0ea5e9",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    pipeline: [
      {
        step: "01",
        label: "Repository & AST Indexing",
        detail: "Ingests GitHub repos via API and splits source code into AST-aware chunks.",
      },
      {
        step: "02",
        label: "Code Embedding Store",
        detail: "Encodes chunks with Hugging Face embeddings and indexes them in FAISS.",
      },
      {
        step: "03",
        label: "Semantic Context Retrieval",
        detail: "Surfaces relevant functions, classes, dependencies, and debugging files.",
      },
      {
        step: "04",
        label: "Cited Codebase Q&A",
        detail: "LLM explains architecture and code logic with file-level citations.",
      },
    ],
  },
];

const filters = [
  { id: "all", label: "All Projects (6)" },
  { id: "customer-ai", label: "Customer AI & ML (3)" },
  { id: "genai-llm", label: "Gen AI & LLM Apps (3)" },
] as const;

type ModalTab = "overview" | "pipeline" | "stack";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ModalTab>("overview");

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory =
        activeFilter === "all" || p.category === activeFilter;
      const matchesSkill =
        !selectedSkill || p.skills.includes(selectedSkill);
      const matchesQuery =
        !q ||
        p.projectTitle.toLowerCase().includes(q) ||
        p.projectDescription.toLowerCase().includes(q) ||
        p.highlight.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesSkill && matchesQuery;
    });
  }, [activeFilter, selectedSkill, searchQuery]);

  const openProjectModal = useCallback((proj: ProjectItem, initialTab: ModalTab = "overview") => {
    setSelectedProject(proj);
    setModalTab(initialTab);
  }, []);

  const handleCycleProject = useCallback(
    (direction: -1 | 1) => {
      if (!selectedProject) return;
      const pool = visibleProjects.length > 0 ? visibleProjects : projects;
      const idx = pool.findIndex((p) => p.rank === selectedProject.rank);
      if (idx === -1) return;
      const nextIdx = (idx + direction + pool.length) % pool.length;
      setSelectedProject(pool[nextIdx]);
    },
    [selectedProject, visibleProjects]
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight") {
        handleCycleProject(1);
      } else if (e.key === "ArrowLeft") {
        handleCycleProject(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, handleCycleProject]);

  const handleSkillClick = (skill: string) => {
    setSelectedSkill((prev) => (prev === skill ? null : skill));
  };

  const resetAllFilters = () => {
    setActiveFilter("all");
    setSelectedSkill(null);
    setSearchQuery("");
  };

  const hasActiveFilters =
    activeFilter !== "all" || selectedSkill !== null || searchQuery.trim() !== "";

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header + Filter bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-sky-600 font-semibold mb-3"
            >
              <Layers size={14} />
              <span>Interactive Showcase · 6 AI &amp; ML Systems</span>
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

        {/* Interactive Toolbar: Search + View Toggle + Active Skill Filter */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 rounded-2xl glass-panel p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
        >
          <div className="relative flex-1 max-w-md">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or skills (e.g. RAG, SHAP, LoRA, OCR)..."
              aria-label="Search projects or skills"
              className="w-full pl-9 pr-9 py-2 rounded-xl bg-slate-50/90 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-2.5">
            {selectedSkill && (
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-mono font-semibold text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
                title="Remove skill filter"
              >
                <Tag size={12} />
                {selectedSkill}
                <X size={12} />
              </button>
            )}

            <span className="text-[11px] font-mono text-slate-500 px-1">
              Showing {visibleProjects.length} of {projects.length}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-mono font-semibold text-slate-600 hover:text-sky-700 underline underline-offset-4 cursor-pointer px-1"
              >
                Reset
              </button>
            )}

            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-sky-600 shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <LayoutGrid size={15} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "list"
                    ? "bg-white text-sky-600 shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid / List */}
        {visibleProjects.length === 0 ? (
          <div className="rounded-3xl glass-panel p-12 text-center space-y-3">
            <p className="text-base font-bold text-slate-900">
              No projects match your current filters.
            </p>
            <p className="text-sm text-slate-500">
              Try a different keyword, clear the skill tag, or view all 6 systems.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white text-xs font-semibold cursor-pointer hover:brightness-110 transition"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-5"
            }
          >
            {visibleProjects.map((proj, idx) => (
              <motion.article
                key={proj.projectTitle}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`group relative rounded-3xl glass-panel glass-card-hover overflow-hidden ${
                  viewMode === "list"
                    ? "flex flex-col md:flex-row"
                    : "flex flex-col"
                }`}
              >
                {/* Project Card Image Banner */}
                <button
                  type="button"
                  onClick={() => openProjectModal(proj)}
                  aria-label={`Inspect ${proj.projectTitle}`}
                  className={`relative block overflow-hidden bg-slate-100 shrink-0 cursor-pointer text-left ${
                    viewMode === "list"
                      ? "w-full md:w-72 lg:w-80 aspect-[16/10] md:aspect-auto md:min-h-full"
                      : "w-full aspect-[16/9]"
                  }`}
                >
                  <Image
                    src={proj.projectImage}
                    alt={`${proj.projectTitle} architecture illustration`}
                    fill
                    sizes={
                      viewMode === "list"
                        ? "(max-width: 768px) 100vw, 320px"
                        : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Subtle top accent bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 z-10"
                    style={{
                      background: `linear-gradient(90deg, ${proj.accent}, transparent)`,
                    }}
                  />

                  {/* Subtle bottom gradient for crisp badge legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-slate-900/5 opacity-70 group-hover:opacity-40 transition-opacity" />

                  {/* Overlay Rank + Category */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 text-[10px] font-mono font-bold text-slate-800 shadow-xs">
                      #{proj.rank}
                    </span>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border font-semibold backdrop-blur-md shadow-xs ${proj.badgeClass}`}
                    >
                      {proj.categoryLabel}
                    </span>
                  </div>

                  {/* Hover quick-inspect pill */}
                  <div className="absolute bottom-3 right-3 z-10 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-mono font-semibold">
                      <Maximize2 size={10} />
                      Inspect System
                    </span>
                  </div>
                </button>

                <div className="p-6 flex flex-col flex-1 gap-3.5">
                  {/* Group Label */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-500">
                      {proj.groupLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => openProjectModal(proj, "pipeline")}
                      className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
                    >
                      <Workflow size={11} />
                      Flow
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-sky-700 transition-colors">
                    {proj.projectTitle}
                  </h3>

                  {/* Highlight Pill */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-mono text-emerald-700 font-semibold w-fit">
                    <Sparkles size={12} className="text-emerald-600 shrink-0" />
                    <span>{proj.highlight}</span>
                  </div>

                  {/* Description */}
                  <p
                    className={`text-sm text-slate-600 leading-relaxed ${
                      viewMode === "list" ? "line-clamp-3" : "line-clamp-4"
                    }`}
                  >
                    {proj.projectDescription}
                  </p>

                  {/* Interactive Click-to-Filter Skill Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {proj.skills.slice(0, viewMode === "list" ? 8 : 6).map((skill) => {
                      const isSkillActive = selectedSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleSkillClick(skill)}
                          title={`Filter projects by ${skill}`}
                          className={`px-2 py-0.5 text-[10px] font-mono rounded-md border transition-colors cursor-pointer ${
                            isSkillActive
                              ? "bg-sky-600 text-white border-sky-600 font-semibold"
                              : "bg-slate-100 border-slate-200 text-slate-700 hover:border-sky-300 hover:text-sky-700"
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                    {proj.skills.length > (viewMode === "list" ? 8 : 6) && (
                      <button
                        type="button"
                        onClick={() => openProjectModal(proj, "stack")}
                        className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer font-semibold"
                      >
                        +{proj.skills.length - (viewMode === "list" ? 8 : 6)} more
                      </button>
                    )}
                  </div>

                  {/* Bottom Action Row */}
                  <div className="mt-auto pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      {proj.githubLink ? (
                        <a
                          href={proj.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-900 text-xs font-semibold text-white transition-all shadow-2xs"
                        >
                          <Code2 size={14} className="text-sky-300" />
                          GitHub
                          <ArrowUpRight size={12} className="text-slate-300" />
                        </a>
                      ) : (
                        <span
                          title="GitHub repository link coming soon"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-[11px] font-mono text-slate-500"
                        >
                          <GitBranch size={12} />
                          Repo Soon
                        </span>
                      )}

                      {proj.liveLink ? (
                        <a
                          href={proj.liveLink}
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
                      onClick={() => openProjectModal(proj, "overview")}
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
        )}
      </div>

      {/* Deep-Dive Interactive Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] bg-slate-900/45 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              key={selectedProject.rank}
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-white border border-slate-200 shadow-[0_30px_90px_rgba(15,23,42,0.28)] overflow-hidden"
            >
              {/* Modal Image Banner */}
              <div className="relative w-full h-48 sm:h-56 bg-slate-100">
                <Image
                  src={selectedProject.projectImage}
                  alt={`${selectedProject.projectTitle} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ background: selectedProject.accent }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-slate-900/10 to-transparent" />

                {/* Prev / Next / Close Controls */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCycleProject(-1)}
                      aria-label="Previous project"
                      className="p-2 rounded-xl bg-white/90 hover:bg-white border border-slate-200 text-slate-700 hover:text-sky-700 shadow-sm cursor-pointer transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCycleProject(1)}
                      aria-label="Next project"
                      className="p-2 rounded-xl bg-white/90 hover:bg-white border border-slate-200 text-slate-700 hover:text-sky-700 shadow-sm cursor-pointer transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                    <span className="hidden sm:inline-flex px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200 text-[10px] font-mono text-slate-600 shadow-sm">
                      ← / → to browse
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="p-2 rounded-xl bg-white/90 hover:bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm cursor-pointer transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="absolute bottom-4 left-6 right-6 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/95 border border-slate-200 text-slate-800 font-bold">
                    #{selectedProject.rank} · {selectedProject.groupLabel}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border font-semibold backdrop-blur-md ${selectedProject.badgeClass}`}
                  >
                    {selectedProject.categoryLabel}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-5 max-h-[62vh] overflow-y-auto">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    {selectedProject.projectTitle}
                  </h3>
                  <div className="mt-2.5 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono font-semibold text-emerald-700">
                    <Sparkles size={13} className="text-emerald-600" />
                    {selectedProject.highlight}
                  </div>
                </div>

                {/* Modal Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                  {(
                    [
                      { id: "overview", label: "Overview" },
                      { id: "pipeline", label: "Pipeline Flow (4 Stages)" },
                      {
                        id: "stack",
                        label: `Tech Stack (${selectedProject.skills.length})`,
                      },
                    ] as const
                  ).map((t) => {
                    const active = modalTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setModalTab(t.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-sky-600 text-white shadow-xs"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab Content */}
                {modalTab === "overview" && (
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {selectedProject.projectDescription}
                    </p>
                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
                        Core Stack Preview
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.skills.slice(0, 8).map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-1 text-xs font-mono rounded-lg bg-white border border-slate-200 text-slate-700"
                          >
                            {s}
                          </span>
                        ))}
                        {selectedProject.skills.length > 8 && (
                          <button
                            type="button"
                            onClick={() => setModalTab("stack")}
                            className="px-2.5 py-1 text-xs font-mono font-semibold rounded-lg bg-sky-50 border border-sky-200 text-sky-700 cursor-pointer"
                          >
                            View all {selectedProject.skills.length} →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {modalTab === "pipeline" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.pipeline.map((stage, i) => (
                      <div
                        key={stage.step}
                        className="relative rounded-2xl bg-slate-50 border border-slate-200/90 p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md text-white"
                            style={{ background: selectedProject.accent }}
                          >
                            Step {stage.step}
                          </span>
                          {i < selectedProject.pipeline.length - 1 && (
                            <ArrowRight size={13} className="text-slate-400" />
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {stage.label}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {modalTab === "stack" && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      Click any technology chip below to filter the portfolio grid by that skill.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.skills.map((skill) => {
                        const active = selectedSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => {
                              handleSkillClick(skill);
                              setSelectedProject(null);
                            }}
                            className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-colors cursor-pointer ${
                              active
                                ? "bg-sky-600 text-white border-sky-600 font-semibold"
                                : "bg-slate-100 border-slate-200 text-slate-800 hover:border-sky-400 hover:text-sky-700 hover:bg-sky-50"
                            }`}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.githubLink ? (
                      <a
                        href={selectedProject.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold text-sm hover:brightness-110 transition-all shadow-sm"
                      >
                        <Code2 size={16} />
                        View GitHub Repository
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono text-slate-500">
                        <GitBranch size={14} />
                        GitHub Repo Link: Coming Soon
                      </span>
                    )}

                    {selectedProject.liveLink ? (
                      <a
                        href={selectedProject.liveLink}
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
                        Live Deployment: Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
