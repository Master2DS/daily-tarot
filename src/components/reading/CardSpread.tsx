"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import type { DeckStyle } from "@/types";
import CardBack from "./CardBack";

interface CardSpreadProps {
  count: number;
  deckStyle: DeckStyle;
  selectedIndices: number[];
  selectionsNeeded: number;
  onSelect: (index: number) => void;
  onDeselect: (index: number) => void;
}

const POSITION_LABELS = ["과거", "현재", "미래"];
const TOTAL_ARC = 300;
const ARC_RADIUS = 350;
const VISIBLE_ARC = 140;

/* ── 개별 카드 ── */
function SpreadCard({
  index,
  angle,
  deckStyle,
  isSelected,
  isHidden,
  allSelected,
  spreadComplete,
  onSelect,
}: {
  index: number;
  angle: number;
  deckStyle: DeckStyle;
  isSelected: boolean;
  isHidden: boolean;
  allSelected: boolean;
  spreadComplete: boolean;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const canHover = !isSelected && !allSelected;
  const isHover = canHover && hovered;

  return (
    <motion.button
      className="absolute cursor-pointer"
      onPointerEnter={() => canHover && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      style={{
        width: 90,
        transformOrigin: `50% ${ARC_RADIUS}px`,
        zIndex: isHover ? 50 : index,
        filter: isHover
          ? "drop-shadow(0 0 14px rgba(255,215,0,0.6)) brightness(1.2)"
          : "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
        transition: "filter 0.15s ease",
      }}
      initial={spreadComplete ? { rotate: angle, scale: 1, opacity: 1, y: 0 } : { rotate: 0, scale: 0.3, opacity: 0, y: 200 }}
      animate={{
        rotate: angle,
        scale: 1,
        opacity: 1,
        y: 0,
      }}
      whileTap={canHover ? { scale: 0.95 } : undefined}
      transition={spreadComplete
        ? { type: "spring", stiffness: 300, damping: 30 }
        : { type: "spring", stiffness: 250, damping: 20, delay: index * 0.02 }
      }
      onClick={onSelect}
    >
      <CardBack deckStyle={deckStyle} />
    </motion.button>
  );
}

/* ── 메인 스프레드 ── */
export default function CardSpread({
  count,
  deckStyle,
  selectedIndices,
  selectionsNeeded,
  onSelect,
  onDeselect,
}: CardSpreadProps) {
  const allSelected = selectedIndices.length >= selectionsNeeded;
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const offsetRef = useRef(0);
  const maxOffset = TOTAL_ARC / 2;

  // 초기 펼침 애니메이션 완료 추적
  const [spreadComplete, setSpreadComplete] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSpreadComplete(true), count * 20 + 600);
    return () => clearTimeout(timer);
  }, [count]);

  const clamp = useCallback(
    (v: number) => Math.max(-maxOffset, Math.min(maxOffset, v)),
    [maxOffset]
  );

  // ── 부드러운 보간 애니메이션 ──
  const targetOffset = useRef(0);
  const animating = useRef(false);

  const animateTo = useCallback((target: number) => {
    targetOffset.current = clamp(target);
    if (animating.current) return;
    animating.current = true;
    const step = () => {
      const diff = targetOffset.current - offsetRef.current;
      if (Math.abs(diff) < 0.3) {
        offsetRef.current = targetOffset.current;
        setOffset(targetOffset.current);
        animating.current = false;
        return;
      }
      // lerp — 매 프레임 12% 접근
      offsetRef.current += diff * 0.12;
      setOffset(offsetRef.current);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [clamp]);

  // ── 마우스 휠 (PC) ──
  useEffect(() => {
    const el = containerRef.current;
    if (!el || allSelected) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      animateTo(targetOffset.current - delta * 0.2);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [allSelected, animateTo]);

  // ── 터치 스와이프 (모바일) ──
  const touchStartX = useRef(0);
  const touchStartOffset = useRef(0);
  const touchLastX = useRef(0);
  const touchLastTime = useRef(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartOffset.current = offsetRef.current;
    touchLastX.current = touch.clientX;
    touchLastTime.current = Date.now();
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    const dx = touch.clientX - touchStartX.current;
    const angleDelta = (dx / window.innerWidth) * VISIBLE_ARC;
    const newOffset = clamp(touchStartOffset.current + angleDelta);
    offsetRef.current = newOffset;
    setOffset(newOffset);

    touchLastX.current = touch.clientX;
    touchLastTime.current = Date.now();
  }, [clamp]);

  const handleTouchEnd = useCallback(() => {
    // 관성
    const dt = Date.now() - touchLastTime.current;
    if (dt < 100) {
      const v = (touchLastX.current - touchStartX.current) / (Date.now() - touchLastTime.current + dt);
      if (Math.abs(v) > 0.3) {
        const momentum = v * 60;
        const target = clamp(offsetRef.current + momentum);
        const start = offsetRef.current;
        const diff = target - start;
        const duration = 350;
        const t0 = Date.now();
        const step = () => {
          const p = Math.min((Date.now() - t0) / duration, 1);
          const ease = 1 - (1 - p) * (1 - p);
          const cur = start + diff * ease;
          offsetRef.current = cur;
          setOffset(cur);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }
  }, [clamp]);

  // ── 좌우 버튼 (PC 보조) ──
  const nudge = useCallback((dir: number) => {
    animateTo(offsetRef.current + dir * 25);
  }, [animateTo]);

  const atStart = offset <= -maxOffset + 5;
  const atEnd = offset >= maxOffset - 5;

  return (
    <div
      ref={containerRef}
      className="relative flex justify-center select-none"
      style={{
        height: 220,
        perspective: "800px",
        perspectiveOrigin: "50% -100px",
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 좌우 버튼 */}
      {!allSelected && (
        <>
          {!atStart && (
            <button
              onClick={() => nudge(-1)}
              className="absolute left-1 top-1/2 z-40 -translate-y-1/2 rounded-full bg-black/30 px-2 py-3 text-white/60 backdrop-blur-sm transition hover:bg-black/50 hover:text-white"
            >
              ‹
            </button>
          )}
          {atStart && (
            <div className="pointer-events-none absolute left-2 top-1/2 z-40 -translate-y-1/2 rounded-full bg-black/30 px-2 py-1 text-[10px] text-white/50 backdrop-blur-sm">
              끝
            </div>
          )}
          {!atEnd && (
            <button
              onClick={() => nudge(1)}
              className="absolute right-1 top-1/2 z-40 -translate-y-1/2 rounded-full bg-black/30 px-2 py-3 text-white/60 backdrop-blur-sm transition hover:bg-black/50 hover:text-white"
            >
              ›
            </button>
          )}
          {atEnd && (
            <div className="pointer-events-none absolute right-2 top-1/2 z-40 -translate-y-1/2 rounded-full bg-black/30 px-2 py-1 text-[10px] text-white/50 backdrop-blur-sm">
              끝
            </div>
          )}
        </>
      )}

      {/* 마우스 휠 안내 (PC) */}
      {!allSelected && offset === 0 && (
        <motion.div
          className="pointer-events-none absolute -top-8 z-50 text-[10px] text-white/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          스크롤로 카드를 돌려보세요
        </motion.div>
      )}

      {/* 선택된 카드 — 뉘임 밖, 상단에 정면으로 표시 (클릭으로 취소) */}
      {selectedIndices.length > 0 && (
        <div className="absolute -top-[280px] left-0 right-0 z-[60] flex justify-center gap-3">
          {selectedIndices.map((cardIdx, order) => (
            <motion.button
              key={cardIdx}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 100, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: order * 0.1 }}
              onClick={() => !allSelected && onDeselect(cardIdx)}
              title="다시 누르면 선택 취소"
            >
              <div className="relative w-[80px]">
                <CardBack deckStyle={deckStyle} detailed />
                {!allSelected && (
                  <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500/80 text-[8px] text-white">
                    ✕
                  </div>
                )}
              </div>
              <span className="mt-1.5 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur-sm">
                {POSITION_LABELS[order]}
              </span>
            </motion.button>
          ))}
        </div>
      )}

      {/* 부채꼴 카드 — 뉘임 적용 */}
      <div
        className="absolute"
        style={{
          width: 90,
          left: "50%",
          transform: "translateX(-50%) rotateX(68deg)",
          transformStyle: "preserve-3d",
          top: 0,
        }}
      >
        {Array.from({ length: count }).map((_, i) => {
          const selectionOrder = selectedIndices.indexOf(i);
          const isSelected = selectionOrder !== -1;
          const baseAngle = count === 1
            ? 0
            : -TOTAL_ARC / 2 + (TOTAL_ARC / (count - 1)) * i;
          const angle = baseAngle + offset;

          // 뷰포트 밖 + 선택된 카드는 아예 렌더링하지 않음 (78장 최적화)
          const isHidden = (allSelected && !isSelected) || isSelected;
          if (isHidden || isSelected) return null;
          if (Math.abs(angle) > VISIBLE_ARC) return null;

          return (
            <SpreadCard
              key={i}
              index={i}
              angle={angle}
              deckStyle={deckStyle}
              isSelected={false}
              isHidden={false}
              allSelected={allSelected}
              spreadComplete={spreadComplete}
              onSelect={() => !allSelected && !isSelected && onSelect(i)}
            />
          );
        })}
      </div>
    </div>
  );
}
