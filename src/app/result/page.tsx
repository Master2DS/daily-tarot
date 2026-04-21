"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import type {
  DrawnCard,
  DeckStyle,
  Category,
  TarotCard,
  Orientation,
  ThreeCardReadingResponse,
} from "@/types";
import { POSITION_LABELS } from "@/types";
import BonusCardCTA from "@/components/result/BonusCardCTA";
import ShareButtons from "@/components/result/ShareButtons";
import { trackResultView, trackSecondOpinionClick } from "@/lib/analytics";

/* ── 타입 ── */
interface ResultData {
  drawnCards: DrawnCard[];
  reading: ThreeCardReadingResponse;
  category: Category;
  deckStyle: DeckStyle;
}

const OTHER_TELLER_NAMES: Record<Category, { name: string; icon: string }> = {
  daily: { name: "노아", icon: "🩷" },
  love: { name: "루나", icon: "🔮" },
  career: { name: "재이", icon: "🃏" },
  finance: { name: "카이", icon: "📜" },
};

function getCardImagePath(
  card: TarotCard,
  deckStyle: DeckStyle,
): string | null {
  if (deckStyle !== "dark") return null;
  return `/cards/${deckStyle}/${card.id}.png`;
}

/* ── 결과 카드 (3D 플립: 앞면=카드, 뒷면=해석) ── */
function ResultCard({
  drawn,
  deckStyle,
  interpretation,
}: {
  drawn: DrawnCard;
  deckStyle: DeckStyle;
  interpretation: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const imagePath = getCardImagePath(drawn.card, deckStyle);

  return (
    <div
      className="perspective-1000 relative w-full cursor-pointer"
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        className="preserve-3d relative w-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* ── 앞면: 카드 이미지 ── */}
        <div className="backface-hidden relative w-full overflow-hidden rounded-[14px] bg-white p-2.5 shadow-[-2px_4px_4px_rgba(0,0,0,0.25)]">
          {/* 리딩 안내 배지 — 카드 중앙, 배경 흐림 */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="flex items-center gap-1.5 whitespace-nowrap rounded-full border-[0.5px] border-white/20 bg-[rgba(47,47,47,0.5)] px-4 py-1.5 shadow-[0px_10px_10px_rgba(0,0,0,0.25)] backdrop-blur-[5px]">
              <span className="font-pretendard whitespace-nowrap text-xs font-black text-white">
                뒤집어 리딩을 보세요
              </span>
            </div>
          </div>

          {imagePath && !imgError ? (
            <div className="relative aspect-[9/14] overflow-hidden border border-[#0b0d06]">
              <img
                src={imagePath}
                alt={`${drawn.card.name_ko} - ${drawn.orientation === "upright" ? "정위치" : "역위치"}`}
                className={`h-full w-full object-cover ${drawn.orientation === "reversed" ? "rotate-180" : ""}`}
                onError={() => setImgError(true)}
              />
            </div>
          ) : (
            <CardFallback card={drawn.card} orientation={drawn.orientation} />
          )}
          <div className="flex items-center justify-center border border-[#0b0d06] bg-[#d7ccb5] py-1">
            <p className="font-kirang text-lg text-[#0b0d06]">
              {drawn.card.name_en}
            </p>
          </div>
        </div>

        {/* ── 뒷면: 해석 텍스트 ── */}
        <div
          className="backface-hidden absolute inset-0 w-full overflow-hidden rounded-[14px] bg-white p-2.5 shadow-[-2px_4px_4px_rgba(0,0,0,0.25)]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="relative flex h-full flex-col overflow-hidden border border-[#816444] p-3">
            {/* 배경: 앞면 카드 이미지 blur + 검정 오버레이 */}
            {imagePath && !imgError ? (
              <img
                src={imagePath}
                alt=""
                className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-sm ${drawn.orientation === "reversed" ? "rotate-180" : ""}`}
              />
            ) : (
              <div className="pointer-events-none absolute inset-0 bg-[#816444]" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-black/40" />

            {/* 상단: 위치 + 정/역 (작게) — 60px 아래로 */}
            <div className="relative z-10 mt-[60px] flex items-center justify-center gap-2">
              <span className="font-pretendard text-[10px] font-black uppercase tracking-[1px] text-[#c9a989]">
                {POSITION_LABELS[drawn.position]}
              </span>
              <span className="font-pretendard text-[10px] text-[#c9a989]/60">
                {drawn.orientation === "upright" ? "정위치" : "역위치"}
              </span>
            </div>

            {/* 카드 이름 — 크고 중앙 */}
            <h3 className="font-pretendard relative z-10 mb-2 mt-1 text-center text-2xl font-bold text-white">
              {drawn.card.name_ko}
            </h3>

            <div className="relative z-10 mb-2 h-px bg-[#c9a989]/20" />

            {/* 해석 텍스트 — Pretendard */}
            <div className="relative z-10 flex-1 overflow-y-auto">
              <p className="font-pretendard text-xs leading-relaxed text-[#e8e4f0]/85">
                {interpretation}
              </p>
            </div>

            <p className="font-pretendard relative z-10 mt-2 text-center text-[10px] text-[#848484]/40">
              탭하여 카드 보기
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function CardFallback({
  card,
  orientation,
}: {
  card: TarotCard;
  orientation: Orientation;
}) {
  return (
    <div className="flex aspect-[9/14] flex-col items-center justify-center border border-[#0b0d06] bg-gradient-to-br from-indigo-950 to-violet-950 text-center">
      <span className="text-[9px] uppercase text-white/25">
        {card.arcana === "major"
          ? `${card.number}`
          : `${card.suit} ${card.number}`}
      </span>
      <h3 className="text-sm font-bold text-amber-400">{card.name_ko}</h3>
      <p className="text-[9px] text-white/40">{card.name_en}</p>
      <span className="mt-1 rounded-full border border-white/10 px-1.5 py-0.5 text-[8px] text-white/40">
        {orientation === "upright" ? "정위치" : "역위치"}
      </span>
    </div>
  );
}

/* ── 메인 페이지 ── */
export default function ResultPage() {
  const router = useRouter();
  const [data, setData] = useState<ResultData | null>(null);
  const [secondOpinion, setSecondOpinion] = useState<string | null>(null);
  const [secondLoading, setSecondLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(1); // 현재(present) 카드부터

  /* ── 캐러셀 ── */
  const CARD_W = 253;
  const SLIDE_GAP = 16;
  const SLIDE_W = CARD_W + SLIDE_GAP; // 269px — 카드+간격
  const carouselRef = useRef<HTMLDivElement>(null);
  const [containerW, setContainerW] = useState(0);
  const trackX = useMotionValue(0);
  const idxRef = useRef(1);
  idxRef.current = currentIndex;

  // 스냅 위치: 현재 카드를 컨테이너 중앙에 배치
  const snapX = (idx: number) =>
    containerW ? -idx * SLIDE_W + (containerW - SLIDE_W) / 2 : 0;

  // 손 회전: 드래그 오프셋에 비례, 손목(상단) 기준 회전
  const handRotate = useTransform(trackX, (x) => {
    if (!containerW) return 0;
    const snap = snapX(idxRef.current);
    const delta = x - snap;
    return Math.max(-12, Math.min(12, -(delta / SLIDE_W) * 25));
  });

  /* ── 데이터 로드 ── */
  useEffect(() => {
    const raw = sessionStorage.getItem("starlight_result");
    if (!raw) {
      router.replace("/");
      return;
    }
    const parsed = JSON.parse(raw);
    setData(parsed);
    trackResultView(parsed.category);
  }, [router]);

  /* ── 컨테이너 폭 측정 ── */
  useEffect(() => {
    if (!carouselRef.current || !data) return;
    const measure = () => {
      const w = carouselRef.current!.offsetWidth;
      setContainerW(w);
      // 초기 위치: present 카드(인덱스 1)
      trackX.set(-1 * SLIDE_W + (w - SLIDE_W) / 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [data, trackX, SLIDE_W]);

  /* ── 인덱스 변경 → 스냅 애니메이션 ── */
  useEffect(() => {
    if (!containerW) return;
    animate(trackX, snapX(currentIndex), {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  }, [currentIndex, containerW, trackX]);

  /* ── PC 휠 ── */
  const wheelLock = useRef(false);
  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (wheelLock.current) return;
    const delta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 15) return;
    wheelLock.current = true;
    if (delta > 0) setCurrentIndex((p) => Math.min(p + 1, 2));
    else setCurrentIndex((p) => Math.max(p - 1, 0));
    setTimeout(() => {
      wheelLock.current = false;
    }, 400);
  }, []);

  /* ── 터치 스와이프 ── */
  const touchStartX = useRef(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!containerW) return;
      const dx = e.touches[0].clientX - touchStartX.current;
      const snap = -idxRef.current * SLIDE_W + (containerW - SLIDE_W) / 2;
      trackX.set(snap + dx);
    },
    [containerW, trackX, SLIDE_W],
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      let newIdx = idxRef.current;
      if (dx < -50) newIdx = Math.min(newIdx + 1, 2);
      else if (dx > 50) newIdx = Math.max(newIdx - 1, 0);
      setCurrentIndex(newIdx);
    },
    [],
  );

  /* ── 세컨드 오피니언 ── */
  const handleSecondOpinion = useCallback(async () => {
    if (!data || secondOpinion) return;
    setSecondLoading(true);
    trackSecondOpinionClick(data.category);
    try {
      const res = await fetch("/api/second-opinion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cards: data.drawnCards.map((d) => ({
            cardId: d.card.id,
            orientation: d.orientation,
            position: d.position,
          })),
          category: data.category,
        }),
      });
      const result = await res.json();
      setSecondOpinion(result.opinion);
    } catch {
      setSecondOpinion("지금은 다른 점술사가 자리를 비웠어요.");
    } finally {
      setSecondLoading(false);
    }
  }, [data, secondOpinion]);

  if (!data) return null;

  const { drawnCards, reading, category, deckStyle } = data;
  const otherTeller = OTHER_TELLER_NAMES[category];

  return (
    <main className="relative mx-auto min-h-dvh max-w-md overflow-hidden bg-[#d1d1cd]">
      <div className="relative z-10">
        {/* ── 캐릭터 손 (손끝이 카드와 50px 겹침) ── */}
        <div
          className="pointer-events-none relative z-20 overflow-hidden"
          style={{ width: 321, height: 202, marginLeft: 11, marginBottom: -130 }}
        >
          <motion.div
            className="absolute"
            style={{
              width: 217,
              top: -222,
              left: 70,
              rotate: handRotate,
              transformOrigin: "50% 0%",
            }}
          >
            <img
              src="/characters/table/hands.png"
              alt=""
              className="w-full"
            />
          </motion.div>
        </div>

        {/* ── 제목 (캐러셀 위) ── */}
        <p className="text-center text-xs font-medium uppercase tracking-widest text-[#242020]">
          오늘의 카드 스프레드
        </p>
        <p className="mb-2 text-center text-[10px] text-[#242020]/40">
          탭하여 카드 결과보기
        </p>

        {/* ── 카드 캐러셀 (스와이프/휠) ── */}
        <div
          ref={carouselRef}
          className="relative overflow-hidden"
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <motion.div className="flex" style={{ x: trackX }}>
            {drawnCards.map((drawn, i) => (
              <div
                key={drawn.position}
                className="shrink-0"
                style={{ width: CARD_W, marginRight: SLIDE_GAP }}
              >
                <ResultCard
                  drawn={drawn}
                  deckStyle={deckStyle}
                  interpretation={reading.cards[i]?.interpretation ?? ""}
                />
              </div>
            ))}
          </motion.div>

          {/* 인디케이터 */}
          <div className="mt-4 flex justify-center gap-2">
            {drawnCards.map((d, i) => (
              <button
                key={d.position}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "w-6 bg-white"
                    : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ── 하단 컨텐츠 ── */}
        <div className="px-4 pt-6">
          {/* 스토리 + 핵심 메시지 통합 박스 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative mb-6 overflow-visible">
              <div className="flex flex-col gap-2 rounded-[50px] border border-[#0b0d06] bg-white px-6 py-4">
                {reading.story && (
                  <>
                    <p className="text-center text-[10px] font-bold uppercase tracking-[1px] text-[#c9a989]">
                      카드의 흐름
                    </p>
                    <p className="text-sm leading-relaxed text-[#0c0a09]">
                      {reading.story}
                    </p>
                  </>
                )}

                {/* 핵심 메시지 — 검정 pill */}
                <div className="rounded-[36px] border border-[#c9a989]/20 bg-[#09090c] px-1 py-[17px]">
                  <p className="text-center text-xs font-medium uppercase tracking-[1.2px] text-[#c9a989]">
                    오늘의 핵심 메시지
                  </p>
                  <p className="mt-2 text-center text-base font-semibold leading-relaxed text-white/90">
                    ✨ {reading.keyMessage}
                  </p>
                </div>
              </div>
              {/* 말풍선 꼬리 장식 — 우상단 라운딩에 부착 */}
              <div className="pointer-events-none absolute -top-[37px] right-[4px] h-[70px] w-[54px]">
                <img src="/characters/balloon-tail-fill.svg" alt="" className="absolute inset-0 h-full w-full" />
                <img src="/characters/balloon-tail-stroke.svg" alt="" className="absolute inset-0 h-full w-full" />
              </div>
            </div>
          </motion.div>

          {/* 세컨드 오피니언 + 보너스 카드 (2컬럼) */}
          <motion.div
            className="mb-6 px-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="grid grid-cols-2 gap-4">
            {/* 왼쪽: 세컨드 오피니언 */}
            <div className="flex min-w-0 flex-col items-center gap-2.5">
              {!secondOpinion ? (
                <>
                  <p className="text-center font-haesomchae text-base">
                    <span className="text-[#5f6579]">🩷 </span>
                    <span className="text-[#ff7789]">{otherTeller.name}</span>
                    <span className="text-[#655545]">의 의견도 들어볼까요?</span>
                  </p>
                  <button
                    onClick={handleSecondOpinion}
                    disabled={secondLoading}
                    className="w-full rounded-full border border-pink-400/40 bg-pink-400/60 py-3 text-sm font-bold text-white/90 shadow-[0px_0px_3.4px_0.7px_rgba(139,92,246,0.03)] transition-colors hover:bg-pink-400/80 disabled:opacity-50"
                  >
                    {secondLoading ? "해석 중..." : `🩷 ${otherTeller.name} 해석 보기`}
                  </button>
                  <p className="text-[10px] text-[#17181b]/40">
                    광고 시청 후 이용 가능 (준비 중)
                  </p>
                </>
              ) : (
                <div className="w-full rounded-2xl border border-pink-400/20 bg-pink-400/5 px-4 py-3">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-pink-400/60">
                    {otherTeller.icon} {otherTeller.name}의 다른 관점
                  </p>
                  <p className="font-haesomchae text-base leading-relaxed text-[#0c0a09]">
                    {secondOpinion}
                  </p>
                </div>
              )}
            </div>

            {/* 오른쪽: 보너스 카드 */}
            <div className="flex min-w-0 flex-col items-center gap-2.5">
              <BonusCardCTA
                excludeCardIds={drawnCards.map((d) => d.card.id)}
                deckStyle={deckStyle}
              />
            </div>
            </div>
          </motion.div>

          {/* 공유 */}
          <ShareButtons
            cardName={drawnCards.map((d) => d.card.name_ko).join(" · ")}
            keyMessage={reading.keyMessage}
            category={category}
            reading={reading}
          />

          {/* 홈으로 */}
          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <button
              onClick={() => router.push("/?phase=select")}
              className="text-xs text-[#626680] underline underline-offset-4 transition-colors hover:text-[#242020]"
            >
              점술사 선택으로 돌아가기
            </button>
          </motion.div>

          <footer className="mt-8 pb-6 text-center text-[10px] text-white/20">
            본 서비스는 오락 목적이며, 실제 미래를 예측하지 않습니다.
          </footer>
        </div>
      </div>
    </main>
  );
}
