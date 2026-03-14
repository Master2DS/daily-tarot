"use client";

import { motion } from "framer-motion";

interface ShareButtonsProps {
  cardName: string;
  keyMessage: string;
}

export default function ShareButtons({
  cardName,
  keyMessage,
}: ShareButtonsProps) {
  const shareText = `오늘의 타로 카드: ${cardName}\n✨ ${keyMessage}\n\n나도 카드 뽑아보기 →`;
  const shareUrl = typeof window !== "undefined" ? window.location.origin : "";

  const handleNativeShare = async () => {
    if (navigator.share) {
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
    const kakaoUrl = `https://story.kakao.com/share?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(kakaoUrl, "_blank", "width=600,height=400");
  };

  const handleXShare = () => {
    const xUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(xUrl, "_blank", "width=600,height=400");
  };

  const supportsNativeShare =
    typeof navigator !== "undefined" && !!navigator.share;

  return (
    <motion.div
      className="mt-8 space-y-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
    >
      <p className="text-center text-xs text-muted">결과를 공유해보세요</p>
      <div className="flex justify-center gap-3">
        {supportsNativeShare && (
          <button
            onClick={handleNativeShare}
            className="rounded-full border border-surface-light bg-surface px-4 py-2 text-xs font-medium transition-colors hover:bg-surface-light"
          >
            📤 공유
          </button>
        )}
        <button
          onClick={handleKakaoShare}
          className="rounded-full border border-surface-light bg-surface px-4 py-2 text-xs font-medium transition-colors hover:bg-surface-light"
        >
          💬 카카오톡
        </button>
        <button
          onClick={handleXShare}
          className="rounded-full border border-surface-light bg-surface px-4 py-2 text-xs font-medium transition-colors hover:bg-surface-light"
        >
          𝕏 트위터
        </button>
      </div>
    </motion.div>
  );
}
