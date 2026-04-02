"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { DeckStyle } from "@/types";

interface Fortuneteller {
  key: DeckStyle;
  name: string;
  title: string;
  desc: string;
  video: string;
  /** 원본 이미지(4096x4096) 기준 캐릭터 영역 (%) */
  pos: { left: string; top: string; width: string; height: string };
  accentColor: string;
}

// 크롭 좌표 기반 (원본 4096x4096)
// luna:   (0,    200, 1100, 2800)
// kai:    (1050, 150, 2250, 2800)
// haneul: (2200, 200, 3100, 2800)
// noa:    (3050, 200, 4096, 2800)
const fortunetellers: Fortuneteller[] = [
  {
    key: "minimal",
    name: "루나",
    title: "CRYSTAL SEER",
    desc: "수정 구슬에 비친 오늘의 빛을 읽어드려요",
    video: "/characters/videos/luna_idle.mp4",
    pos: { left: "0%", top: "4.9%", width: "26.9%", height: "63.5%" },
    accentColor: "rgba(148,163,184,0.5)",
  },
  {
    key: "art_nouveau",
    name: "카이",
    title: "ANCIENT SCHOLAR",
    desc: "별자리 고서에서 당신의 이야기를 찾아드려요",
    video: "/characters/videos/kai_idle.mp4",
    pos: { left: "25.6%", top: "3.7%", width: "29.3%", height: "64.7%" },
    accentColor: "rgba(217,170,80,0.5)",
  },
  {
    key: "dark",
    name: "하늘",
    title: "TAROT MISTRESS",
    desc: "카드가 속삭이는 진실, 들어볼래요?",
    video: "/characters/videos/haneul_idle.mp4",
    pos: { left: "53.7%", top: "4.9%", width: "22%", height: "63.5%" },
    accentColor: "rgba(168,85,247,0.5)",
  },
  {
    key: "pastel",
    name: "노아",
    title: "PALM READER",
    desc: "당신의 손 위에 새겨진 운명을 읽어드려요",
    video: "/characters/videos/noa_idle.mp4",
    pos: { left: "74.5%", top: "4.9%", width: "25.5%", height: "63.5%" },
    accentColor: "rgba(244,114,182,0.5)",
  },
];

interface Props {
  onSelect: (deck: DeckStyle) => void;
}

export default function FortunetellerSelect({ onSelect }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setTimeout(() => onSelect(fortunetellers[idx].key), 1000);
  };

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-black">
      {/* 타이틀 */}
      <motion.div
        className="relative z-10 shrink-0 pb-2 pt-14 text-center"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <p className="text-[10px] tracking-[0.3em] text-amber-200/50">
          CHOOSE YOUR READER
        </p>
        <h2 className="mt-1 text-base font-semibold text-white/90">
          점술사를 선택하세요
        </h2>
      </motion.div>

      {/* 장면 컨테이너 — 배경 이미지 + 영상 오버레이 (같은 비율로 스케일) */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2">
        <div className="relative w-full max-w-2xl" style={{ aspectRatio: "1/1" }}>
          {/* 배경: concept-select.jpeg */}
          <Image
            src="/characters/concept-select.jpeg"
            alt="네 명의 점술사"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />

          {/* 캐릭터 idle 영상 오버레이 */}
          {fortunetellers.map((ft, i) => (
            <div key={ft.key} className="absolute" style={ft.pos}>
              <video
                src={ft.video}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
                style={{}}
              />
            </div>
          ))}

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
              {/* 호버 글로우 */}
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
        </div>
      </div>

      {/* 하단 정보 */}
      <div className="relative z-10 shrink-0 px-6 pb-8">
        <AnimatePresence mode="wait">
          {hovered !== null && selected === null ? (
            <motion.div
              key={`info-${hovered}`}
              className="text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <p className="mb-0.5 text-[10px] tracking-[0.2em] text-amber-300/70">
                {fortunetellers[hovered].title}
              </p>
              <p className="text-xl font-bold text-white">
                {fortunetellers[hovered].name}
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
                {fortunetellers[hovered].name}에게 운세 묻기
              </motion.button>
            </motion.div>
          ) : selected === null ? (
            <motion.p
              key="hint"
              className="text-center text-[10px] text-white/25"
              animate={{ opacity: [0.25, 0.5, 0.25] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              점술사를 터치해 선택하세요
            </motion.p>
          ) : (
            <motion.div
              key="selected"
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-lg font-bold text-white">
                {fortunetellers[selected].name}
              </p>
              <p className="mt-1 text-sm text-amber-200/80">
                오늘의 운세를 읽어드릴게요...
              </p>
              <motion.div
                className="mx-auto mt-3 h-6 w-6 rounded-full border-2 border-amber-300/30 border-t-amber-300"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
