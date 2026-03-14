"use client";

import { motion } from "framer-motion";
import type { DeckStyle } from "@/types";

interface DeckSelectorProps {
  selected: DeckStyle;
  onSelect: (deck: DeckStyle) => void;
  onConfirm: () => void;
}

const decks: { key: DeckStyle; label: string; desc: string; colors: string }[] =
  [
    {
      key: "art_nouveau",
      label: "아르누보",
      desc: "우아한 곡선과 황금빛 장식",
      colors: "from-amber-900/40 to-violet-900/40 border-amber-700/30",
    },
    {
      key: "pastel",
      label: "파스텔",
      desc: "부드러운 색감의 감성 일러스트",
      colors: "from-pink-900/30 to-sky-900/30 border-pink-600/30",
    },
  ];

export default function DeckSelector({
  selected,
  onSelect,
  onConfirm,
}: DeckSelectorProps) {
  return (
    <section className="px-6 pb-8">
      <h2 className="mb-4 text-center text-sm font-medium uppercase tracking-widest text-muted">
        덱 스타일을 선택하세요
      </h2>
      <div className="mx-auto flex max-w-sm gap-3">
        {decks.map(({ key, label, desc, colors }) => (
          <motion.button
            key={key}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(key)}
            className={`flex-1 rounded-2xl border bg-gradient-to-br p-4 text-left transition-all ${colors} ${
              selected === key
                ? "ring-2 ring-primary shadow-lg shadow-primary/20"
                : "opacity-60"
            }`}
          >
            {/* 카드 미리보기 플레이스홀더 */}
            <div className="mb-3 flex aspect-[2/3] items-center justify-center rounded-lg bg-black/20 text-3xl">
              {key === "art_nouveau" ? "🎨" : "🌸"}
            </div>
            <p className="text-sm font-semibold">{label}</p>
            <p className="text-xs text-muted">{desc}</p>
          </motion.button>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        onClick={onConfirm}
        className="mx-auto mt-6 block rounded-full bg-gradient-to-r from-primary to-primary-dark px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
      >
        카드 뽑으러 가기 ✨
      </motion.button>
    </section>
  );
}
