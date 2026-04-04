"use client";

import Image from "next/image";
import type { DeckStyle } from "@/types";

interface CardBackProps {
  deckStyle: DeckStyle;
  className?: string;
  /** true면 이미지 뒷면 사용 (뒤집기 연출용), false/생략이면 가벼운 CSS */
  detailed?: boolean;
}

// 카드 뒷면 이미지가 있는 덱
const cardBackImages: Partial<Record<DeckStyle, string>> = {
  dark: "/cards/jaei/card-back.png",
};

// 이미지가 없는 덱용 폴백 디자인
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

export default function CardBack({ deckStyle, className = "", detailed = false }: CardBackProps) {
  const imageSrc = cardBackImages[deckStyle];

  if (imageSrc && detailed) {
    return (
      <div className={`pointer-events-none aspect-[9/16] overflow-hidden rounded-xl ${className}`}>
        <Image
          src={imageSrc}
          alt="카드 뒷면"
          width={768}
          height={1376}
          sizes="100px"
          quality={90}
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>
    );
  }

  const design = deckDesigns[deckStyle];

  return (
    <div
      className={`pointer-events-none flex aspect-[9/16] items-center justify-center rounded-xl border-[3px] border-white/90 bg-gradient-to-br ${design.bg} ${className}`}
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
