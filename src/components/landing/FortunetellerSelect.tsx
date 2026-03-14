"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Category } from "@/types";

interface FortunetellerSelectProps {
  onSelect: (category: Category) => void;
}

const fortunetellers: {
  key: Category;
  name: string;
  title: string;
  desc: string;
  icon: string;
  gradient: string;
  glow: string;
  locked: boolean;
}[] = [
  {
    key: "daily",
    name: "루나",
    title: "별을 읽는 점성술사",
    desc: "밤하늘의 별자리에서 오늘의 흐름을 읽어드려요",
    icon: "🌙",
    gradient: "from-indigo-500/20 via-violet-500/10 to-transparent",
    glow: "shadow-indigo-500/30",
    locked: false,
  },
  {
    key: "love",
    name: "로제",
    title: "장미의 로맨스 리더",
    desc: "사랑의 꽃잎에서 인연의 실마리를 찾아드려요",
    icon: "🌹",
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    glow: "shadow-rose-500/30",
    locked: true,
  },
  {
    key: "career",
    name: "아서",
    title: "검의 전략가",
    desc: "날카로운 통찰로 커리어의 길을 밝혀드려요",
    icon: "⚔️",
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    glow: "shadow-cyan-500/30",
    locked: true,
  },
  {
    key: "finance",
    name: "마이다스",
    title: "황금의 연금술사",
    desc: "동전의 흐름에서 재물의 기운을 읽어드려요",
    icon: "🪙",
    gradient: "from-amber-500/20 via-yellow-500/10 to-transparent",
    glow: "shadow-amber-500/30",
    locked: true,
  },
];

export default function FortunetellerSelect({
  onSelect,
}: FortunetellerSelectProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-2 gap-3 px-4 sm:gap-4">
      {fortunetellers.map((ft, i) => (
        <motion.button
          key={ft.key}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 + i * 0.12 }}
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.97 }}
          onHoverStart={() => setHoveredIdx(i)}
          onHoverEnd={() => setHoveredIdx(null)}
          onClick={() => onSelect(ft.key)}
          className={`group relative flex flex-col items-center overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/50 px-3 pb-4 pt-5 text-center backdrop-blur-sm transition-all hover:border-white/[0.12] sm:px-4 sm:pt-6`}
        >
          {/* 배경 글로우 */}
          <div
            className={`absolute inset-0 bg-gradient-to-b ${ft.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
          />

          {/* 점술사 실루엣 */}
          <motion.div
            className={`relative mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-white/[0.08] bg-black/30 text-3xl shadow-lg sm:h-20 sm:w-20 sm:text-4xl ${
              hoveredIdx === i ? ft.glow : ""
            }`}
            animate={
              hoveredIdx === i
                ? { boxShadow: ["0 0 20px 0 rgba(139,92,246,0)", "0 0 30px 8px rgba(139,92,246,0.15)", "0 0 20px 0 rgba(139,92,246,0)"] }
                : undefined
            }
            transition={{ duration: 2, repeat: Infinity }}
          >
            {ft.icon}

            {/* 미세 떠다님 */}
            <motion.div
              className="absolute inset-0"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
            />
          </motion.div>

          {/* 이름 + 직함 */}
          <p className="relative mb-0.5 text-sm font-bold text-foreground">
            {ft.name}
          </p>
          <p className="relative mb-2 text-[10px] text-muted sm:text-xs">
            {ft.title}
          </p>

          {/* 설명 (호버 시 표시) */}
          <AnimatePresence>
            {hoveredIdx === i && (
              <motion.p
                className="relative text-[10px] leading-relaxed text-muted/70"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                {ft.desc}
              </motion.p>
            )}
          </AnimatePresence>

          {/* 잠금 아이콘 */}
          {ft.locked && (
            <span className="absolute right-2 top-2 text-[10px] text-muted/30">
              🔒
            </span>
          )}
        </motion.button>
      ))}
    </div>
  );
}
