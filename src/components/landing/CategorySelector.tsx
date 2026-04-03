"use client";

import { motion } from "framer-motion";
import type { Category } from "@/types";
import { CATEGORY_LABELS, CATEGORY_ICONS } from "@/types";

interface CategorySelectorProps {
  onSelect: (category: Category) => void;
}

const categories: { key: Category; subtitle: string }[] = [
  { key: "daily", subtitle: "오늘 하루의 흐름을 읽어드려요" },
  { key: "love", subtitle: "마음이 향하는 곳을 비춰드려요" },
  { key: "career", subtitle: "나아갈 길의 힌트를 알려드려요" },
  { key: "finance", subtitle: "흐름과 기회를 짚어드려요" },
];

export default function CategorySelector({
  onSelect,
}: CategorySelectorProps) {
  return (
    <section className="w-full px-6 pb-8">
      <h2 className="mb-6 text-center text-sm font-medium tracking-widest text-white/40">
        어떤 운세가 궁금하세요?
      </h2>
      <div className="mx-auto grid max-w-sm grid-cols-2 gap-3">
        {categories.map(({ key, subtitle }, i) => (
          <motion.button
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * i }}
            whileHover={{ scale: 1.04, borderColor: "rgba(139,92,246,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(key)}
            className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-6 backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <span className="text-3xl">{CATEGORY_ICONS[key]}</span>
            <span className="text-sm font-semibold text-white/90">
              {CATEGORY_LABELS[key]}
            </span>
            <span className="text-[11px] leading-tight text-white/40">
              {subtitle}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
