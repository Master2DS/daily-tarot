import type { Orientation } from "@/types";

const STORAGE_KEY = "starlight_daily_reading";

interface DailyData {
  date: string;
  mainDone: boolean;
  bonusDone: boolean;
  cardId?: string;
  orientation?: Orientation;
}

function getTodayKST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date()); // "2026-03-15"
}

function getData(): DailyData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DailyData;
  } catch {
    return null;
  }
}

function setData(data: DailyData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function canDrawToday(): boolean {
  // 개발 중 쿨타임 비활성화
  if (process.env.NODE_ENV === "development") return true;
  const data = getData();
  if (!data) return true;
  if (data.date !== getTodayKST()) return true;
  return !data.mainDone;
}

export function recordMainReading(
  cardId: string,
  orientation: Orientation
): void {
  setData({
    date: getTodayKST(),
    mainDone: true,
    bonusDone: false,
    cardId,
    orientation,
  });
}

export function canDrawBonus(): boolean {
  const data = getData();
  if (!data) return false;
  if (data.date !== getTodayKST()) return false;
  return data.mainDone && !data.bonusDone;
}

export function recordBonusReading(): void {
  const data = getData();
  if (!data) return;
  setData({ ...data, bonusDone: true });
}

export function getTodayReading(): {
  cardId: string;
  orientation: Orientation;
} | null {
  const data = getData();
  if (!data || data.date !== getTodayKST() || !data.cardId) return null;
  return { cardId: data.cardId, orientation: data.orientation! };
}

export function getResetTimeMs(): number {
  const now = new Date();
  const kstNow = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Seoul" })
  );
  const tomorrow = new Date(kstNow);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow.getTime() - kstNow.getTime();
}
