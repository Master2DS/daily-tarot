"use client";

import type { TarotCard, DeckStyle, Orientation } from "@/types";

interface CardPlaceholderProps {
  card: TarotCard;
  deckStyle: DeckStyle;
  orientation: Orientation;
  className?: string;
}

const deckColors: Record<DeckStyle, { bg: string; accent: string; text: string }> = {
  art_nouveau: {
    bg: "from-indigo-950 to-violet-950",
    accent: "text-amber-400",
    text: "text-amber-200/80",
  },
  pastel: {
    bg: "from-rose-950/80 to-sky-950/80",
    accent: "text-rose-300",
    text: "text-rose-200/80",
  },
};

export default function CardPlaceholder({
  card,
  deckStyle,
  orientation,
  className = "",
}: CardPlaceholderProps) {
  const colors = deckColors[deckStyle];
  const meaning = orientation === "upright" ? card.upright : card.reversed;

  return (
    <div
      className={`flex aspect-[2/3] flex-col items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br p-2.5 text-center sm:p-4 ${colors.bg} ${className}`}
    >
      {/* 카드 번호 */}
      <span className="mb-0.5 text-[9px] uppercase tracking-wider text-white/25 sm:text-xs">
        {card.arcana === "major"
          ? `${card.number}`
          : `${card.suit} ${card.number}`}
      </span>

      {/* 카드 이름 */}
      <h3 className={`mb-0.5 text-sm font-bold leading-tight sm:text-lg ${colors.accent}`}>
        {card.name_ko}
      </h3>
      <p className="mb-1.5 text-[9px] text-white/35 sm:mb-3 sm:text-xs">{card.name_en}</p>

      {/* 정/역위치 */}
      <span className="mb-1.5 rounded-full border border-white/10 px-1.5 py-0.5 text-[8px] text-white/40 sm:mb-3 sm:px-2 sm:text-[10px]">
        {orientation === "upright" ? "정위치" : "역위치"}
      </span>

      {/* 상징 */}
      <div className="mb-1 flex flex-wrap justify-center gap-0.5 sm:mb-2 sm:gap-1">
        {card.symbols.slice(0, 2).map((symbol) => (
          <span
            key={symbol}
            className="rounded-full bg-white/5 px-1.5 py-0.5 text-[8px] text-white/45 sm:px-2 sm:text-[10px]"
          >
            {symbol}
          </span>
        ))}
      </div>

      {/* 키워드 */}
      <p className={`text-[9px] leading-relaxed sm:text-xs ${colors.text}`}>
        {meaning.keywords.slice(0, 2).join(" · ")}
      </p>
    </div>
  );
}
