"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import type {
  DrawnCard,
  DeckStyle,
  Category,
  ThreeCardReadingResponse,
} from "@/types";
import { CATEGORY_LABELS, POSITION_LABELS } from "@/types";
import CardPlaceholder from "@/components/reading/CardPlaceholder";
import SecondOpinionCTA from "@/components/result/SecondOpinionCTA";
import BonusCardCTA from "@/components/result/BonusCardCTA";
import ShareButtons from "@/components/result/ShareButtons";
import { trackResultView, trackSecondOpinionClick } from "@/lib/analytics";

interface ResultData {
  drawnCards: DrawnCard[];
  reading: ThreeCardReadingResponse;
  category: Category;
  deckStyle: DeckStyle;
}

const OTHER_TELLER_NAMES: Record<Category, { name: string; icon: string }> = {
  daily: { name: "노아", icon: "🩷" },
  love: { name: "루나", icon: "🔮" },
  career: { name: "재이", icon: "🃏" },
  finance: { name: "카이", icon: "📜" },
};

export default function ResultPage() {
  const router = useRouter();
  const [data, setData] = useState<ResultData | null>(null);
  const [secondOpinion, setSecondOpinion] = useState<string | null>(null);
  const [secondLoading, setSecondLoading] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("starlight_result");
    if (!raw) {
      router.replace("/");
      return;
    }
    const parsed = JSON.parse(raw);
    setData(parsed);
    trackResultView(parsed.category);
  }, [router]);

  const handleSecondOpinion = useCallback(async () => {
    if (!data || secondOpinion) return;
    setSecondLoading(true);
    trackSecondOpinionClick(data.category);

    try {
      const res = await fetch("/api/second-opinion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cards: data.drawnCards.map((d) => ({
            cardId: d.card.id,
            orientation: d.orientation,
            position: d.position,
          })),
          category: data.category,
        }),
      });
      const result = await res.json();
      setSecondOpinion(result.opinion);
    } catch {
      setSecondOpinion("지금은 다른 점술사가 자리를 비웠어요.");
    } finally {
      setSecondLoading(false);
    }
  }, [data, secondOpinion]);

  if (!data) return null;

  const { drawnCards, reading, category, deckStyle } = data;
  const otherTeller = OTHER_TELLER_NAMES[category];

  const tableBg: Record<string, string> = {
    minimal: "/characters/table/luna.jpeg",
    art_nouveau: "/characters/table/kai.jpeg",
    dark: "/characters/table/jaei.jpeg",
    pastel: "/characters/table/noa.jpeg",
  };

  return (
    <main className="relative mx-auto min-h-dvh max-w-md overflow-hidden">
      {/* 캐릭터 배경 — 선택 화면과 동일 구조 */}
      <div className="absolute inset-0 z-0">
        <img
          src={tableBg[deckStyle] || tableBg.dark}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      <div className="relative z-10 px-4 py-8">
      {/* 카테고리 */}
      <motion.p
        className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {CATEGORY_LABELS[category]} · 3카드 스프레드
      </motion.p>

      {/* 3카드 표시 */}
      <div className="mb-8 flex items-start justify-center gap-2.5 sm:gap-3">
        {drawnCards.map((drawn, i) => (
          <motion.div
            key={drawn.position}
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
          >
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-accent-gold/70">
              {POSITION_LABELS[drawn.position]}
            </p>
            <div className="w-[120px] sm:w-[135px]">
              <CardPlaceholder
                card={drawn.card}
                deckStyle={deckStyle}
                orientation={drawn.orientation}
                className="shadow-lg shadow-primary/10"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* 각 카드 해석 */}
      <div className="mb-6 space-y-4">
        {reading.cards.map((cardReading, i) => (
          <motion.div
            key={cardReading.position}
            className="rounded-xl border border-surface-light bg-surface/60 px-4 py-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.2 }}
          >
            <div className="mb-1.5 flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent-gold">
                {POSITION_LABELS[cardReading.position as keyof typeof POSITION_LABELS]}
              </span>
              <span className="text-xs text-muted">
                {cardReading.cardName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/80">
              {cardReading.interpretation}
            </p>
          </motion.div>
        ))}
      </div>

      {/* 스토리 */}
      {reading.story && (
        <motion.div
          className="mb-6 rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-primary-light/60">
            카드의 흐름
          </p>
          <p className="text-sm leading-relaxed text-foreground/80">
            {reading.story}
          </p>
        </motion.div>
      )}

      {/* 핵심 메시지 */}
      <motion.div
        className="mb-6 rounded-2xl border border-accent-gold/20 bg-accent-gold/5 px-5 py-4 text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-accent-gold/60">
          오늘의 핵심 메시지
        </p>
        <p className="mt-2 text-sm font-semibold text-accent-gold sm:text-base">
          ✨ {reading.keyMessage}
        </p>
      </motion.div>

      {/* 다른 점술사 의견 */}
      {!secondOpinion && (
        <SecondOpinionCTA
          currentCategory={category}
          onRequest={handleSecondOpinion}
          disabled={secondLoading}
        />
      )}

      {/* 세컨드 오피니언 결과 */}
      {secondOpinion && (
        <motion.div
          className="mt-6 rounded-2xl border border-accent-rose/20 bg-accent-rose/5 px-5 py-4"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-accent-rose/60">
            {otherTeller.icon} {otherTeller.name}의 다른 관점
          </p>
          <p className="text-sm leading-relaxed text-foreground/80">
            {secondOpinion}
          </p>
        </motion.div>
      )}

      {/* 숨은 행운 카드 */}
      <BonusCardCTA
        excludeCardIds={drawnCards.map((d) => d.card.id)}
        deckStyle={deckStyle}
      />

      {/* SNS 공유 */}
      <ShareButtons
        cardName={drawnCards.map((d) => d.card.name_ko).join(" · ")}
        keyMessage={reading.keyMessage}
        category={category}
        reading={reading}
      />

      {/* 홈으로 */}
      <motion.div
        className="mt-10 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <button
          onClick={() => router.push("/?phase=select")}
          className="text-xs text-muted underline underline-offset-4 transition-colors hover:text-foreground"
        >
          점술사 선택으로 돌아가기
        </button>
      </motion.div>

      <footer className="mt-8 pb-6 text-center text-[10px] text-white/20">
        본 서비스는 오락 목적이며, 실제 미래를 예측하지 않습니다.
      </footer>
      </div>
    </main>
  );
}
