"use client";

import { motion } from "framer-motion";
import type { Category } from "@/types";
import { CATEGORY_LABELS, CATEGORY_ICONS } from "@/types";

interface CategorySelectorProps {
  onSelect: (category: Category) => void;
}

const categories: { key: Category; locked: boolean }[] = [
  { key: "daily", locked: false },
  { key: "love", locked: true },
  { key: "career", locked: true },
  { key: "finance", locked: true },
];

export default function CategorySelector({
  onSelect,
}: CategorySelectorProps) {
  return (
    <section className="px-6 pb-8">
      <h2 className="mb-4 text-center text-sm font-medium uppercase tracking-widest text-muted">
        어떤 운세가 궁금하세요?
      </h2>
      <div className="mx-auto grid max-w-sm grid-cols-2 gap-3">
        {categories.map(({ key, locked }, i) => (
          <motion.button
            key={key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * i }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(key)}
            className="relative flex flex-col items-center gap-2 rounded-2xl border border-surface-light bg-surface/80 px-4 py-5 backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-surface-light/80"
          >
            <span className="text-2xl">{CATEGORY_ICONS[key]}</span>
            <span className="text-sm font-medium">{CATEGORY_LABELS[key]}</span>

            {/* 잠금 아이콘 (MVP에서는 탭해도 열림) */}
            {locked && (
              <span className="absolute right-2 top-2 text-xs text-muted/50">
                🔒
              </span>
            )}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
