"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Category, ThreeCardReadingResponse } from "@/types";
import { trackShareClick } from "@/lib/analytics";
import { generateShareImage, downloadBlob } from "@/lib/share-image";
import HandDrawnBorder from "@/components/result/HandDrawnBorder";

interface ShareButtonsProps {
  cardName: string;
  keyMessage: string;
  category?: Category;
  reading?: ThreeCardReadingResponse | null;
}

export default function ShareButtons({
  cardName,
  keyMessage,
  category = "daily",
  reading,
}: ShareButtonsProps) {
  const [saving, setSaving] = useState(false);

  const shareText = `오늘의 타로 카드: ${cardName}\n✨ ${keyMessage}\n\n나도 카드 뽑아보기 →`;
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const shareParams = new URLSearchParams({
    cards: cardName,
    message: keyMessage,
    category,
  });
  const shareUrl = `${origin}/share?${shareParams.toString()}`;

  const handleNativeShare = async () => {
    if (navigator.share) {
      trackShareClick("native", category);
      try {
        await navigator.share({
          title: "별빛타로 - 오늘의 카드",
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // 사용자가 공유 취소
      }
    }
  };

  const handleKakaoShare = () => {
    trackShareClick("kakao", category);
    const kakaoUrl = `https://story.kakao.com/share?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(kakaoUrl, "_blank", "width=600,height=400");
  };

  const handleXShare = () => {
    trackShareClick("twitter", category);
    const xUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(xUrl, "_blank", "width=600,height=400");
  };

  const handleSaveImage = async (format: "story" | "square") => {
    if (!reading || saving) return;
    setSaving(true);
    trackShareClick(`image_${format}`, category);
    try {
      const blob = await generateShareImage({
        cards: reading.cards.map((c) => ({
          name: c.cardName,
          position: c.position === "past" ? "과거" : c.position === "present" ? "현재" : "미래",
          interpretation: c.interpretation,
        })),
        keyMessage: reading.keyMessage,
        category,
        format,
      });
      downloadBlob(blob, `별빛타로_${format === "story" ? "스토리" : "카드"}.png`);
    } finally {
      setSaving(false);
    }
  };

  const supportsNativeShare =
    typeof navigator !== "undefined" && !!navigator.share;

  const btnClass = "px-[18px] py-2 text-xs font-medium text-[#0c0a09]/50 transition-colors hover:bg-white/20";

  return (
    <motion.div
      className="mt-8 space-y-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
    >
      <p className="text-center font-haesomchae text-base text-[#626680]">결과를 공유해보세요</p>

      {/* 이미지 저장 */}
      {reading && (
        <div className="flex justify-center gap-2">
          <HandDrawnBorder pill className="rounded-full">
            <button
              onClick={() => handleSaveImage("story")}
              disabled={saving}
              className={`${btnClass} disabled:opacity-50`}
            >
              {saving ? "생성 중..." : "스토리용 저장"}
            </button>
          </HandDrawnBorder>
          <HandDrawnBorder pill className="rounded-full">
            <button
              onClick={() => handleSaveImage("square")}
              disabled={saving}
              className={`${btnClass} disabled:opacity-50`}
            >
              {saving ? "생성 중..." : "카드용 저장"}
            </button>
          </HandDrawnBorder>
        </div>
      )}

      <div className="flex justify-center gap-3">
        {supportsNativeShare && (
          <HandDrawnBorder pill className="rounded-full">
            <button onClick={handleNativeShare} className={btnClass}>
              📤 공유
            </button>
          </HandDrawnBorder>
        )}
        <HandDrawnBorder pill className="rounded-full">
          <button onClick={handleKakaoShare} className={btnClass}>
            💬 카카오톡
          </button>
        </HandDrawnBorder>
        <HandDrawnBorder pill className="rounded-full">
          <button onClick={handleXShare} className={btnClass}>
            𝕏 트위터
          </button>
        </HandDrawnBorder>
      </div>
    </motion.div>
  );
}
