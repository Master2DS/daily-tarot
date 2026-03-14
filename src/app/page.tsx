"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import FortunetellerSelect from "@/components/landing/FortunetellerSelect";
import DeckSelector from "@/components/landing/DeckSelector";
import type { Category, DeckStyle } from "@/types";
import { canDrawToday } from "@/lib/daily-limit";

type Phase = "intro" | "select" | "deck";

export default function LandingPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("intro");
  const [category, setCategory] = useState<Category | null>(null);
  const [deckStyle, setDeckStyle] = useState<DeckStyle>("art_nouveau");

  const handleCategorySelect = (cat: Category) => {
    setCategory(cat);
    setPhase("deck");
  };

  const handleConfirm = () => {
    if (!category) return;
    if (!canDrawToday()) {
      router.push("/limit");
      return;
    }
    router.push(`/reading?category=${category}&deck=${deckStyle}`);
  };

  return (
    <main className="relative mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center overflow-hidden px-2">
      {/* 배경 파티클 */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-primary-light/30"
          style={{
            left: `${15 + i * 14}%`,
            top: `${10 + (i % 3) * 25}%`,
          }}
          animate={{
            opacity: [0.1, 0.6, 0.1],
            scale: [0.8, 1.4, 0.8],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3 + i * 0.7,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}

      <AnimatePresence mode="wait">
        {/* ─── Phase 1: 인트로 ─── */}
        {phase === "intro" && (
          <motion.div
            key="intro"
            className="flex flex-col items-center px-6 text-center"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* 점술사 상점 분위기 */}
            <motion.p
              className="mb-6 text-5xl"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              🔮
            </motion.p>

            <motion.p
              className="mb-2 text-lg text-muted/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              어서 오세요
            </motion.p>

            <motion.h1
              className="mb-3 text-2xl font-bold sm:text-3xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              <span className="bg-gradient-to-r from-primary-light via-accent-gold to-accent-rose bg-clip-text text-transparent">
                기다리고 있었어요
              </span>
            </motion.h1>

            <motion.p
              className="mb-10 text-sm text-muted/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.6 }}
            >
              오늘, 어떤 이야기가 궁금하신가요?
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPhase("select")}
              className="rounded-full border border-primary/30 bg-primary/10 px-8 py-3 text-sm font-medium text-primary-light transition-colors hover:bg-primary/20"
            >
              상점에 들어가기 ✨
            </motion.button>
          </motion.div>
        )}

        {/* ─── Phase 2: 점술사 선택 ─── */}
        {phase === "select" && (
          <motion.div
            key="select"
            className="w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="mb-2 text-center text-lg font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              누구에게 물어볼까요?
            </motion.p>
            <motion.p
              className="mb-6 text-center text-xs text-muted/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              네 명의 점술사가 당신을 기다리고 있어요
            </motion.p>

            <FortunetellerSelect onSelect={handleCategorySelect} />

            <motion.button
              className="mx-auto mt-6 block text-xs text-muted/30 transition-colors hover:text-muted/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              onClick={() => setPhase("intro")}
            >
              ← 뒤로
            </motion.button>
          </motion.div>
        )}

        {/* ─── Phase 3: 덱 선택 ─── */}
        {phase === "deck" && (
          <motion.div
            key="deck"
            className="w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="mb-1 text-center text-sm text-muted/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              어떤 카드로 점을 볼까요?
            </motion.p>

            <DeckSelector
              selected={deckStyle}
              onSelect={setDeckStyle}
              onConfirm={handleConfirm}
            />

            <motion.button
              className="mx-auto mt-2 block text-xs text-muted/30 transition-colors hover:text-muted/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              onClick={() => setPhase("select")}
            >
              ← 다른 점술사 선택
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 하단 고정 */}
      <footer className="absolute bottom-4 left-0 right-0 text-center text-[10px] text-muted/20">
        본 서비스는 오락 목적이며, 실제 미래를 예측하지 않습니다.
        {process.env.NODE_ENV === "development" && (
          <button
            onClick={() => {
              localStorage.removeItem("starlight_daily_reading");
              window.location.reload();
            }}
            className="ml-2 text-muted/30 underline hover:text-muted/50"
          >
            DEV 리셋
          </button>
        )}
      </footer>
    </main>
  );
}
