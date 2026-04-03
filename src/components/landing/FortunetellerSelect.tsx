"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { DeckStyle, Category } from "@/types";
import { CATEGORY_LABELS } from "@/types";
import { trackFortunetellerSelect } from "@/lib/analytics";

interface Fortuneteller {
  key: DeckStyle;
  category: Category;
  name: string;
  title: string;
  desc: string;
  video: string;
  /** 원본 이미지(4096x4096) 기준 캐릭터 영역 (%) */
  pos: { left: string; top: string; width: string; height: string };
  accentColor: string;
}

// 크롭 좌표 기반 (세로형 4096x6420)
// luna:   (0,    1700, 1100, 4400)
// kai:    (1050, 1650, 2250, 4400)
// jaei: (2200, 1700, 3100, 4400)
// noa:    (3050, 1700, 4096, 4400)
const fortunetellers: Fortuneteller[] = [
  {
    key: "minimal",
    category: "finance",
    name: "루나",
    title: "CRYSTAL SEER",
    desc: "수정 구슬에 비친 금전의 흐름을 읽어드려요",
    video: "/characters/videos/luna_idle.mp4",
    pos: { left: "-0.03%", top: "26.5%", width: "26.9%", height: "42.1%" },
    accentColor: "rgba(148,163,184,0.5)",
  },
  {
    key: "art_nouveau",
    category: "career",
    name: "카이",
    title: "ANCIENT SCHOLAR",
    desc: "별자리 고서에서 커리어의 답을 찾아드려요",
    video: "/characters/videos/kai_idle.mp4",
    pos: { left: "26.37%", top: "25.7%", width: "27.83%", height: "42.83%" },
    accentColor: "rgba(217,170,80,0.5)",
  },
  {
    key: "dark",
    category: "daily",
    name: "재이",
    title: "JUST TAROT",
    desc: "군더더기 없이, 오늘의 본질만 말해줄게",
    video: "/characters/videos/jaei_idle.mp4",
    pos: { left: "53.7%", top: "26.5%", width: "22%", height: "42.1%" },
    accentColor: "rgba(168,85,247,0.5)",
  },
  {
    key: "pastel",
    category: "love",
    name: "노아",
    title: "PALM READER",
    desc: "당신의 손 위에 새겨진 사랑을 읽어드려요",
    video: "/characters/videos/noa_idle.mp4",
    pos: { left: "74.5%", top: "26.5%", width: "25.5%", height: "42.1%" },
    accentColor: "rgba(244,114,182,0.5)",
  },
];

// 캐릭터별 말풍선 대사
const BUBBLES: string[][] = [
  // 루나
  ["...별이 말해주고 있어", "수정 구슬이 흔들려", "오늘 뭔가 올 듯...?", "느낌이 쎄한데"],
  // 카이
  ["이 페이지에 답이 있어", "고서가 반응하고 있어", "음... 흥미로운데?", "여기 좀 봐봐"],
  // 재이
  ["...그렇네", "카드가 말하고 있어", "본질은 하나야", "답은 단순해"],
  // 노아
  ["메모해둘게~", "이 조합 처음 봐!", "오늘 운세 좋을 듯?", "기대해도 됨 ㅎ"],
];

// 말풍선 위치 (캐릭터 머리 위쯤, 세로형 기준 %)
// 카드 아래, 캐릭터 머리 바로 위
const BUBBLE_POS = [
  { left: "5%", top: "35%" },
  { left: "30%", top: "34%" },
  { left: "55%", top: "35%" },
  { left: "77%", top: "35%" },
];

interface Props {
  onSelect: (deck: DeckStyle, category: Category) => void;
}

export default function FortunetellerSelect({ onSelect }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  // 말풍선: { charIdx, text } or null
  const [bubble, setBubble] = useState<{ idx: number; text: string } | null>(null);

  const showRandomBubble = useCallback(() => {
    const idx = Math.floor(Math.random() * 4);
    const texts = BUBBLES[idx];
    const text = texts[Math.floor(Math.random() * texts.length)];
    setBubble({ idx, text });
    // 2.5초 후 사라짐
    setTimeout(() => setBubble(null), 2500);
  }, []);

  useEffect(() => {
    // 1.5초 후 첫 말풍선, 이후 3~5초 랜덤 간격
    const firstTimeout = setTimeout(showRandomBubble, 1500);
    const interval = setInterval(() => {
      showRandomBubble();
    }, 3000 + Math.random() * 2000);
    return () => {
      clearTimeout(firstTimeout);
      clearInterval(interval);
    };
  }, [showRandomBubble]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const ft = fortunetellers[idx];
    trackFortunetellerSelect(ft.name, ft.key);
    setTimeout(() => onSelect(ft.key, ft.category), 1000);
  };

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-black">
      {/* 이미지 — 전체 화면 */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        {/* 이미지가 컨테이너 크기를 결정 — 영상은 이 위에 % 기반 배치 */}
        <div className="relative flex h-full items-center justify-center">
          <img
            src="/characters/concept-select.webp"
            alt="네 명의 점술사"
            className="h-full w-auto max-w-none"
          />

          {/* 캐릭터 idle 영상 오버레이 */}
          {fortunetellers.map((ft) => (
            <div key={`vid-${ft.key}`} className="absolute" style={ft.pos}>
              <video
                src={ft.video}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          ))}

          {/* 말풍선 */}
          <AnimatePresence>
            {bubble && selected === null && (
              <motion.div
                key={`bubble-${bubble.idx}-${bubble.text}`}
                className="pointer-events-none absolute z-30"
                style={{ left: BUBBLE_POS[bubble.idx].left, top: BUBBLE_POS[bubble.idx].top }}
                initial={{ opacity: 0, y: 8, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative rounded-xl bg-white/90 px-3 py-1.5 text-[10px] font-medium text-stone-800 shadow-lg backdrop-blur-sm">
                  {bubble.text}
                  {/* 말풍선 꼬리 */}
                  <div className="absolute -bottom-1.5 left-4 h-3 w-3 rotate-45 bg-white/90" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 하단 힌트 — 이미지 위에 오버레이 */}
          <AnimatePresence>
            {hovered === null && selected === null && (
              <motion.p
                key="hint"
                className="absolute inset-x-0 top-[12%] z-10 text-center text-xs text-white/50"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                exit={{ opacity: 0 }}
              >
                점술사를 터치해 선택하세요
              </motion.p>
            )}
          </AnimatePresence>

          {/* 캐릭터 히트 영역 */}
          {fortunetellers.map((ft, i) => (
            <motion.button
              key={`hit-${ft.key}`}
              className="absolute z-20"
              style={ft.pos}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              onTouchStart={() => setHovered(i)}
              onClick={() => handleSelect(i)}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div
                className="absolute inset-0 rounded-xl"
                animate={{
                  boxShadow: hovered === i
                    ? `0 0 30px ${ft.accentColor}, inset 0 0 20px ${ft.accentColor}`
                    : "0 0 0px transparent",
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          ))}

          {/* 캐릭터 정보 — 이미지 하단에 오버레이 */}
          <AnimatePresence>
            {hovered !== null && selected === null && (
              <motion.div
                key={`info-${hovered}`}
                className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/50 to-transparent px-6 pb-6 pt-16 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="mb-0.5 text-[10px] tracking-[0.2em] text-amber-300/70">
                  {fortunetellers[hovered].title}
                </p>
                <p className="text-xl font-bold text-white">
                  {fortunetellers[hovered].name}
                </p>
                <p className="mt-0.5 text-xs font-medium text-primary/80">
                  {CATEGORY_LABELS[fortunetellers[hovered].category]}
                </p>
                <p className="mt-1 text-xs text-white/60">
                  {fortunetellers[hovered].desc}
                </p>
                <motion.button
                  className="mt-3 rounded-full bg-white/15 px-8 py-2.5 text-sm font-medium text-white backdrop-blur-sm"
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.25)" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelect(hovered)}
                >
                  {fortunetellers[hovered].name}에게 {CATEGORY_LABELS[fortunetellers[hovered].category]} 묻기
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 선택 확인 오버레이 */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="absolute inset-0 z-30 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div className="absolute inset-0 bg-black/60" />
            <motion.div
              className="relative text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <p className="mb-2 text-2xl font-black text-white">
                {fortunetellers[selected].name}
              </p>
              <p className="text-sm text-amber-200/80">
                카드를 준비하고 있어요...
              </p>
              <motion.div
                className="mx-auto mt-3 h-6 w-6 rounded-full border-2 border-amber-300/30 border-t-amber-300"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
