"use client";

import { motion } from "framer-motion";
import type { DeckStyle } from "@/types";
import CardBack from "./CardBack";
import { getCardRotation, getCardOffsetX, getCardOffsetY } from "@/lib/card-logic";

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
    <div className="relative flex h-[340px] items-end justify-center">
      {/* 말풍선은 reading 페이지에서 렌더링 */}

      {Array.from({ length: count }).map((_, i) => {
        const rotation = getCardRotation(count, i);
        const offsetX = getCardOffsetX(count, i);
        const offsetY = getCardOffsetY(count, i);
        const selectionOrder = selectedIndices.indexOf(i);
        const isSelected = selectionOrder !== -1;
        const isHidden = allSelected && !isSelected;

        return (
          <motion.button
            key={i}
            className="absolute w-[90px] cursor-pointer sm:w-[100px]"
            initial={{ opacity: 0, y: 80, rotate: 0 }}
            animate={{
              opacity: isHidden ? 0 : 1,
              y: isSelected ? -60 : offsetY,
              x: offsetX,
              rotate: isSelected ? 0 : rotation,
              scale: isHidden ? 0.8 : isSelected ? 1.1 : 1,
            }}
            whileHover={
              !isSelected && !allSelected
                ? { scale: 1.08, y: offsetY - 12, zIndex: 20 }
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
              filter: !isSelected && !allSelected ? "drop-shadow(0 8px 16px rgba(0,0,0,0.4))" : undefined,
            }}
          >
            {/* 공중 둥둥 떠있는 애니메이션 */}
            <motion.div
              animate={
                !isSelected && !allSelected
                  ? { y: [0, -6, 0, -3, 0], rotate: [0, -0.5, 0, 0.5, 0] }
                  : undefined
              }
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <CardBack deckStyle={deckStyle} />
              {/* 선택된 카드에 포지션 라벨 */}
              {isSelected && (
                <motion.div
                  className="absolute -bottom-7 left-0 right-0 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <span className="rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur-sm">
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
