"use client";

import { useState } from "react";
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
  minimal: {
    bg: "from-slate-950 to-gray-950",
    accent: "text-slate-300",
    text: "text-slate-200/80",
  },
  dark: {
    bg: "from-stone-950 to-neutral-950",
    accent: "text-stone-300",
    text: "text-stone-200/80",
  },
};

/**
 * 카드 이미지 경로를 반환. 이미지가 없으면 null.
 * 현재 dark 덱 메이저 아르카나만 이미지 존재.
 */
function getCardImagePath(card: TarotCard, deckStyle: DeckStyle): string | null {
  if (card.arcana === "major") {
    return `/cards/${deckStyle}/major_${String(card.number).padStart(2, "0")}.png`;
  }
  return null;
}

export default function CardPlaceholder({
  card,
  deckStyle,
  orientation,
  className = "",
}: CardPlaceholderProps) {
  const colors = deckColors[deckStyle];
  const meaning = orientation === "upright" ? card.upright : card.reversed;
  const imagePath = getCardImagePath(card, deckStyle);
  const [imgError, setImgError] = useState(false);

  // 이미지가 있으면 이미지 카드
  if (imagePath && !imgError) {
    return (
      <div
        className={`relative aspect-[9/16] overflow-hidden rounded-xl ${className}`}
      >
        <img
          src={imagePath}
          alt={`${card.name_ko} - ${orientation === "upright" ? "정위치" : "역위치"}`}
          className={`h-full w-full object-cover ${orientation === "reversed" ? "rotate-180" : ""}`}
          onError={() => setImgError(true)}
        />
        {/* 하단 카드 정보 오버레이 */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 pb-2 pt-6">
          <p className="text-center text-xs font-bold text-white drop-shadow-md">
            {card.name_ko}
          </p>
          <p className="text-center text-[9px] text-white/60">
            {orientation === "upright" ? "정위치" : "역위치"}
          </p>
        </div>
      </div>
    );
  }

  // 폴백: 기존 텍스트 기반 placeholder
  return (
    <div
      className={`flex aspect-[9/16] flex-col items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br p-2.5 text-center sm:p-4 ${colors.bg} ${className}`}
    >
      <span className="mb-0.5 text-[9px] uppercase tracking-wider text-white/25 sm:text-xs">
        {card.arcana === "major"
          ? `${card.number}`
          : `${card.suit} ${card.number}`}
      </span>

      <h3 className={`mb-0.5 text-sm font-bold leading-tight sm:text-lg ${colors.accent}`}>
        {card.name_ko}
      </h3>
      <p className="mb-1.5 text-[9px] text-white/35 sm:mb-3 sm:text-xs">{card.name_en}</p>

      <span className="mb-1.5 rounded-full border border-white/10 px-1.5 py-0.5 text-[8px] text-white/40 sm:mb-3 sm:px-2 sm:text-[10px]">
        {orientation === "upright" ? "정위치" : "역위치"}
      </span>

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

      <p className={`text-[9px] leading-relaxed sm:text-xs ${colors.text}`}>
        {meaning.keywords.slice(0, 2).join(" · ")}
      </p>
    </div>
  );
}
