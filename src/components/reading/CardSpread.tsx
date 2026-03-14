"use client";

import { motion } from "framer-motion";
import type { DeckStyle } from "@/types";
import CardBack from "./CardBack";
import { getCardRotation, getCardOffsetX } from "@/lib/card-logic";

interface CardSpreadProps {
  count: number;
  deckStyle: DeckStyle;
  selectedIndices: number[];
  selectionsNeeded: number;
  onSelect: (index: number) => void;
}

const POSITION_LABELS = ["과거", "현재", "미래"];

export default function CardSpread({
  count,
  deckStyle,
  selectedIndices,
  selectionsNeeded,
  onSelect,
}: CardSpreadProps) {
  const allSelected = selectedIndices.length >= selectionsNeeded;

  return (
    <div className="relative flex h-[340px] items-center justify-center">
      {/* 선택 안내 */}
      {!allSelected && (
        <motion.div
          className="absolute -top-8 left-0 right-0 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="inline-block whitespace-nowrap rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary-light">
            {POSITION_LABELS[selectedIndices.length]} 카드 선택 ({selectedIndices.length + 1}/3)
          </span>
        </motion.div>
      )}

      {Array.from({ length: count }).map((_, i) => {
        const rotation = getCardRotation(count, i);
        const offsetX = getCardOffsetX(count, i);
        const selectionOrder = selectedIndices.indexOf(i);
        const isSelected = selectionOrder !== -1;
        const isHidden = allSelected && !isSelected;

        return (
          <motion.button
            key={i}
            className="absolute w-[72px] cursor-pointer sm:w-[80px]"
            initial={{ opacity: 0, y: 60, rotate: 0 }}
            animate={{
              opacity: isHidden ? 0 : 1,
              y: isSelected ? -20 : 0,
              x: offsetX,
              rotate: isSelected ? 0 : rotation,
              scale: isHidden ? 0.8 : isSelected ? 1.05 : 1,
            }}
            whileHover={
              !isSelected && !allSelected
                ? { scale: 1.08, y: -10, zIndex: 20 }
                : undefined
            }
            whileTap={
              !isSelected && !allSelected ? { scale: 0.95 } : undefined
            }
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
              delay: allSelected ? 0 : i * 0.05,
            }}
            onClick={() => !isSelected && !allSelected && onSelect(i)}
            style={{
              zIndex: isSelected
                ? 20 + selectionOrder
                : count - Math.abs(i - Math.floor(count / 2)),
            }}
          >
            {/* 미세 떨림 */}
            <motion.div
              animate={
                !isSelected && !allSelected
                  ? { y: [0, -2, 0, 1, 0], rotate: [0, -0.5, 0, 0.5, 0] }
                  : undefined
              }
              transition={{
                duration: 3 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <CardBack deckStyle={deckStyle} />
              {/* 선택된 카드에 포지션 라벨 */}
              {isSelected && (
                <motion.div
                  className="absolute -bottom-6 left-0 right-0 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <span className="text-[10px] font-bold text-accent-gold">
                    {POSITION_LABELS[selectionOrder]}
                  </span>
                </motion.div>
              )}
            </motion.div>
          </motion.button>
        );
      })}
    </div>
  );
}
