"use client";

import { Suspense, useState, useCallback, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { Category, DeckStyle, DrawnCard, ThreeCardReadingResponse } from "@/types";
import { drawThreeCards, getSpreadCount } from "@/lib/card-logic";
import { canDrawToday, recordMainReading } from "@/lib/daily-limit";
import CardSpread from "@/components/reading/CardSpread";
import ThreeCardFlip from "@/components/reading/ThreeCardFlip";
import BackgroundOverlay from "@/components/reading/BackgroundOverlay";

type Phase = "spread" | "flipping" | "revealed";

function ReadingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const category = (searchParams.get("category") as Category) || "daily";
  const deckStyle = (searchParams.get("deck") as DeckStyle) || "art_nouveau";

  const [phase, setPhase] = useState<Phase>("spread");
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [reading, setReading] = useState<ThreeCardReadingResponse | null>(null);
  const [spreadCount, setSpreadCount] = useState(7);

  useEffect(() => {
    if (!canDrawToday()) {
      router.replace("/limit");
      return;
    }
    // 이전 결과 캐시 클리어
    sessionStorage.removeItem("starlight_result");
    setSpreadCount(getSpreadCount(window.innerWidth));
  }, [router]);

  // 카드 선택 (3장까지)
  const handleCardSelect = useCallback(
    (index: number) => {
      const newSelected = [...selectedIndices, index];
      setSelectedIndices(newSelected);

      // 3장 모두 선택 시
      if (newSelected.length === 3) {
        const drawn = drawThreeCards();
        setDrawnCards(drawn);

        // 일일 제한 기록
        const mainCardId = drawn[1].card.id; // 현재 카드 기준
        recordMainReading(mainCardId, drawn[1].orientation);

        // AI 해석 프리페치
        fetch("/api/reading", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cards: drawn.map((d) => ({
              cardId: d.card.id,
              orientation: d.orientation,
              position: d.position,
            })),
            category,
          }),
        })
          .then((res) => res.json())
          .then((data) => setReading(data))
          .catch(() =>
            setReading({
              cards: drawn.map((d) => ({
                position: d.position,
                cardName: d.card.name_ko,
                interpretation: d.card.upright.summary,
              })),
              story: "세 장의 카드가 당신의 과거, 현재, 미래를 비추고 있습니다.",
              keyMessage: "별빛이 당신의 여정을 밝히고 있습니다.",
            })
          );

        // 뒤집기 단계로 전환
        setTimeout(() => setPhase("flipping"), 800);
      }
    },
    [selectedIndices, category]
  );

  // 3장 모두 뒤집힘 → 결과 페이지 이동
  const handleAllFlipped = useCallback(() => {
    setPhase("revealed");
  }, []);

  // 결과 페이지로 이동
  useEffect(() => {
    if (phase === "revealed" && reading && drawnCards.length === 3) {
      sessionStorage.setItem(
        "starlight_result",
        JSON.stringify({
          drawnCards,
          reading,
          category,
          deckStyle,
        })
      );
      router.push("/result");
    }
  }, [phase, reading, drawnCards, category, deckStyle, router]);

  return (
    <main className="relative mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4">
      <BackgroundOverlay active={phase !== "spread"} />

      {/* 안내 텍스트 */}
      <AnimatePresence>
        {phase === "spread" && selectedIndices.length === 0 && (
          <motion.p
            className="mb-8 text-center text-sm text-muted"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            마음을 가다듬고, 3장의 카드를 선택하세요
          </motion.p>
        )}
      </AnimatePresence>

      {/* 카드 펼치기 + 선택 */}
      {phase === "spread" && (
        <div className="relative z-10">
          <CardSpread
            count={spreadCount}
            deckStyle={deckStyle}
            selectedIndices={selectedIndices}
            selectionsNeeded={3}
            onSelect={handleCardSelect}
          />
        </div>
      )}

      {/* 3카드 순차 뒤집기 */}
      {phase === "flipping" && drawnCards.length === 3 && (
        <div className="relative z-10">
          <ThreeCardFlip
            drawnCards={drawnCards}
            deckStyle={deckStyle}
            onAllFlipped={handleAllFlipped}
          />
        </div>
      )}

      {/* 로딩 */}
      {phase === "revealed" && !reading && (
        <motion.p
          className="mt-6 text-sm text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          별빛이 해석을 준비하고 있어요...
        </motion.p>
      )}
    </main>
  );
}

export default function ReadingPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center">
          <p className="text-sm text-muted">카드를 준비하고 있어요...</p>
        </main>
      }
    >
      <ReadingContent />
    </Suspense>
  );
}
