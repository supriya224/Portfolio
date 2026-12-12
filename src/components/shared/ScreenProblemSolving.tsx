import { useState } from "react";

export interface ScreenProblemItem {
  id: string;
  step: string;
  screen: string;
  stage: string;
  problem: string;
  thinking: string;
  solution: string;
}

interface ScreenProblemSolvingProps {
  items: ScreenProblemItem[];
  accent?: "blue" | "amber";
}

export default function ScreenProblemSolving({
  items,
  accent = "blue"
}: ScreenProblemSolvingProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const active = items.find((item) => item.id === activeId) ?? items[0];

  const accentText =
    accent === "amber" ? "text-amber-600 dark:text-amber-400" : "text-blue-600 dark:text-blue-400";
  const accentBtn =
    accent === "amber"
      ? "border-amber-500/40 bg-amber-500 text-neutral-950 font-semibold"
      : "border-blue-600/40 bg-blue-600 text-white dark:bg-blue-500 font-semibold";
  const accentBox =
    accent === "amber"
      ? "border-amber-500/20 dark:border-amber-400/20 bg-amber-500/[0.06] dark:bg-amber-400/[0.06]"
      : "border-blue-600/20 dark:border-blue-400/20 bg-blue-600/[0.06] dark:bg-blue-400/[0.06]";

  if (!active) return null;

  return (
    <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
          SCREEN-BY-SCREEN PROBLEM SOLVING
        </span>
        <span className={`font-mono text-[11px] ${accentText}`}>
          {active.step} / 0{items.length} · {active.stage}
        </span>
      </div>

      {/* Screen Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-lg border px-3 py-1.5 text-left text-xs transition-all ${
                isSelected
                  ? accentBtn
                  : "border-black/[0.06] dark:border-white/[0.08] bg-[#f7f5f2] dark:bg-[#1b1b1e] text-[#3f3f46] dark:text-[#c8c7c4] hover:border-black/20 dark:hover:border-white/20"
              }`}>
              <span className="font-mono text-[10px] opacity-75 mr-1.5">{item.step}</span>
              <span>{item.screen}</span>
            </button>
          );
        })}
      </div>

      {/* 3-Column Problem -> Design Thinking -> Solution */}
      <div className="grid gap-3.5 md:grid-cols-3">
        <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-2 border border-black/[0.04] dark:border-white/[0.05]">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400 block">
            01 · USER PROBLEM
          </span>
          <p className="text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
            {active.problem}
          </p>
        </div>

        <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-2 border border-black/[0.04] dark:border-white/[0.05]">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#787876] block">
            02 · DESIGN THINKING
          </span>
          <p className="text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
            {active.thinking}
          </p>
        </div>

        <div className={`rounded-xl p-4 space-y-2 border ${accentBox}`}>
          <span className={`font-mono text-[10px] uppercase tracking-[0.18em] block ${accentText}`}>
            03 · UX SOLUTION
          </span>
          <p className="text-xs text-[#0d0d0d] dark:text-[#f0eeea] leading-relaxed">
            {active.solution}
          </p>
        </div>
      </div>
    </div>
  );
}

