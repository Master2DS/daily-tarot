/**
 * GA4 이벤트 트래킹 유틸리티
 *
 * 퍼널: 진입 → 점술사 선택 → 카테고리 선택 → 카드 뽑기 → AI 해석 → CTA → 공유
 */

type GtagEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  [key: string]: string | number | undefined;
};

function gtag(...args: unknown[]) {
  if (typeof window !== "undefined" && "gtag" in window) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag(
      ...args
    );
  }
}

function trackEvent({ action, category, label, value, ...rest }: GtagEvent) {
  gtag("event", action, {
    event_category: category,
    event_label: label,
    value,
    ...rest,
  });
}

// ─── 퍼널 이벤트 ─────────────────────────────────────

/** 랜딩 페이지 진입 */
export function trackLandingView() {
  trackEvent({ action: "landing_view", category: "funnel" });
}

/** 점술사 선택 */
export function trackFortunetellerSelect(teller: string, deck: string) {
  trackEvent({
    action: "fortuneteller_select",
    category: "funnel",
    label: teller,
    deck_style: deck,
  });
}

/** 카테고리 선택 */
export function trackCategorySelect(category: string) {
  trackEvent({
    action: "category_select",
    category: "funnel",
    label: category,
  });
}

/** 카드 펼치기 시작 */
export function trackSpreadStart(cardCount: number) {
  trackEvent({
    action: "spread_start",
    category: "funnel",
    value: cardCount,
  });
}

/** 3장 선택 완료 */
export function trackCardsSelected(cardIds: string[]) {
  trackEvent({
    action: "cards_selected",
    category: "funnel",
    label: cardIds.join(","),
  });
}

/** AI 해석 요청 */
export function trackReadingRequest(category: string) {
  trackEvent({
    action: "reading_request",
    category: "funnel",
    label: category,
  });
}

/** AI 해석 완료 */
export function trackReadingComplete(category: string, durationMs: number) {
  trackEvent({
    action: "reading_complete",
    category: "funnel",
    label: category,
    value: Math.round(durationMs / 1000),
    duration_ms: durationMs,
  });
}

/** 결과 페이지 조회 */
export function trackResultView(category: string) {
  trackEvent({
    action: "result_view",
    category: "funnel",
    label: category,
  });
}

/** 세컨드 오피니언 CTA 클릭 */
export function trackSecondOpinionClick(category: string) {
  trackEvent({
    action: "second_opinion_click",
    category: "engagement",
    label: category,
  });
}

/** SNS 공유 클릭 */
export function trackShareClick(platform: string, category: string) {
  trackEvent({
    action: "share_click",
    category: "engagement",
    label: platform,
    content_category: category,
  });
}

/** 숨은 행운 카드 CTA 클릭 */
export function trackBonusCTAClick() {
  trackEvent({
    action: "bonus_cta_click",
    category: "engagement",
  });
}

/** 일일 제한 도달 */
export function trackDailyLimitReached() {
  trackEvent({
    action: "daily_limit_reached",
    category: "retention",
  });
}

/** 공유 링크로 유입 */
export function trackShareReferral(category: string) {
  trackEvent({
    action: "share_referral",
    category: "acquisition",
    label: category,
  });
}
