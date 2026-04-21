// ─── 기본 타입 ────────────────────────────────────────────

export type Arcana = 'major' | 'minor';
export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';
export type Element = 'fire' | 'water' | 'air' | 'earth';
export type DeckStyle = 'art_nouveau' | 'pastel' | 'minimal' | 'dark';
export type Category = 'daily' | 'love' | 'career' | 'finance';
export type Orientation = 'upright' | 'reversed';
export type SpreadPosition = 'past' | 'present' | 'future';

// ─── 카드 데이터 ──────────────────────────────────────────

export interface CardMeaning {
  keywords: string[];
  summary: string;
}

export interface TarotCard {
  id: string;
  name_en: string;
  name_ko: string;
  arcana: Arcana;
  number: number;
  suit: Suit | null;
  element: Element | null;
  upright: CardMeaning;
  reversed: CardMeaning;
  symbols: string[];
}

// ─── 3카드 스프레드 ──────────────────────────────────────

export interface DrawnCard {
  card: TarotCard;
  orientation: Orientation;
  position: SpreadPosition;
}

// ─── API ──────────────────────────────────────────────────

export interface ThreeCardReadingRequest {
  cards: {
    cardId: string;
    orientation: Orientation;
    position: SpreadPosition;
  }[];
  category: Category;
}

export interface ThreeCardReadingResponse {
  cards: {
    position: SpreadPosition;
    cardName: string;
    interpretation: string;
  }[];
  story: string;
  keyMessage: string;
}

// ─── 클라이언트 상태 ─────────────────────────────────────

export type ReadingPhase =
  | 'spread'
  | 'selecting'
  | 'flipping'
  | 'revealed'
  | 'bonus';

export interface ReadingState {
  phase: ReadingPhase;
  category: Category | null;
  deckStyle: DeckStyle;
  drawnCards: DrawnCard[];
  reading: ThreeCardReadingResponse | null;
  currentFlipIndex: number;
  isLoading: boolean;
  error: string | null;
}

// ─── 카테고리 ────────────────────────────────────────────

export const CATEGORY_LABELS: Record<Category, string> = {
  daily: '오늘의 운세',
  love: '연애운',
  career: '취업/직장운',
  finance: '금전운',
};

export const CATEGORY_ICONS: Record<Category, string> = {
  daily: '☀️',
  love: '💕',
  career: '💼',
  finance: '💰',
};

export const POSITION_LABELS: Record<SpreadPosition, string> = {
  past: '과거',
  present: '현재',
  future: '미래',
};
