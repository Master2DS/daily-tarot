"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { DeckStyle, TarotCard, Orientation } from "@/types";
import { drawCard } from "@/lib/card-logic";
import { canDrawBonus, recordBonusReading } from "@/lib/daily-limit";
import { trackBonusCTAClick } from "@/lib/analytics";
import CardPlaceholder from "@/components/reading/CardPlaceholder";

interface BonusCardCTAProps {
  excludeCardIds: string[];
  deckStyle: DeckStyle;
}

export default function BonusCardCTA({
  excludeCardIds,
  deckStyle,
}: BonusCardCTAProps) {
  const [bonusCard, setBonusCard] = useState<{
    card: TarotCard;
    orientation: Orientation;
  } | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  if (!canDrawBonus() && !bonusCard) return null;

  const handleDraw = () => {
    trackBonusCTAClick();
    const drawn = drawCard(excludeCardIds);
    setBonusCard(drawn);
    recordBonusReading();
    setTimeout(() => setIsRevealed(true), 600);
  };

  return (
    <AnimatePresence mode="wait">
      {!bonusCard ? (
        <motion.div
          key="cta"
          className="flex w-full flex-col items-center gap-2.5"
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <p className="text-center font-haesomchae text-base text-[#655545]">
            🍀 숨은 카드가 기다리고 있어요
          </p>
          <button
            onClick={handleDraw}
            className="w-full rounded-full border border-[rgba(80,155,16,0.4)] bg-[#7fc550] py-3 text-sm font-bold text-white/90 shadow-[0px_0px_3.4px_0.7px_rgba(139,92,246,0.03)] transition-colors hover:bg-[#6db344]"
          >
            🍀 행운 카드 뽑기
          </button>
          <p className="text-[10px] text-[#17181b]/40">
            오늘의 추가 메세지! 보너스 카드 1장
          </p>
        </motion.div>
      ) : (
        <motion.div
          key="result"
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-green-500/60">
            🍀 오늘의 행운 카드
          </p>

          <motion.div
            className="w-[120px]"
            initial={{ rotateY: 180, scale: 0.8 }}
            animate={{
              rotateY: isRevealed ? 0 : 180,
              scale: 1,
            }}
            transition={{ duration: 0.6, type: "spring" }}
            style={{ perspective: 1000 }}
          >
            <CardPlaceholder
              card={bonusCard.card}
              deckStyle={deckStyle}
              orientation={bonusCard.orientation}
              className="shadow-lg shadow-green-500/20"
            />
          </motion.div>

          <AnimatePresence>
            {isRevealed && (
              <motion.div
                className="mt-4 max-w-sm text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-sm font-semibold text-[#655545]">
                  {bonusCard.card.name_ko}
                </p>
                <p className="mt-1 text-xs text-[#626680]">
                  {bonusCard.orientation === "upright"
                    ? "정위치"
                    : "역위치"}
                </p>
                <p className="mt-2 font-haesomchae text-base leading-relaxed text-[#0c0a09]">
                  {bonusCard.orientation === "upright"
                    ? bonusCard.card.upright.summary
                    : bonusCard.card.reversed.summary}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
