"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { TarotCard, DeckStyle, Orientation } from "@/types";
import CardBack from "./CardBack";
import CardPlaceholder from "./CardPlaceholder";

interface CardFlipProps {
  card: TarotCard;
  orientation: Orientation;
  deckStyle: DeckStyle;
  onFlipComplete: () => void;
}

export default function CardFlip({
  card,
  orientation,
  deckStyle,
  onFlipComplete,
}: CardFlipProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFront, setShowFront] = useState(false);

  const startFlip = () => {
    if (isFlipped) return;
    setIsFlipped(true);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Phase 3: 기대감 조성 후 자동 뒤집기 */}
      <motion.div
        className="perspective-1000 w-44 sm:w-52"
        initial={{ scale: 1 }}
        animate={{ scale: isFlipped ? [1, 1.05, 1] : 1 }}
        transition={{ duration: 0.3, delay: isFlipped ? 0.9 : 0 }}
        onAnimationComplete={() => {
          if (!isFlipped) {
            // 카드 선택 후 0.3초 뒤 자동 뒤집기
            setTimeout(startFlip, 300);
          }
        }}
      >
        <motion.div
          className="preserve-3d relative"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{
            duration: 1,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          onUpdate={(latest) => {
            const rotateY = typeof latest.rotateY === "number" ? latest.rotateY : 0;
            if (rotateY > 90 && !showFront) {
              setShowFront(true);
            }
          }}
          onAnimationComplete={() => {
            if (isFlipped) {
              onFlipComplete();
            }
          }}
        >
          {/* 뒷면 */}
          <div className={`backface-hidden ${showFront ? "invisible" : ""}`}>
            <CardBack deckStyle={deckStyle} detailed />
          </div>

          {/* 앞면 */}
          <div
            className="backface-hidden absolute inset-0"
            style={{ transform: "rotateY(180deg)" }}
          >
            <CardPlaceholder
              card={card}
              deckStyle={deckStyle}
              orientation={orientation}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
