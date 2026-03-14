# 별빛타로 MVP 개발 계획서

## Context
별빛타로는 매일 AI 타로 카드를 뽑고 해석을 받는 한국 B2C 웹서비스. 현재 기획 문서만 존재하며, PRD(docs/prd.md) 기반으로 MVP를 처음부터 구축한다. 핵심 목표는 "카드 뽑기 → 예쁜 카드 + AI 해석 → SNS 공유 → 바이럴 유입" 루프의 작동 검증.

---

## 프로젝트 구조

```
src/
├── app/
│   ├── layout.tsx              # 루트 레이아웃 (폰트, 메타, globals)
│   ├── page.tsx                # 랜딩 (SSR - SEO)
│   ├── reading/page.tsx        # 카드 뽑기 플로우 (CSR)
│   ├── result/page.tsx         # 결과 화면 (Hybrid)
│   ├── limit/page.tsx          # 일일 제한 안내
│   └── api/
│       ├── reading/route.ts    # Claude API 해석 생성
│       └── share/route.ts      # 공유 이미지 (서버 폴백)
├── components/
│   ├── landing/                # HeroSection, CategorySelector, DeckSelector
│   ├── reading/                # CardSpread, CardItem, CardFlip, ParticleEffect
│   ├── result/                 # CardDisplay, ReadingText, KeyMessage, HiddenCardCTA, ShareButtons
│   ├── share/                  # ShareImageCanvas
│   ├── ads/                    # RewardAdWrapper, BannerAdPlaceholder
│   └── common/                 # Header, Footer, LoadingSpinner, ErrorFallback
├── data/
│   └── tarot-cards.ts          # 78장 카드 정적 데이터
├── lib/
│   ├── claude.ts               # Claude API 클라이언트 + 프롬프트
│   ├── card-logic.ts           # 카드 뽑기 랜덤 로직
│   ├── daily-limit.ts          # LocalStorage 일일 제한 (KST)
│   ├── share-image.ts          # Canvas API 공유 이미지 생성
│   └── analytics.ts            # GA4 이벤트 헬퍼
├── hooks/
│   ├── useReading.ts           # 리딩 플로우 상태 관리 (Context)
│   ├── useDailyLimit.ts        # 일일 제한 확인
│   └── useCardAnimation.ts     # 애니메이션 시퀀스 제어
├── types/
│   └── index.ts                # 전체 타입 정의
└── styles/
    └── globals.css             # Tailwind + 커스텀 CSS 변수
```

---

## 데이터 모델

78장 카드 데이터를 `src/data/tarot-cards.ts`에 정적 내장 (DB 라운드트립 불필요, Phase 2에서 Supabase 활용).

### 핵심 타입 (`src/types/index.ts`)
- `TarotCard`: id, name_ko/en, arcana, suit, element, upright/reversed(keywords+summary), symbols, deck_images
- `ReadingState`: phase(landing→deck-select→card-spread→flipping→revealed→result→bonus), category, deckStyle, drawnCard, reading
- `ReadingResponse`: interpretation(300자), keyMessage(한줄)
- `DeckStyle`: 'art_nouveau' | 'pastel'
- `Category`: 'daily' | 'love' | 'career' | 'finance'

---

## 핵심 구현 사항

### 1) 카드 뒤집기 5단계 인터랙션 (Framer Motion)
| Phase | 내용 | 기술 |
|-------|------|------|
| 1. 배치 | 3~5장 부채꼴(-20°~+20°) + 미세 떨림 | motion.div + rotate |
| 2. 선택 | hover→scale 1.05+y-8, 선택→나머지 페이드→중앙 이동 | whileHover + AnimatePresence |
| 3. 기대감 | 0.3초 정지 + 배경 overlay 0.3 opacity | delay + motion.div |
| 4. 뒤집기 | 3D rotateY 800~1200ms, 90°에서 이미지 교체 | perspective + backfaceVisibility |
| 5. 공개 | 파티클 burst + scale 1.1→1.0 + 해석 페이드인 | Canvas 2D + motion |

### 2) AI 해석 (`src/lib/claude.ts` → `/api/reading`)
- System: 30년 베테랑 타로 리더 페르소나, 300자 내외, "✨ 오늘의 핵심 메시지:" 포함
- User: 카드명(한/영), 정/역위치, 카테고리, 키워드, 상징
- 프리페치: 카드 선택 시점에 API 호출 → 뒤집기 애니메이션(~1.5초) 동안 응답 대기
- 폴백: 10초 타임아웃 시 사전 작성 범용 해석 3종 랜덤 표시

### 3) 일일 제한 (`src/lib/daily-limit.ts`)
- LocalStorage에 KST 날짜 + 뽑기 여부 저장
- `Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul' })`로 정확한 KST 판별
- 제한 도달 시 `/limit`으로 리다이렉트 (카운트다운 + 공유 재유도)

### 4) SNS 공유 (`src/lib/share-image.ts`)
- Canvas API로 클라이언트 생성 (카드 이미지 + 핵심 메시지 + 로고)
- 비율: 인스타 9:16, 카카오 1:1, X 16:9
- Web Share API + 플랫폼별 폴백 링크

---

## 구현 순서 (8 스프린트)

### Sprint 0: 프로젝트 초기화 (1일)
- [x] `create-next-app` (App Router, TS, Tailwind, ESLint)
- [x] 의존성: `framer-motion`, `@anthropic-ai/sdk`
- [x] `.env.local` (ANTHROPIC_API_KEY)
- [x] `tailwind.config.ts` 커스텀 테마 (서비스 컬러 팔레트)
- [x] `layout.tsx` 루트 레이아웃 (Pretendard 폰트, 기본 메타)

### Sprint 1: 데이터 + AI 해석 API (2~3일)
- [ ] `src/types/index.ts` 전체 타입 정의
- [ ] `src/data/tarot-cards.ts` 78장 카드 데이터
- [ ] `src/lib/claude.ts` Claude 클라이언트 + 프롬프트
- [ ] `src/app/api/reading/route.ts` API Route
- [ ] AI 해석 품질 검증 (다양한 카드/카테고리 테스트)

### Sprint 2: 랜딩 페이지 (2일)
- [ ] `src/app/page.tsx` SSR 랜딩
- [ ] `HeroSection` (슬로건 + CTA)
- [ ] `CategorySelector` (4종 카테고리 카드 UI, 연애/금전/취업에 잠금 아이콘 표시 — MVP에서는 탭 시 잠금 무시하고 진행)
- [ ] `DeckSelector` (2종 덱 미리보기, 기본값 아르누보, 스킵 가능)
- [ ] SEO 메타/OG 태그

### Sprint 3: 카드 뽑기 인터랙션 (4~5일) ★핵심
- [ ] `src/lib/card-logic.ts` 카드 뽑기 로직
- [ ] `src/hooks/useReading.ts` 리딩 상태 관리
- [ ] `src/hooks/useCardAnimation.ts` 애니메이션 시퀀스
- [ ] `CardSpread` → `CardItem` → `CardFlip` → `ParticleEffect`
- [ ] `src/app/reading/page.tsx` 전체 플로우 통합
- [ ] 모바일 Safari 3D 애니메이션 호환성 확인

### Sprint 4: 결과 화면 (3일)
- [ ] `src/app/result/page.tsx`
- [ ] `CardDisplay` + `ReadingText`(페이드인) + `KeyMessage`
- [ ] `HiddenCardCTA` (숨은 행운 카드 글로우/펄스 효과)
- [ ] API 에러 시 범용 해석 폴백

### Sprint 5: 일일 제한 + 파생 카드 (2일)
- [ ] `src/lib/daily-limit.ts` + `useDailyLimit`
- [ ] `src/app/limit/page.tsx` (자정 카운트다운)
- [ ] 파생 카드 플로우: CTA→(광고 placeholder)→새 카드→해석

### Sprint 6: SNS 공유 (2~3일)
- [ ] `src/lib/share-image.ts` Canvas 공유 이미지
- [ ] `ShareButtons` (Web Share API + 폴백)
- [ ] OG 메타 태그 동적 생성

### Sprint 7: 광고 + 폴리싱 (2~3일)
- [ ] `RewardAdWrapper` (AdMob 또는 플레이스홀더)
- [ ] GA4 기본 이벤트 트래킹
- [ ] 크로스 브라우저 테스트 + 성능 최적화
- [ ] 면책 고지 ("오락 목적, 실제 미래 예측 아님")

**총 예상: ~18~22일**

---

## MVP 임시 처리 항목

| 항목 | MVP | Phase 2 전환 |
|------|-----|-------------|
| 리워드 광고 | 플레이스홀더 → 바로 파생 카드 | AdMob 정식 연동 |
| 배너 광고 | 빈 div | 실제 배너 |
| 회원 시스템 | 없음 (LocalStorage) | 소셜 로그인 |
| 카드 이미지 | 텍스트 플레이스홀더 (카드명 + 핵심 상징 아이콘/텍스트, 덱 스타일별 배경색) → 디자인 완성 시 교체 | R2 CDN |
| Supabase | 연결만 세팅, 미사용 | 히스토리/유저 DB |
| GA4 트래킹 | 기본 페이지뷰만 | 전체 퍼널 이벤트 |
| 추가 카테고리 | 4종 모두 무료, 단 연애/금전/취업에 잠금 아이콘 UI 표시 (탭하면 잠금 무시하고 열림) | 리워드/코인 과금으로 실제 잠금 |

---

## 검증 방법

1. **로컬 개발**: `npm run dev` → 전체 플로우(랜딩→카드선택→뒤집기→결과→공유) 수동 테스트
2. **AI 해석**: `/api/reading` 직접 호출로 다양한 카드/카테고리 조합 품질 확인
3. **모바일**: Chrome DevTools 모바일 시뮬레이터 + 실제 기기(iOS Safari, Samsung Internet)
4. **애니메이션**: 60fps 유지 확인 (DevTools Performance 탭)
5. **일일 제한**: LocalStorage 직접 조작으로 리셋/제한 상태 테스트
6. **공유 이미지**: Canvas 생성 → 다운로드하여 비율/품질 확인
7. **배포**: Vercel Preview 배포로 실제 환경 테스트
