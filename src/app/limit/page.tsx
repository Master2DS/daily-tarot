"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getResetTimeMs, getTodayReading } from "@/lib/daily-limit";
import { getCardById } from "@/data/tarot-cards";
import { trackDailyLimitReached } from "@/lib/analytics";

function formatTime(ms: number): string {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function LimitPage() {
  const router = useRouter();
  const [remaining, setRemaining] = useState(getResetTimeMs());
  const [todayCard, setTodayCard] = useState<string | null>(null);

  useEffect(() => {
    trackDailyLimitReached();
    const todayData = getTodayReading();
    if (todayData) {
      const card = getCardById(todayData.cardId);
      if (card) {
        setTodayCard(card.name_ko);
      }
    }

    const interval = setInterval(() => {
      const ms = getResetTimeMs();
      if (ms <= 0) {
        router.push("/?phase=select");
        return;
      }
      setRemaining(ms);
    }, 1000);

    return () => clearInterval(interval);
  }, [router]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-2 text-4xl">🌙</p>
        <h1 className="mb-3 text-xl font-bold">
          오늘의 카드는 이미 확인하셨어요
        </h1>

        {todayCard && (
          <p className="mb-6 text-sm text-muted">
            오늘 뽑은 카드:{" "}
            <span className="text-primary-light font-medium">{todayCard}</span>
          </p>
        )}

        <div className="mb-8 rounded-2xl border border-surface-light bg-surface/60 px-8 py-6">
          <p className="mb-2 text-xs text-muted">다음 카드까지</p>
          <p className="text-3xl font-bold tabular-nums text-primary-light">
            {formatTime(remaining)}
          </p>
        </div>

        <p className="mb-6 text-sm text-muted">
          내일 자정이 지나면 새로운 카드를 뽑을 수 있어요
        </p>

        <button
          onClick={() => router.push("/?phase=select")}
          className="rounded-full bg-surface-light px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-light/80"
        >
          홈으로 돌아가기
        </button>
      </motion.div>
    </main>
  );
}
