# Daily-tarrot Design Document

> **Summary**: 별빛타로 MVP - AI 점술사 캐릭터 기반 타로 카드 리딩 웹서비스
>
> **Project**: 별빛타로 (TOTD - Tarot of the Day)
> **Version**: 0.1.0
> **Author**: unee0
> **Date**: 2026-04-02
> **Status**: Implemented (구현 반영)
> **Planning Doc**: [Daily-tarrot.plan.md](../../01-plan/features/Daily-tarrot.plan.md)

---

## Executive Summary

| 관점 | 내용 |
|------|------|
| **Problem** | 기존 타로 앱은 올드한 비주얼 + 공격적 과금 — MZ세대가 뽑고 공유하고 싶은 경험 부재 |
| **Solution** | 4명 AI 점술사 캐릭터 + 프리미엄 카드 비주얼 + MZ 직설 톤 해석의 무료 웹 타로 |
| **Function UX Effect** | 30초 내 카드 뽑기 → 3D 플립 + 파티클 → 예쁜 결과 → SNS 공유 (바이럴 루프) |
| **Core Value** | 매일 재방문하는 감성 리추얼. 리워드 광고 + 코인 결제 하이브리드 수익 |

---

## 1. Overview

### 1.1 Design Goals

1. **30초 완결 경험** — 진입 → 점술사 선택 → 카드 뽑기 → AI 해석까지 30초 이내
2. **공유 욕구를 자극하는 비주얼** — 카드 플립 애니메이션, 파티클 이펙트, 캐릭터 영상 오버레이
3. **재방문 루프** — 일일 1회 무료 + 자정(KST) 리셋 카운트다운으로 다음 날 방문 유도
4. **확장 가능한 구조** — 덱/스프레드/캐릭터/카테고리 추가에 열린 타입 시스템

### 1.2 Design Principles

- **Mobile First**: 모바일 터치 UX 최우선, 데스크톱은 자연스럽게 확장
- **Stateless MVP**: 서버 DB 없이 localStorage + sessionStorage로 MVP 완결
- **감성 인터랙션 우선**: 기능보다 0.2초 단위 타이밍/이징에 투자
- **AI 톤 일관성**: Claude 프롬프트로 MZ 직설 말투 유지, 금지어 관리

---

## 2. Architecture

### 2.1 System Architecture

```
┌──────────────────────────────────────────────────────────┐
│                      Client (Browser)                     │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │ Landing  │→ │ Reading  │→ │  Result  │  │  Limit  │ │
│  │ /        │  │ /reading │  │ /result  │  │ /limit  │ │
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │
│       │                │            │                    │
│       │         sessionStorage   sessionStorage          │
│       │                │            │                    │
│  localStorage     ┌────┴────────────┘                    │
│  (daily-limit)    │                                      │
└───────────────────┼──────────────────────────────────────┘
                    │ POST
          ┌─────────┴─────────┐
          │  Next.js API Routes │
          │  (Server-side)      │
          ├─────────────────────┤
          │ /api/reading        │──→ Claude Sonnet 4 API
          │ /api/second-opinion │──→ Claude Sonnet 4 API
          └─────────────────────┘
```

### 2.2 User Flow

```
[랜딩] 터치 진입
    ↓
[점술사 선택] 4캐릭터(루나/카이/재이/노아) — 점술사 = 카테고리 (별도 선택 없음)
    ↓              재이=daily, 노아=love, 카이=career, 루나=finance
[카드 펼치기] 5~7장 부채꼴 → 3장 선택
    ↓
[3카드 순차 플립] 500ms 딜레이 → 1200ms 간격 → 파티클 이펙트
    ↓                                ↓ (동시)
[AI 해석 로딩]              [localStorage 일일 제한 기록]
    ↓
[결과 페이지] 카드별 해석 + 스토리 + 핵심 메시지
    ↓                    ↓
[세컨드 오피니언]    [SNS 공유] (카카오톡/X/네이티브)
    ↓
[일일 제한 도달] → 자정 KST 카운트다운 → 다음 날 재방문
```

### 2.3 Dependencies

| Component | Depends On | Purpose |
|-----------|-----------|---------|
| Next.js 16 App Router | React 19 | SSR + CSR 하이브리드 렌더링 |
| Framer Motion 12 | React 19 | 카드 플립, 페이지 전환, 모든 애니메이션 |
| @anthropic-ai/sdk 0.78 | ANTHROPIC_API_KEY | Claude Sonnet 4 AI 해석 생성 |
| Tailwind CSS 4 | PostCSS | 스타일링 + 커스텀 테마 |
| Pretendard Variable | CDN (jsDelivr) | 한국어 웹폰트 |

---

## 3. Data Model

### 3.1 Core Types (`src/types/index.ts`)

```typescript
// === Enums / Literals ===
type Arcana = 'major' | 'minor'
type Suit = 'wands' | 'cups' | 'swords' | 'pentacles'
type Element = 'fire' | 'water' | 'air' | 'earth'
type DeckStyle = 'art_nouveau' | 'pastel' | 'minimal' | 'dark'
type Category = 'daily' | 'love' | 'career' | 'finance'
type Orientation = 'upright' | 'reversed'
type SpreadPosition = 'past' | 'present' | 'future'
type ReadingPhase = 'spread' | 'selecting' | 'flipping' | 'revealed' | 'bonus'

// === Card Data ===
interface CardMeaning {
  keywords: string[]
  summary: string
}

interface TarotCard {
  id: string              // "major_00", "cups_1" 등
  name_en: string
  name_ko: string
  arcana: Arcana
  number: number
  suit: Suit | null       // Major Arcana는 null
  element: Element | null
  upright: CardMeaning
  reversed: CardMeaning
  symbols: string[]
}

interface DrawnCard {
  card: TarotCard
  orientation: Orientation
  position: SpreadPosition
}

// === API ===
interface ThreeCardReadingRequest {
  cards: { cardId: string; orientation: Orientation; position: SpreadPosition }[]
  category: Category
}

interface ThreeCardReadingResponse {
  cards: { position: string; cardName: string; interpretation: string }[]
  story: string
  keyMessage: string
}

// === Client State ===
interface ReadingState {
  phase: ReadingPhase
  category: Category | null
  deckStyle: DeckStyle
  drawnCards: DrawnCard[]
  reading: ThreeCardReadingResponse | null
  currentFlipIndex: number
  isLoading: boolean
  error: string | null
}
```

### 3.2 Card Data (`src/data/`)

| 파일 | 내용 | 규모 |
|------|------|------|
| `tarot-cards.ts` | 78장 전체 카드 (22 Major + 56 Minor) | ~1,400줄 |
| `rws-meanings.ts` | RWS 전통 해석 (upright/reversed/description) | ~400줄 |

- `getCardById(id)` — O(1) 룩업 함수 제공
- 각 카드: 한/영 이름, 아르카나, 넘버, 수트, 원소, 정/역 키워드+요약, 심볼 목록

### 3.3 Client Storage

| 저장소 | 키 | 용도 | 만료 |
|--------|---|------|------|
| localStorage | `starlight_daily_reading` | 일일 제한 (date, mainDone, bonusDone, cardId, orientation) | 자정 KST |
| sessionStorage | reading result JSON | 페이지 간 해석 결과 전달 (/reading → /result) | 탭 종료 시 |

---

## 4. API Specification

### 4.1 Endpoints

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | `/api/reading` | 3카드 AI 해석 생성 | 없음 (MVP) |
| POST | `/api/second-opinion` | 다른 캐릭터 관점 해석 | 없음 (MVP) |

### 4.2 POST /api/reading

**Request:**
```json
{
  "cards": [
    { "cardId": "major_00", "orientation": "upright", "position": "past" },
    { "cardId": "cups_3", "orientation": "reversed", "position": "present" },
    { "cardId": "swords_10", "orientation": "upright", "position": "future" }
  ],
  "category": "daily"
}
```

**Response (200):**
```json
{
  "cards": [
    { "position": "past", "cardName": "The Fool", "interpretation": "..." },
    { "position": "present", "cardName": "Three of Cups", "interpretation": "..." },
    { "position": "future", "cardName": "Ten of Swords", "interpretation": "..." }
  ],
  "story": "전체 흐름 해석 (2~3문장)",
  "keyMessage": "핵심 한줄 메시지"
}
```

**Claude 프롬프트 전략:**
- 모델: `claude-sonnet-4-20250514`
- 시스템 프롬프트: MZ세대 타로 리더 페르소나
- 금지어: "에너지", "흐름", "우주" 등 뻔한 점술 표현
- `max_tokens`: 1,200
- 실패 시: 1회 재시도 (2초 딜레이) → 폴백 응답

### 4.3 POST /api/second-opinion

**Request:** 동일 구조 (cards + category)

**Response (200):**
```json
{
  "opinion": "150~200자 다른 관점 해석",
  "teller": "로제"
}
```

**캐릭터별 세컨드 오피니언 매핑:**
| Category | 기본 점술사 | 세컨드 점술사 | 특징 |
|----------|-----------|-------------|------|
| daily | (선택) | 로제 | 따뜻한 위로형 |
| love | (선택) | 루나 | 직설 팩트형 |
| career | (선택) | 마이다스 | 현실 전략형 |
| finance | (선택) | 아서 | 데이터 분석형 |

### 4.4 Error Handling

| 상황 | 처리 |
|------|------|
| Claude API 실패 | 1회 재시도 (2초) → 폴백 제네릭 해석 반환 |
| 잘못된 카드 ID | 400 Bad Request |
| Rate limit | 429 → 클라이언트에서 재시도 안내 |

---

## 5. UI/UX Design

### 5.1 페이지 구조

```
/ (Landing)
├── 인트로 줌 애니메이션 → 점술사 선택 화면 전환
└── FortunetellerSelect: 4캐릭터 + 영상 오버레이 + 말풍선

/reading
├── Phase: spread → 5~7장 부채꼴 카드
├── Phase: selecting → 3장 선택 (상단 스택)
├── Phase: flipping → 순차 3D 플립 + 파티클
└── Phase: revealed → 결과 페이지로 이동

/result
├── 카드 3장 + 각 해석
├── 스토리 + 핵심 메시지
├── 세컨드 오피니언 CTA
└── SNS 공유 버튼

/limit
├── 오늘의 카드 표시
└── 자정 KST 카운트다운 타이머
```

### 5.2 테마 & 컬러 시스템 (`globals.css`)

| Token | 값 | 용도 |
|-------|---|------|
| `--background` | #0c0a1a | 다크 퍼플 배경 |
| `--foreground` | #e8e4f0 | 라이트 퍼플 텍스트 |
| `--primary` | #8b5cf6 | 바이올렛 주색 |
| `--primary-light` | #a78bfa | 바이올렛 밝은 변형 |
| `--accent-gold` | #f5c542 | 골드 강조 |
| `--accent-rose` | #f472b6 | 로즈 강조 |
| `--surface` | #1a1730 | 카드/패널 배경 |
| `--surface-light` | #252240 | 밝은 패널 |
| `--muted` | #6b6280 | 보조 텍스트 |

**특수 클래스:**
- `.bg-starlight` — 방사형 퍼플/로즈 성운 그라디언트 배경
- `.perspective-1000`, `.backface-hidden`, `.preserve-3d` — 3D 카드 플립용

### 5.3 Component Architecture

#### Landing (`src/components/landing/`)

| Component | 역할 | 주요 기능 |
|-----------|------|----------|
| `FortunetellerSelect` | 점술사 선택 | 4캐릭터 영상 오버레이, 랜덤 말풍선, 호버 글로우, 선택 확인 스피너 |
| `CategorySelector` | ~~별도 카테고리 선택~~ | 점술사=카테고리 통합으로 미사용. FortunetellerSelect에서 deck+category 함께 전달 |
| `DeckSelector` | 덱 선택 | 미사용 (점술사 선택 시 자동 결정) |
| `HeroSection` | 히어로 타이틀 | "별빛타로" + 별 펄싱 애니메이션 |

#### Reading (`src/components/reading/`)

| Component | 역할 | 주요 기능 |
|-----------|------|----------|
| `CardSpread` | 카드 펼치기 | 5~7장 부채꼴, Fisher-Yates 셔플, 호버 리프트, 3장 선택 스택 |
| `CardBack` | 카드 뒷면 | 4덱 스타일별 그라디언트+패턴+아이콘, "별빛타로" 텍스트 |
| `CardPlaceholder` | 카드 앞면 | 아르카나+넘버, 한/영 이름, 정/역 뱃지, 심볼, 키워드 |
| `CardFlip` | 단일 카드 플립 | Y축 180도 회전, 스프링 이징 |
| `ThreeCardFlip` | 3카드 순차 플립 | 500ms→1200ms 간격, 위치 라벨(과거/현재/미래), 파티클 트리거 |
| `ParticleEffect` | 파티클 이펙트 | Canvas 기반, 40입자 버스트, 덱별 컬러, 중력+마찰 물리 |
| `BackgroundOverlay` | 배경 어둡게 | 플립/리빌 시 배경 딤, z-index: 5 |

#### Result (`src/components/result/`)

| Component | 역할 | 주요 기능 |
|-----------|------|----------|
| `SecondOpinionCTA` | 세컨드 오피니언 CTA | 카테고리별 다른 페르소나, 펄싱 글로우, 광고 미구현 안내 |
| `ShareButtons` | SNS 공유 | Web Share API / 카카오톡 / X(트위터) |

### 5.4 덱 스타일 테마

| DeckStyle | 캐릭터 | 메인 컬러 | 패턴 아이콘 |
|-----------|--------|----------|------------|
| `art_nouveau` | 카이 | Indigo/Violet + Amber | ✦ |
| `pastel` | 노아 | Rose/Fuchsia/Sky | ✧ |
| `minimal` | 루나 | Slate/Gray | ◇ |
| `dark` | 재이 | Stone/Neutral | ☽ |

### 5.5 애니메이션 타이밍

| 애니메이션 | 딜레이 | 지속 | 이징 |
|-----------|--------|------|------|
| 인트로 줌 | 0ms | ~800ms | ease-out |
| 카드 펼치기 등장 | index × 50ms | 300ms | spring |
| 카드 선택 리프트 | 0ms | 200ms | ease |
| 3D 카드 플립 | 500ms (첫장) | ~600ms | spring |
| 플립 간격 | 1,200ms | - | - |
| 파티클 버스트 | 플립 완료 시 | 30~60프레임 | linear + fade |
| 배경 딤 | 0ms | 300ms | ease |

---

## 6. Error Handling

### 6.1 클라이언트 에러

| 상황 | 처리 |
|------|------|
| 일일 제한 초과 | `/limit` 페이지로 리다이렉트 + 카운트다운 |
| sessionStorage 없음 (/result 직접 접근) | `/` 으로 리다이렉트 |
| 카드 선택 3장 미만 | 선택 UI에서 비활성 상태 유지 |

### 6.2 서버 에러

| 상황 | 처리 |
|------|------|
| Claude API 타임아웃 | 1회 재시도 (2초 딜레이) |
| Claude API 완전 실패 | 제네릭 폴백 해석 반환 |
| ANTHROPIC_API_KEY 미설정 | 500 + 서버 로그 |

---

## 7. Security Considerations

- [x] API 키 서버사이드 전용 (ANTHROPIC_API_KEY는 서버 Route에서만 사용)
- [x] 클라이언트 입력 검증 (cardId, category, orientation)
- [ ] Rate Limiting (MVP 미적용 — Phase 2에서 서버사이드 제한)
- [ ] CSRF 보호 (MVP에서 GET/POST만 사용, 인증 없음)
- [x] XSS 방지 (React 기본 이스케이핑 + dangerouslySetInnerHTML 미사용)
- **알려진 제한**: localStorage 일일 제한은 우회 가능 → Phase 2에서 서버 검증

---

## 8. Test Plan

### 8.1 현재 (MVP)

| 유형 | 범위 | 도구 |
|------|------|------|
| 수동 QA | 전체 플로우 (모바일/데스크톱) | 브라우저 직접 테스트 |
| 시각 검증 | 애니메이션 타이밍, 카드 레이아웃 | 디자이너 눈 검수 |

### 8.2 핵심 테스트 시나리오

- [x] Happy path: 랜딩 → 점술사 선택 → 3장 뽑기 → 플립 → 해석 → 공유
- [x] 일일 제한: 1회 뽑기 후 재접속 시 `/limit` 이동
- [x] 자정 리셋: KST 기준 날짜 변경 후 뽑기 가능
- [x] API 실패: Claude 실패 시 폴백 해석 표시
- [ ] 오프라인: 네트워크 없을 때 적절한 에러 표시 (미구현)

---

## 9. Layer Architecture

### 9.1 실제 레이어 구조

| Layer | 역할 | 위치 |
|-------|------|------|
| **Presentation** | 페이지, UI 컴포넌트, 애니메이션 | `src/app/`, `src/components/` |
| **Domain** | 타입, 카드 데이터, 비즈니스 상수 | `src/types/`, `src/data/` |
| **Infrastructure** | Claude API 클라이언트, 일일 제한, 카드 로직 | `src/lib/`, `src/app/api/` |

### 9.2 파일 구조 (현재)

```
src/
├── app/
│   ├── page.tsx                    # 랜딩 페이지
│   ├── layout.tsx                  # 루트 레이아웃 (메타, 폰트)
│   ├── globals.css                 # 테마, 컬러, 3D 유틸리티
│   ├── reading/page.tsx            # 카드 리딩 플로우
│   ├── result/page.tsx             # 해석 결과
│   ├── limit/page.tsx              # 일일 제한 + 카운트다운
│   └── api/
│       ├── reading/route.ts        # 3카드 AI 해석
│       └── second-opinion/route.ts # 세컨드 오피니언
├── components/
│   ├── landing/
│   │   ├── FortunetellerSelect.tsx # 점술사 선택 (핵심 UX)
│   │   ├── CategorySelector.tsx    # 카테고리 선택
│   │   ├── DeckSelector.tsx        # 덱 선택 (미사용)
│   │   └── HeroSection.tsx         # 히어로 (미사용)
│   ├── reading/
│   │   ├── CardSpread.tsx          # 카드 펼치기 (부채꼴)
│   │   ├── CardBack.tsx            # 카드 뒷면 (4덱 스타일)
│   │   ├── CardPlaceholder.tsx     # 카드 앞면 (텍스트 기반)
│   │   ├── CardFlip.tsx            # 단일 플립 애니메이션
│   │   ├── ThreeCardFlip.tsx       # 3카드 순차 플립
│   │   ├── ParticleEffect.tsx      # Canvas 파티클 이펙트
│   │   └── BackgroundOverlay.tsx   # 배경 딤
│   └── result/
│       ├── SecondOpinionCTA.tsx     # 세컨드 오피니언 CTA
│       └── ShareButtons.tsx        # SNS 공유
├── lib/
│   ├── claude.ts                   # Claude API 클라이언트
│   ├── card-logic.ts               # 셔플, 드로우, 스프레드 계산
│   └── daily-limit.ts              # 일일 제한 (localStorage + KST)
├── data/
│   ├── tarot-cards.ts              # 78장 카드 데이터
│   └── rws-meanings.ts             # RWS 전통 해석
└── types/
    └── index.ts                    # 전체 타입 정의
```

### 9.3 의존성 방향

```
Presentation (app/, components/)
    ↓ imports
Domain (types/, data/)
    ↑ imports
Infrastructure (lib/, api/)
```

---

## 10. Coding Conventions

### 10.1 네이밍

| 대상 | 규칙 | 예시 |
|------|------|------|
| 컴포넌트 | PascalCase | `CardSpread`, `ThreeCardFlip` |
| 함수 | camelCase | `drawThreeCards()`, `canDrawToday()` |
| 타입/인터페이스 | PascalCase | `TarotCard`, `DrawnCard` |
| 상수 | UPPER_SNAKE_CASE | `CATEGORY_LABELS`, `POSITION_LABELS` |
| 파일 (컴포넌트) | PascalCase.tsx | `CardSpread.tsx` |
| 파일 (유틸) | kebab-case.ts | `card-logic.ts`, `daily-limit.ts` |
| 폴더 | kebab-case | `second-opinion/` |

### 10.2 환경 변수

| 변수 | 용도 | 스코프 |
|------|------|--------|
| `ANTHROPIC_API_KEY` | Claude API 인증 | Server only |

### 10.3 적용 컨벤션

| 항목 | 규칙 |
|------|------|
| 상태 관리 | useState (페이지 로컬) + sessionStorage (페이지 간) |
| 라우팅 | Next.js App Router + useRouter + useSearchParams |
| 스타일링 | Tailwind CSS 4 유틸리티 + globals.css 커스텀 변수 |
| 애니메이션 | Framer Motion (선언적) + Canvas API (파티클) |
| AI 통신 | Server Route → @anthropic-ai/sdk (클라이언트 직접 호출 금지) |

---

## 11. Implementation Status & Next Steps

### 11.1 구현 완료 (Sprint 0~1)

| # | 기능 | 파일 | 상태 |
|---|------|------|------|
| 1 | 랜딩 + 인트로 줌 | `app/page.tsx` | ✅ |
| 2 | 점술사 선택 (4캐릭터 + 영상 + 말풍선) | `FortunetellerSelect.tsx` | ✅ |
| 3 | 카드 펼치기 (부채꼴 5~7장) | `CardSpread.tsx` | ✅ |
| 4 | 3카드 순차 플립 + 파티클 | `ThreeCardFlip.tsx`, `ParticleEffect.tsx` | ✅ |
| 5 | AI 해석 (Claude Sonnet 4, MZ톤) | `claude.ts`, `api/reading/` | ✅ |
| 6 | 결과 페이지 | `app/result/page.tsx` | ✅ |
| 7 | 세컨드 오피니언 | `api/second-opinion/` | ✅ |
| 8 | 일일 1회 제한 (KST) | `daily-limit.ts`, `app/limit/` | ✅ |
| 9 | 78장 카드 데이터 + RWS | `data/` | ✅ |
| 10 | SNS 공유 | `ShareButtons.tsx` | ✅ |

### 11.2 미구현 — MVP 필수 (P0)

| # | 기능 | 설명 |
|---|------|------|
| A | 카테고리 선택 UI 활성화 | 현재 daily만, love/career/finance 잠금 상태 |
| B | 카드 앞면 아트워크 | CardPlaceholder → 실제 이미지 (최소 1덱 78장 WebP) |
| C | 공유 이미지 생성 | Canvas API로 카드+해석+로고 합성 (9:16, 1:1) |

### 11.3 미구현 — MVP 중요 (P1)

| # | 기능 | 설명 |
|---|------|------|
| D | 숨은 행운 카드 CTA + 보너스 뽑기 | canDrawBonus 로직 존재, UI 미구현 |
| E | 리워드 광고 (AdMob Web) | 수익 핵심 |
| F | OG 메타태그 + 공유 미리보기 | 바이럴 루프 필수 |
| G | GA4 이벤트 트래킹 | 전체 퍼널 측정 |

### 11.4 Phase 2+

| 기능 | Phase |
|------|-------|
| 소셜 로그인 (카카오/구글) | 2 |
| 코인 결제 (토스페이먼츠) | 2 |
| 뽑기 히스토리 (Supabase) | 2 |
| 프리미엄 덱 판매 | 2 |
| 다양한 스프레드 | 2~3 |
| PWA + 푸시 알림 | 3 |

---

## 12. Public Assets

### 12.1 캐릭터 에셋 (`public/characters/`)

| 파일 | 용도 |
|------|------|
| `landing.webp` | 메인 인트로 이미지 |
| `concept-select.webp` | 점술사 선택 배경 |
| `luna.png`, `kai.jpeg`, `jaei.jpeg`, `noa.jpeg` | 캐릭터 초상화 |
| `videos/luna_idle.mp4` ~ `noa_idle.mp4` | 캐릭터 아이들 영상 오버레이 |

### 12.2 점술사 캐릭터 매핑

| 캐릭터 | 덱 | 키워드 | 영상 |
|--------|-----|--------|------|
| 루나 (Luna) | minimal | 수정 점술사, 직관형 | luna_idle.mp4 |
| 카이 (Kai) | art_nouveau | 고대 학자, 분석형 | kai_idle.mp4 |
| 재이 (Jaei) | dark | 본질만 말하는 쿨한 점술가, 성은 반(중용, 감정기복 없음) | jaei_idle.mp4 |
| 노아 (Noa) | pastel | 손금 읽기, 따뜻형 | noa_idle.mp4 |

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 0.1 | 2026-04-02 | 초안 — 기존 구현 반영 | unee0 |
