import { tarotCards } from "@/data/tarot-cards";
import type { DrawnCard, Orientation, SpreadPosition, TarotCard } from "@/types";

const POSITIONS: SpreadPosition[] = ["past", "present", "future"];

/** Fisher-Yates 셔플 */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 메이저 아르카나 22장 중 3장을 중복 없이 뽑고, 각각 과거/현재/미래 + 정/역위치를 부여한다.
 * TODO: 마이너 아르카나 아트워크 완성 후 tarotCards 전체로 복원
 */
export function drawThreeCards(): DrawnCard[] {
  const majorOnly = tarotCards.filter((c) => c.arcana === "major");
  const shuffled = shuffle(majorOnly);
  return POSITIONS.map((position, i) => ({
    card: shuffled[i],
    orientation: (Math.random() < 0.5 ? "upright" : "reversed") as Orientation,
    position,
  }));
}

/**
 * 1장 뽑기 (파생 카드용)
 */
export function drawCard(excludeIds: string[] = []): {
  card: TarotCard;
  orientation: Orientation;
} {
  const available = tarotCards.filter((c) => !excludeIds.includes(c.id));
  const card = available[Math.floor(Math.random() * available.length)];
  const orientation: Orientation =
    Math.random() < 0.5 ? "upright" : "reversed";
  return { card, orientation };
}

/**
 * 화면에 보여줄 카드 수 (뒷면, 시각적 선택용)
 * 3카드 스프레드이므로 최소 5장, 넓으면 7장 표시
 */
export function getSpreadCount(screenWidth: number): number {
  if (screenWidth < 380) return 5;
  return 7;
}

/**
 * 반원(아치) 카드 배치의 각도를 계산한다.
 * 카드가 원호를 따라 배치되며, 각 카드는 원호의 접선 방향으로 기울어진다.
 */
export function getCardRotation(count: number, index: number): number {
  const totalAngle = count <= 5 ? 50 : 70;
  if (count === 1) return 0;
  const step = totalAngle / (count - 1);
  return -totalAngle / 2 + step * index;
}

/**
 * 반원(아치) 카드 배치의 X 오프셋을 계산한다.
 */
export function getCardOffsetX(count: number, index: number): number {
  const totalWidth = count <= 5 ? 240 : 300;
  if (count === 1) return 0;
  const step = totalWidth / (count - 1);
  return -totalWidth / 2 + step * index;
}

/**
 * 반원(아치) 카드 배치의 Y 오프셋을 계산한다.
 * 중앙이 가장 높고, 양쪽으로 갈수록 낮아지는 아치형.
 */
export function getCardOffsetY(count: number, index: number): number {
  if (count === 1) return 0;
  const center = (count - 1) / 2;
  const normalized = (index - center) / center; // -1 ~ 1
  return normalized * normalized * 40; // 양쪽 끝이 40px 아래로
}
