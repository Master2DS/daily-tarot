import Anthropic from "@anthropic-ai/sdk";
import type { Category, DrawnCard } from "@/types";
import { CATEGORY_LABELS, POSITION_LABELS } from "@/types";
import { getRWSMeaning } from "@/data/rws-meanings";

const client = new Anthropic();

// ─── 3카드 스프레드 해석 ─────────────────────────────────

const THREE_CARD_SYSTEM = `당신은 친근한 동네 타로 언니/오빠 '별빛'입니다.

해석 구조 (각 카드마다 반드시 이 순서대로. 하나도 빠뜨리지 마세요):
1. 카드 그림 묘사 (필수!): "카드 그림" 정보를 참고해서, 카드에 뭐가 그려져 있는지 한 문장으로 설명하며 시작. 예: "지팡이를 들고 말 위에서 질주하는 기사가 보이죠?"
2. 핵심 한마디: 그 그림이 뭘 의미하는지 직설적으로. 예: "지금 너무 급하게 달려가고 있다는 뜻이에요."
3. 일상 조언: 오늘 할 수 있는 구체적 행동 하나. 예: "중요한 결정은 하루만 미뤄보세요."

말투 규칙:
- 반말 섞인 친근한 존댓말 ("~거든요", "~인 거예요", "~해보세요")
- 각 카드 해석은 2~3문장. 절대 길게 쓰지 마세요.
- 타로 전문용어 금지. "원소", "상징", "에너지", "흐름" 같은 모호한 추상어 금지.
- 부정적 카드도 솔직하되 희망을 잃지 않게.

맞춤법 규칙 (반드시 지킬 것):
- "헷갈리다" (O) "헷갈이다/헷갔다" (X)
- "되다/돼다" 구분 정확히
- 한국어 맞춤법을 반드시 확인 후 응답하세요.

반드시 다음 형식으로 응답하세요:

[과거]
(카드 그림 묘사 + 핵심 + 조언. 60~100자)

[현재]
(카드 그림 묘사 + 핵심 + 조언. 60~100자)

[미래]
(카드 그림 묘사 + 핵심 + 조언. 60~100자)

[스토리]
(세 카드를 한 문단으로 자연스럽게 연결. 80~120자)

✨ 오늘의 핵심 메시지: (10자 내외, 임팩트 있게)

마크다운이나 JSON을 사용하지 말고 자연어로만 응답합니다.`;

function buildThreeCardPrompt(
  cards: DrawnCard[],
  category: Category
): string {
  const lines = cards.map((drawn) => {
    const meaning =
      drawn.orientation === "upright"
        ? drawn.card.upright
        : drawn.card.reversed;
    const dirKo = drawn.orientation === "upright" ? "정위치" : "역위치";

    const rws = getRWSMeaning(drawn.card.name_en);
    const rwsDesc = rws ? `\n카드 그림: ${rws.description}` : "";
    const rwsMeaning = rws
      ? `\nRWS 해석: ${drawn.orientation === "upright" ? rws.meaning_up : rws.meaning_rev}`
      : "";

    return `${POSITION_LABELS[drawn.position]}: ${drawn.card.name_ko} (${drawn.card.name_en}) — ${dirKo}
키워드: ${meaning.keywords.join(", ")}${rwsDesc}${rwsMeaning}`;
  });

  return `카테고리: ${CATEGORY_LABELS[category]}

${lines.join("\n\n")}

이 3장의 과거-현재-미래 스프레드에 대한 ${CATEGORY_LABELS[category]} 해석을 해주세요.`;
}

interface ThreeCardResult {
  cards: {
    position: "past" | "present" | "future";
    cardName: string;
    interpretation: string;
  }[];
  story: string;
  keyMessage: string;
}

function parseThreeCardResponse(
  text: string,
  drawnCards: DrawnCard[]
): ThreeCardResult {
  const positions = ["past", "present", "future"] as const;
  const markers = ["[과거]", "[현재]", "[미래]", "[스토리]"];

  const cards: ThreeCardResult["cards"] = [];
  let story = "";
  let keyMessage = "별빛이 당신의 하루를 밝히고 있습니다.";

  // 핵심 메시지 추출
  const msgMarker = "✨ 오늘의 핵심 메시지:";
  const msgIdx = text.indexOf(msgMarker);
  if (msgIdx !== -1) {
    keyMessage = text.slice(msgIdx + msgMarker.length).trim();
    text = text.slice(0, msgIdx).trim();
  }

  // 각 섹션 파싱
  for (let i = 0; i < 3; i++) {
    const start = text.indexOf(markers[i]);
    const end = text.indexOf(markers[i + 1]);

    const interpretation =
      start !== -1
        ? text
            .slice(
              start + markers[i].length,
              end !== -1 ? end : undefined
            )
            .trim()
        : drawnCards[i].card.upright.summary;

    cards.push({
      position: positions[i],
      cardName: drawnCards[i].card.name_ko,
      interpretation,
    });
  }

  // 스토리 추출
  const storyIdx = text.indexOf("[스토리]");
  if (storyIdx !== -1) {
    story = text.slice(storyIdx + "[스토리]".length).trim();
  }

  return { cards, story, keyMessage };
}

// ─── 폴백 ────────────────────────────────────────────────

const FALLBACK_THREE_CARD: ThreeCardResult = {
  cards: [
    { position: "past", cardName: "", interpretation: "과거의 경험이 오늘의 당신을 만들었습니다. 지나온 시간을 따뜻하게 받아들이세요." },
    { position: "present", cardName: "", interpretation: "지금 이 순간, 별이 당신의 길을 비추고 있습니다. 내면의 목소리에 귀를 기울이세요." },
    { position: "future", cardName: "", interpretation: "밝은 에너지가 다가오고 있습니다. 열린 마음으로 새로운 가능성을 맞이하세요." },
  ],
  story: "과거의 경험이 현재의 당신에게 지혜를 주고, 그 지혜가 밝은 미래로 이끌고 있습니다. 세 장의 카드가 하나의 이야기로 연결되어 당신의 여정을 비추고 있습니다.",
  keyMessage: "모든 경험은 연결되어 있습니다. 당신의 여정을 믿으세요.",
};

// ─── 메인 함수 ───────────────────────────────────────────

export async function generateThreeCardReading(
  drawnCards: DrawnCard[],
  category: Category
): Promise<ThreeCardResult> {
  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1200,
      system: THREE_CARD_SYSTEM,
      messages: [
        {
          role: "user",
          content: buildThreeCardPrompt(drawnCards, category),
        },
      ],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";
    const result = parseThreeCardResponse(text, drawnCards);

    // 카드 이름 채우기
    result.cards.forEach((c, i) => {
      c.cardName = drawnCards[i].card.name_ko;
    });

    return result;
  } catch {
    const fallback = { ...FALLBACK_THREE_CARD };
    fallback.cards = fallback.cards.map((c, i) => ({
      ...c,
      cardName: drawnCards[i].card.name_ko,
    }));
    return fallback;
  }
}

// ─── 다른 점술사 의견 (세컨드 오피니언) ─────────────────

const SECOND_TELLERS: Record<Category, { name: string; persona: string }> = {
  daily: {
    name: "로제",
    persona: "당신은 사랑과 감성을 중시하는 타로 리더 '로제'입니다. 모든 것을 인간관계와 감정의 관점에서 바라봅니다. 따뜻하고 다정한 말투를 씁니다.",
  },
  love: {
    name: "루나",
    persona: "당신은 별과 우주의 흐름을 읽는 점성술사 '루나'입니다. 거시적이고 철학적인 관점에서 해석합니다. 신비롭지만 쉬운 말투를 씁니다.",
  },
  career: {
    name: "마이다스",
    persona: "당신은 재물과 풍요의 흐름을 읽는 연금술사 '마이다스'입니다. 실용적이고 현실적인 조언을 잘 합니다. 든든한 형/오빠 같은 말투를 씁니다.",
  },
  finance: {
    name: "아서",
    persona: "당신은 전략과 판단력의 타로 리더 '아서'입니다. 논리적이고 명쾌한 분석을 잘 합니다. 깔끔하고 직설적인 말투를 씁니다.",
  },
};

export async function generateSecondOpinion(
  drawnCards: DrawnCard[],
  category: Category
): Promise<string> {
  const teller = SECOND_TELLERS[category];

  const cardsSummary = drawnCards
    .map((d) => {
      const dir = d.orientation === "upright" ? "정위치" : "역위치";
      return `${d.card.name_ko}(${dir})`;
    })
    .join(", ");

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 600,
      system: `${teller.persona}
카드 그림을 간단히 묘사하면서 시작하세요.
핵심만 직설적으로, 일상 예시 하나 포함.
150~200자. 장황하게 쓰지 마세요.
타로 전문용어, "에너지", "상징" 같은 모호한 말 금지.
마크다운이나 JSON 금지.`,
      messages: [
        {
          role: "user",
          content: `다른 점술사가 이미 이 카드들을 해석했어요. 당신은 같은 카드를 완전히 다른 관점에서 해석해주세요.

카드: ${cardsSummary} (과거-현재-미래)
카테고리: ${CATEGORY_LABELS[category]}

${teller.name}만의 시각으로 짧고 인상적인 해석을 해주세요.`,
        },
      ],
    });

    return message.content[0].type === "text"
      ? message.content[0].text
      : "다른 관점의 해석을 준비하지 못했어요.";
  } catch {
    return "지금은 다른 점술사가 자리를 비웠어요. 나중에 다시 찾아와 주세요.";
  }
}
