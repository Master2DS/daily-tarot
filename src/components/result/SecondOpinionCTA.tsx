"use client";

import { motion } from "framer-motion";
import type { Category } from "@/types";

interface SecondOpinionCTAProps {
  currentCategory: Category;
  onRequest: () => void;
  disabled?: boolean;
}

const OTHER_TELLERS: Record<Category, { name: string; icon: string; title: string }> = {
  daily: { name: "로제", icon: "🌹", title: "로맨스 리더" },
  love: { name: "루나", icon: "🌙", title: "점성술사" },
  career: { name: "마이다스", icon: "🪙", title: "연금술사" },
  finance: { name: "아서", icon: "⚔️", title: "전략가" },
};

export default function SecondOpinionCTA({
  currentCategory,
  onRequest,
  disabled = false,
}: SecondOpinionCTAProps) {
  const other = OTHER_TELLERS[currentCategory];

  return (
    <motion.div
      className="mt-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.3 }}
    >
      <p className="mb-3 text-sm text-muted">
        {other.icon}{" "}
        <span className="font-medium text-foreground/70">{other.name}</span>
        의 의견도 들어볼까요?
      </p>
      <motion.button
        onClick={onRequest}
        disabled={disabled}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative overflow-hidden rounded-full border border-primary/30 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary-light transition-colors hover:bg-primary/20 disabled:opacity-50"
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(139,92,246,0)",
            "0 0 20px 4px rgba(139,92,246,0.15)",
            "0 0 0 0 rgba(139,92,246,0)",
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        {disabled ? "해석 중..." : `${other.title}의 다른 관점 보기`}
      </motion.button>
      <p className="mt-2 text-[10px] text-muted/40">
        광고 시청 후 이용 가능 (준비 중)
      </p>
    </motion.div>
  );
}
