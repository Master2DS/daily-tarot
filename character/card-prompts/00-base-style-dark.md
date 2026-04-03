# 별빛타로 재이(Jaei) Dark 덱 — 이미지 생성 가이드

## 확정 레퍼런스
- `character/card/jaei/select 1.jpeg` (Fashion_illustration_tarot_202604040129)

## 공통 스타일 프롬프트 (모든 카드에 앞에 붙일 것)

```
Fashion illustration tarot card, bold graphic editorial style, ABSOLUTELY NO OUTLINES NO LINEWORK, shapes defined only by color contrast and flat color areas, flat color blocking with hand-painted gouache and marker texture, stylized exaggerated figure proportions, contemporary fashion-forward styling with designer accessories and pattern mixing, geometric confetti and flower petals scattered in the air, large bold circular sun or moon shape in the background, geometric color-blocked background with soft pastel planes, no 3D rendering no photorealism, vertical composition 9:16 aspect ratio, no text no card title no numbers no letters. Color structure: 40 percent light bright base tones for background sky and large open areas, 20 percent mid-tone muted natural colors for environment and secondary elements, 25 percent high saturation vivid accent colors for key clothing and focal points, 10 percent black and dark tones for hair sunglasses shoes and contrast, 5 percent pure white for highlights and breathing space.
```

## 색상 구조

| 역할 | 비율 | 적용 영역 |
|------|------|----------|
| 밝은 베이스 | ~40% | 배경 하늘, 기하학적 면 분할, 넓은 여백 |
| 중간톤 | ~20% | 절벽/환경, 옷 안감 패턴, 보조 요소 |
| 고채도 포인트 | ~25% | 메인 의상, 핵심 소품, 시선 끄는 요소 |
| 블랙/다크 | ~10% | 머리카락, 선글라스, 부츠, 그림자 |
| 화이트 | ~5% | 하이라이트, 장미, 강아지, 숨쉬는 공간 |

## 카드별 키컬러 규칙
- 매 카드마다 고채도 포인트 색을 변주 (핫핑크, 네온그린, 코발트블루, 레몬옐로, 네온오렌지 등)
- 같은 카드 안에서 2가지 고채도 컬러를 대비시킬 것 (select 1: 핫핑크 vs 그린)

## 공통 요소
- 인물: 선글라스 착용, 짧은 검정 머리, 현대적 하이패션 스타일링
- 소품: 청키 플랫폼 부츠, 패턴 믹스 (기하학, 레오파드, 체크 등)
- 배경: 기하학적 면 분할 + 큰 원형(태양/달) + 컨페티/꽃잎
- 강아지: 흰색 소형견, 빨간 반다나 (The Fool 전용)

## 금지 사항
- 아웃라인/윤곽선 절대 금지
- 텍스트/글자/숫자 금지
- 사실적 인물 사진풍 금지
- 3D 렌더링 금지
- RWS 원본 이미지 직접 복사 금지 (구도 참고만)

## 기술 스펙

| 항목 | 값 |
|------|-----|
| 비율 | 9:16 |
| 권장 해상도 | 1080 x 1920px |
| 최종 포맷 | WebP (품질 85) |
| 파일명 규칙 | `{card_id}.webp` (예: `major_00.webp`) |
| 저장 경로 | `public/cards/dark/` |
