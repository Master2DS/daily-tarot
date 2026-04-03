"use client";

import type { DeckStyle } from "@/types";

interface CardBackProps {
  deckStyle: DeckStyle;
  className?: string;
}

const deckDesigns: Record<DeckStyle, { bg: string; pattern: string; icon: string }> = {
  art_nouveau: {
    bg: "from-indigo-950 via-violet-900 to-indigo-950",
    pattern: "border-amber-600/30",
    icon: "✦",
  },
  pastel: {
    bg: "from-rose-950 via-fuchsia-900/80 to-sky-950",
    pattern: "border-rose-400/20",
    icon: "✧",
  },
  minimal: {
    bg: "from-slate-950 via-gray-900 to-slate-950",
    pattern: "border-slate-400/20",
    icon: "◇",
  },
  dark: {
    bg: "from-stone-950 via-neutral-900 to-stone-950",
    pattern: "border-stone-500/20",
    icon: "☽",
  },
};

export default function CardBack({ deckStyle, className = "" }: CardBackProps) {
  const design = deckDesigns[deckStyle];

  return (
    <div
      className={`flex aspect-[9/16] items-center justify-center rounded-xl border-2 bg-gradient-to-br ${design.bg} ${design.pattern} ${className}`}
    >
      <div className="flex flex-col items-center gap-1">
        <span className="text-2xl text-white/20">{design.icon}</span>
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/15">
          별빛타로
        </span>
        <span className="text-2xl text-white/20">{design.icon}</span>
      </div>
    </div>
  );
}
