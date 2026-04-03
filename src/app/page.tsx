"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Suspense } from "react";
import FortunetellerSelect from "@/components/landing/FortunetellerSelect";
import type { DeckStyle, Category } from "@/types";
import { canDrawToday } from "@/lib/daily-limit";
import { trackLandingView, trackFortunetellerSelect, trackShareReferral } from "@/lib/analytics";

type Phase = "intro" | "zooming" | "select";

function LandingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [phase, setPhase] = useState<Phase>(
    searchParams.get("phase") === "select" ? "select" : "intro"
  );

  useEffect(() => {
    trackLandingView();
    if (searchParams.get("ref") === "share") {
      trackShareReferral(searchParams.get("category") || "daily");
    }
  }, [searchParams]);

  // 별 파티클 위치를 한번만 생성 (hydration mismatch 방지)
  const stars = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        w: 1 + (((i * 7 + 3) % 5) * 0.5),
        left: ((i * 13 + 7) % 100),
        top: ((i * 17 + 11) % 100),
        duration: 2 + ((i * 3) % 4),
        delay: (i * 0.4) % 3,
        drift: -15 - ((i * 5) % 25),
      })),
    []
  );

  const handleEnter = useCallback(() => {
    if (phase !== "intro") return;
    setPhase("zooming");
    setTimeout(() => setPhase("select"), 1800);
  }, [phase]);

  const handleFortunetellerSelect = (deck: DeckStyle, category: Category) => {
    if (!canDrawToday()) {
      router.push("/limit");
      return;
    }
    router.push(`/reading?category=${category}&deck=${deck}`);
  };

  return (
    <main className="relative mx-auto flex h-dvh w-full flex-col overflow-hidden bg-[#e8e2db]">
      <AnimatePresence mode="wait">
        {/* ─── Phase 1: 인트로 — 마법진 위 4캐릭터 ─── */}
        {phase !== "select" && (
          <motion.div
            key="intro"
            className="relative flex h-dvh cursor-pointer flex-col items-center justify-center overflow-hidden"
            onClick={handleEnter}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* 랜딩 이미지 1장 — PC: 가로100%, 모바일: 세로100% */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
              animate={
                phase === "zooming"
                  ? { scale: 2.5, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={
                phase === "zooming"
                  ? { duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }
                  : { duration: 0.3 }
              }
            >
              <img
                src="/characters/landing.webp"
                alt="TOTD - Tarot of the Day"
                className="min-h-full min-w-full object-cover"
              />
            </motion.div>

            {/* 비네팅 */}
            <div
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background: "radial-gradient(circle farthest-side at center, transparent 70%, rgba(0,0,0,0.35) 100%)",
              }}
            />

            {/* 떠다니는 별 파티클 */}
            {stars.map((s) => (
              <motion.div
                key={s.id}
                className="pointer-events-none absolute rounded-full bg-stone-400/30"
                style={{
                  width: `${s.w}px`,
                  height: `${s.w}px`,
                  left: `${s.left}%`,
                  top: `${s.top}%`,
                }}
                animate={{ opacity: [0, 0.7, 0], y: [0, s.drift, 0] }}
                transition={{
                  duration: s.duration,
                  repeat: Infinity,
                  delay: s.delay,
                }}
              />
            ))}

            {/* 텍스트 — 타이틀 바로 아래 */}
            <motion.div
              className="absolute left-0 right-0 top-[55%] z-20 text-center"
              animate={{ opacity: phase === "zooming" ? 0 : 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.p
                className="text-base font-medium tracking-[0.15em] text-white drop-shadow-lg"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                화면을 터치하세요
              </motion.p>
            </motion.div>

            {/* 줌인 시 화이트아웃 */}
            {phase === "zooming" && (
              <motion.div
                className="pointer-events-none absolute inset-0 z-20 bg-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeIn" }}
              />
            )}
          </motion.div>
        )}

        {/* ─── Phase 2: 점술사 선택 ─── */}
        {phase === "select" && (
          <motion.div
            key="select"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <FortunetellerSelect onSelect={handleFortunetellerSelect} />

            {/* 뒤로가기 */}
            <button
              onClick={() => setPhase("intro")}
              className="absolute left-4 top-4 z-30 rounded-full bg-black/20 px-3 py-1.5 text-xs text-white/60 backdrop-blur-sm transition-colors hover:bg-black/40 hover:text-white/90"
            >
              ← 뒤로
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 하단 고정 */}
      {phase === "intro" && (
        <footer className="absolute bottom-4 left-0 right-0 z-10 text-center text-[10px] text-stone-400/40">
          본 서비스는 오락 목적이며, 실제 미래를 예측하지 않습니다.
          {process.env.NODE_ENV === "development" && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                localStorage.removeItem("starlight_daily_reading");
                window.location.reload();
              }}
              className="ml-2 text-stone-400/40 underline hover:text-stone-500/60"
            >
              DEV 리셋
            </button>
          )}
        </footer>
      )}
    </main>
  );
}

export default function LandingPage() {
  return (
    <Suspense>
      <LandingContent />
    </Suspense>
  );
}
