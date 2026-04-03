# 별빛타로 Art Nouveau 덱 — 이미지 생성 가이드

## 공통 스타일 규칙

### 필수 스타일 프롬프트 (모든 카드에 앞에 붙일 것)

```
Art Nouveau tarot card illustration in the style of Alphonse Mucha lithograph posters,
bold black outlines defining all figures and decorative elements,
flowing organic S-curves throughout hair, fabric, and botanical ornaments,
ornate decorative border with arched frame and circular halo behind the figure,
muted warm color palette on cream/beige background,
flat decorative coloring with subtle gradients, no photorealistic rendering,
lush botanical elements (flowers, vines, leaves) filling borders and negative space,
figure occupying 70-80% of the composition,
lithograph print texture with slight grain,
vertical composition 2:3 aspect ratio, no text, no card title, no numbers
```

### 색상 팔레트 (실제 뮈샤 원작 기준)

| 용도 | 컬러 | Hex |
|------|------|-----|
| 배경 주조 | Cream / Warm Beige | #f5f0e1 |
| 배경 보조 | Pale Mint / Sage | #c5d5c5 |
| 강조/장식 | Mustard Gold | #c9a84c |
| 머리카락/따뜻한 톤 | Terracotta Orange | #c67d4a |
| 포인트 | Dusty Rose | #c9878f |
| 윤곽선 | Warm Dark Brown | #3d2b1f |
| 차가운 보조 | Muted Teal | #6b9e9e |

### 기술 스펙

| 항목 | 값 |
|------|-----|
| 비율 | 2:3 (세로형) |
| 권장 해상도 | 768 x 1152px (최소) |
| 최종 포맷 | WebP (품질 85) |
| 파일명 규칙 | `{card_id}.webp` (예: `major_00.webp`, `cups_05.webp`) |
| 저장 경로 | `public/cards/art_nouveau/` |

### 금지 사항

- 카드 위에 텍스트/글자/숫자 넣지 않기 (앱에서 오버레이로 표시)
- RWS(라이더 웨이트) 원본을 그대로 복사하지 않기 (저작권)
- 사실적 인물 사진풍 금지 — 뮈샤 리소그래프 일러스트레이션 스타일 유지
- 과도한 고어/공포 표현 금지 (Death, Tower 등도 아름답게)
- 선명한 원색/네온 금지 — 뮤트 톤 유지
- 3D 렌더링/디지털 매끈함 금지 — 판화 인쇄물 질감 유지

### 원소별 분위기 가이드

| Element | 분위기 | 보조 컬러 |
|---------|--------|----------|
| Fire (완드) | 따뜻하고 열정적, 촛불/황혼 광원 | Terracotta, Mustard, Burnt Sienna |
| Water (컵) | 몽환적이고 감성적, 달빛/물 반사 | Pale Teal, Silver-Sage, Pearl |
| Air (소드) | 맑고 날카로운, 새벽/바람 느낌 | Pale Blue-Grey, Cool Mint, Silver |
| Earth (펜타클) | 풍요롭고 안정적, 따뜻한 자연광 | Olive Green, Gold, Warm Copper |

### 뮈샤 스타일 핵심 체크리스트

- [ ] 굵은 검은 아웃라인이 인물/장식 요소를 명확하게 구분하는가?
- [ ] 머리카락이 풍성하게 흘러내리며 장식적 덩굴 역할을 하는가?
- [ ] 원형 후광(halo) 또는 아치형 프레임이 인물 뒤에 있는가?
- [ ] 채도가 낮고 따뜻한 뮤트 톤인가? (선명한 색 X)
- [ ] 평면적 채색 + 리소그래프 질감이 느껴지는가?
- [ ] 식물/꽃 장식이 프레임과 빈 공간을 채우는가?
