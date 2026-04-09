"use client";

import { Suspense, useState, useCallback, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { Category, DeckStyle, DrawnCard, ThreeCardReadingResponse, SpreadPosition } from "@/types";
import { POSITION_LABELS } from "@/types";
import { drawThreeCards, getSpreadCount } from "@/lib/card-logic";
import CardBack from "@/components/reading/CardBack";
import { canDrawToday, recordMainReading } from "@/lib/daily-limit";
import CardSpread from "@/components/reading/CardSpread";
import ThreeCardFlip from "@/components/reading/ThreeCardFlip";
import BackgroundOverlay from "@/components/reading/BackgroundOverlay";
import { trackSpreadStart, trackCardsSelected, trackReadingRequest, trackReadingComplete } from "@/lib/analytics";

type Phase = "spread" | "flipping" | "revealed";

// 캐릭터별 카드 선택 유도 대사 (1장/2장/3장째)
const GUIDE_LINES: Record<DeckStyle, string[]> = {
  dark: [
    "과거의 카드를 골라. 답은 단순해.",
    "현재를 비추는 카드... 하나 더.",
    "마지막, 미래. 본질만 남겨.",
  ],
  pastel: [
    "과거의 카드부터 골라볼까~?",
    "좋아좋아, 현재 카드도 하나!",
    "마지막 미래 카드, 기대돼 ㅎㅎ",
  ],
  art_nouveau: [
    "과거를 비추는 카드... 여기 좀 봐봐.",
    "흥미로운데? 현재 카드도 하나 골라봐.",
    "마지막이야. 미래의 페이지를 열어봐.",
  ],
  minimal: [
    "과거의 흐름이 느껴져... 하나 골라봐.",
    "수정 구슬이 흔들려. 현재 카드를 골라.",
    "마지막 카드... 미래가 보여.",
  ],
};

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
    const count = getSpreadCount();
    setSpreadCount(count);
    trackSpreadStart(count);
  }, [router]);

  // 카드 선택 취소
  const handleCardDeselect = useCallback(
    (index: number) => {
      setSelectedIndices((prev) => prev.filter((i) => i !== index));
    },
    []
  );

  // 카드 선택 (3장까지)
  const handleCardSelect = useCallback(
    (index: number) => {
      const newSelected = [...selectedIndices, index];
      setSelectedIndices(newSelected);

      // 3장 모두 선택 시
      if (newSelected.length === 3) {
        const drawn = drawThreeCards();
        setDrawnCards(drawn);
        trackCardsSelected(drawn.map((d) => d.card.id));

        // 일일 제한 기록
        const mainCardId = drawn[1].card.id; // 현재 카드 기준
        recordMainReading(mainCardId, drawn[1].orientation);

        // AI 해석 프리페치 (재시도 1회 포함)
        trackReadingRequest(category);
        const readingStartTime = Date.now();
        const fetchReading = (retry = false) =>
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
            .then((res) => {
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.json();
            })
            .then((data) => {
              if (data.error) throw new Error(data.error);
              setReading(data);
              trackReadingComplete(category, Date.now() - readingStartTime);
            })
            .catch((err) => {
              console.error("Reading API error:", err);
              if (!retry) {
                setTimeout(() => fetchReading(true), 2000);
                return;
              }
              setReading({
                cards: drawn.map((d) => ({
                  position: d.position,
                  cardName: d.card.name_ko,
                  interpretation: d.card.upright.summary,
                })),
                story: "별빛이 잠시 흐려졌지만, 카드의 메시지는 전해드릴게요.",
                keyMessage: "카드가 당신에게 전하는 이야기를 읽어보세요.",
              });
            });
        fetchReading();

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

  const guideLines = GUIDE_LINES[deckStyle] || GUIDE_LINES.dark;
  const allSelected = selectedIndices.length >= 3;

  // 점술사별 테이블 배경 이미지
  const tableBg: Record<string, string> = {
    minimal: "/characters/table/luna.jpeg",
    art_nouveau: "/characters/table/kai.jpeg",
    dark: "/characters/table/jaei.jpeg",
    pastel: "/characters/table/noa.jpeg",
  };

  return (
    <main className="relative mx-auto flex min-h-dvh max-w-md flex-col overflow-hidden bg-neutral-100">
      {/* 점술사 배경 이미지 */}
      <div className="absolute inset-0 z-0">
        <img
          src={tableBg[deckStyle] || tableBg.dark}
          alt="점술사"
          className="h-full w-full object-cover"
        />
        {/* 하단 그라데이션 — 카드 영역이 잘 보이도록 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      <BackgroundOverlay active={phase !== "spread"} />

      {/* 선택된 카드 — 화면 최상단 고정, 3칸 그리드 */}
      {phase === "spread" && selectedIndices.length > 0 && (
        <div className="fixed left-0 right-0 top-[100px] z-[60] flex justify-center gap-[20px]">
          {(["past", "present", "future"] as const).map((pos, slotIdx) => {
            const cardIdx = selectedIndices[slotIdx];
            const hasCard = cardIdx !== undefined;

            return (
              <div key={pos} className="flex flex-col items-center">
                <p className={`mb-1 text-[11px] font-bold uppercase tracking-widest text-accent-gold/80 ${hasCard ? "opacity-100" : "opacity-30"}`}>
                  {POSITION_LABELS[pos]}
                </p>
                {hasCard ? (
                  <motion.button
                    className="w-[100px]"
                    initial={{ opacity: 0, y: 40, scale: 0.5 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    onClick={() => !allSelected && handleCardDeselect(cardIdx)}
                  >
                    <CardBack deckStyle={deckStyle} detailed />
                  </motion.button>
                ) : (
                  <div className="aspect-[9/16] w-[100px] rounded-lg border border-dashed border-amber-300/30" />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 뒤로가기 버튼 */}
      {phase === "spread" && (
        <button
          onClick={() => router.push("/?phase=select")}
          className="absolute left-4 top-4 z-20 rounded-full bg-black/30 px-3 py-1.5 text-xs text-white/70 backdrop-blur-sm transition-colors hover:bg-black/50 hover:text-white"
        >
          ← 점술사 선택
        </button>
      )}

      {/* 캐릭터 말풍선 — 화면 세로 센터 */}
      {phase === "spread" && !allSelected && (
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <motion.div
            key={selectedIndices.length}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative max-w-[260px] rounded-2xl bg-white/90 px-5 py-2.5 text-center text-xs font-medium text-stone-800 shadow-lg backdrop-blur-sm">
              {guideLines[selectedIndices.length]}
              <span className="ml-1 text-stone-400">({selectedIndices.length + 1}/3)</span>
              {/* 말풍선 꼬리 — 위쪽(캐릭터 방향) */}
              <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white/90" />
            </div>
          </motion.div>
        </div>
      )}

      {/* 카드 펼치기 + 선택 — 하단 공중 배치 */}
      {phase === "spread" && (
        <div className="relative z-10 mt-auto mb-[180px]">
          <CardSpread
            count={spreadCount}
            deckStyle={deckStyle}
            selectedIndices={selectedIndices}
            selectionsNeeded={3}
            onSelect={handleCardSelect}
            onDeselect={handleCardDeselect}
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

      {/* 로딩 — 카드 뒤집힌 후 AI 해석 대기 */}
      {phase === "revealed" && !reading && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative flex items-center justify-center">
            {/* 퍼지는 파동 링 */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute h-16 w-16 rounded-full border border-amber-300/40"
                initial={{ scale: 0.5, opacity: 0.8 }}
                animate={{ scale: 2.5, opacity: 0 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: "easeOut",
                }}
              />
            ))}
            {/* 중앙 빛나는 구슬 */}
            <motion.div
              className="relative h-12 w-12 rounded-full bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-400"
              animate={{
                scale: [1, 1.2, 1],
                boxShadow: [
                  "0 0 20px rgba(255,215,0,0.3)",
                  "0 0 40px rgba(255,215,0,0.6)",
                  "0 0 20px rgba(255,215,0,0.3)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.span
                className="absolute inset-0 flex items-center justify-center text-lg"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                ✦
              </motion.span>
            </motion.div>
          </div>
          <p className="relative text-sm font-medium text-amber-200/80">
            별빛이 카드를 해석하고 있어요...
          </p>
        </motion.div>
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
