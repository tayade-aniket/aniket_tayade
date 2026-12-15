"use client";

interface SectionMorphDividerProps {
  variant?: "a" | "b" | "c" | "d" | "e";
  flip?: boolean;
}

const accents = {
  a: "from-transparent via-sky-400/50 to-transparent",
  b: "from-transparent via-indigo-400/50 to-transparent",
  c: "from-transparent via-emerald-400/50 to-transparent",
  d: "from-transparent via-violet-400/50 to-transparent",
  e: "from-transparent via-sky-400/40 to-transparent",
};

const dotColors = {
  a: "bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.6)]",
  b: "bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.6)]",
  c: "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]",
  d: "bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.6)]",
  e: "bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.6)]",
};

export default function SectionMorphDivider({
  variant = "a",
}: SectionMorphDividerProps) {
  return (
    <div
      className="relative w-full py-2 flex items-center justify-center pointer-events-none select-none z-10"
      aria-hidden="true"
    >
      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 flex items-center gap-3">
        <div className={`h-px flex-1 bg-gradient-to-r ${accents[variant]}`} />
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />
        <div className={`h-px flex-1 bg-gradient-to-r ${accents[variant]}`} />
      </div>
    </div>
  );
}
