"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { DrawnCard, DeckStyle } from "@/types";
import { POSITION_LABELS } from "@/types";
import CardBack from "./CardBack";
import CardPlaceholder from "./CardPlaceholder";
import ParticleEffect from "./ParticleEffect";

interface ThreeCardFlipProps {
  drawnCards: DrawnCard[];
  deckStyle: DeckStyle;
  onAllFlipped: () => void;
}

export default function ThreeCardFlip({
  drawnCards,
  deckStyle,
  onAllFlipped,
}: ThreeCardFlipProps) {
  const [flippedCount, setFlippedCount] = useState(0);
  const [showParticles, setShowParticles] = useState<number | null>(null);

  // 순차 뒤집기: 0.8초 간격
  useEffect(() => {
    if (flippedCount >= 3) {
      setTimeout(onAllFlipped, 600);
      return;
    }

    const delay = flippedCount === 0 ? 500 : 1200;
    const timer = setTimeout(() => {
      setShowParticles(flippedCount);
      setFlippedCount((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [flippedCount, onAllFlipped]);

  // 파티클 자동 해제
  useEffect(() => {
    if (showParticles === null) return;
    const timer = setTimeout(() => setShowParticles(null), 800);
    return () => clearTimeout(timer);
  }, [showParticles]);

  return (
    <div className="flex items-start justify-center gap-3 sm:gap-4">
      {drawnCards.map((drawn, i) => {
        const isFlipped = i < flippedCount;

        return (
          <motion.div
            key={drawn.position}
            className="relative flex flex-col items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.4 }}
          >
            {/* 포지션 라벨 */}
            <motion.p
              className="mb-2 text-[11px] font-bold uppercase tracking-widest text-accent-gold/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.15 + 0.2 }}
            >
              {POSITION_LABELS[drawn.position]}
            </motion.p>

            {/* 카드 */}
            <div className="perspective-1000 w-[120px] sm:w-[130px]">
              <motion.div
                className="preserve-3d relative"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{
                  duration: 0.9,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              >
                {/* 뒷면 */}
                <div
                  className="backface-hidden"
                  style={{
                    visibility: isFlipped ? "hidden" : "visible",
                  }}
                >
                  <CardBack deckStyle={deckStyle} detailed />
                </div>

                {/* 앞면 */}
                <div
                  className="backface-hidden absolute inset-0"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <CardPlaceholder
                    card={drawn.card}
                    deckStyle={deckStyle}
                    orientation={drawn.orientation}
                  />
                </div>
              </motion.div>

              {/* 파티클 */}
              {showParticles === i && (
                <ParticleEffect active deckStyle={deckStyle} />
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
