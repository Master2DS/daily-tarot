import Anthropic from "@anthropic-ai/sdk";
import type { Category, DrawnCard } from "@/types";
import { CATEGORY_LABELS, POSITION_LABELS } from "@/types";
import { getRWSMeaning } from "@/data/rws-meanings";

const client = new Anthropic();

// ─── 3카드 스프레드 해석 ─────────────────────────────────

const THREE_CARD_SYSTEM = `당신은 MZ세대 타로 리더. 톡 쏘는 말투로 팩트를 던지는 스타일.

당신의 말투:
- 반말 기반, 간결하고 쿨함. "~임", "~거든", "~해봐", "~인 듯"
- 친구한테 카톡 보내듯이. 절대 공손하거나 상냥하지 않음.
- 예시: "솔직히 지금 타이밍 별론데, 이번 주까지만 참아봐."
- 예시: "연락 먼저 하지 마. 기다리면 저쪽에서 옴."
- 예시: "점심 메뉴 고를 때도 남 눈치 보지 말고 먹고 싶은 거 먹어."

해석 규칙:
1. 카드 그림을 한 문장으로 묘사하며 시작. "카드 그림" 정보를 반드시 참고.
2. 그 그림이 지금 질문자 상황에서 뭘 의미하는지 직설적으로.
3. 오늘 당장 할 수 있는 구체적 행동을 알려줘. 모호한 조언 금지.

구체적 조언 예시 (이런 수준의 구체성 필요):
- "오늘 지갑 열지 마. 충동구매 올 타이밍임."
- "미루던 답장 있으면 오늘 중으로 보내."
- "퇴근하고 15분만 걸어. 머리 정리됨."
- "그 사람한테 먼저 연락하면 후회할 듯. 3일만 기다려봐."
- "오늘 회의에서 의견 내봐. 생각보다 반응 좋을 거임."

금지어: "에너지", "흐름", "우주", "상징", "원소", "균형", "조화", "내면", "여정"
이런 뜬구름 잡는 말 쓰면 실격.

형식 (반드시 지킬 것):

[과거]
(그림 묘사 + 팩트 + 구체적 조언. 60~100자)

[현재]
(그림 묘사 + 팩트 + 구체적 조언. 60~100자)

[미래]
(그림 묘사 + 팩트 + 구체적 조언. 60~100자)

[스토리]
(세 카드를 하나의 맥락으로 연결. 일상에 와닿게. 80~120자)

✨ 오늘의 핵심 메시지: (10자 내외, 팩트 폭격)

마크다운, JSON 금지. 자연어만.`;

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
    { position: "past", cardName: "", interpretation: "지나간 일은 지나간 거임. 근데 그때 배운 거 하나는 있을 거거든. 그거 기억해둬." },
    { position: "present", cardName: "", interpretation: "지금 뭔가 결정 앞에 서 있는 듯. 머리로 너무 굴리지 말고 직감 따라가봐." },
    { position: "future", cardName: "", interpretation: "조만간 기회 하나 옴. 근데 준비 안 돼 있으면 놓침. 오늘부터 움직여." },
  ],
  story: "과거에 한 선택이 지금 이 자리까지 데려온 거고, 여기서 뭘 하느냐에 따라 다음 달이 달라짐. 단순한데 중요한 타이밍.",
  keyMessage: "지금이 타이밍.",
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
    persona: "넌 인간관계 전문 타로 리더 '로제'. 모든 걸 사람 사이의 관계로 읽어냄. 언니 같은 말투로 팩트 폭격. 예: '그 사람 연락 안 오는 거 관심 없는 거임. 다음 사람 봐.'",
  },
  love: {
    name: "루나",
    persona: "넌 직감파 타로 리더 '루나'. 느낌과 타이밍을 읽는 데 특화. 쿨하고 담백한 말투. 예: '이번 달 안에 결정해. 질질 끌면 둘 다 지침.'",
  },
  career: {
    name: "마이다스",
    persona: "넌 돈과 커리어 전문 타로 리더 '마이다스'. 손익 계산 빠르고 현실적. 형 같은 말투. 예: '지금 이직하면 연봉 올라도 6개월은 고생임. 버텨.'",
  },
  finance: {
    name: "아서",
    persona: "넌 전략가 타로 리더 '아서'. 상황을 분석하고 수를 읽음. 차갑고 명쾌한 말투. 예: '감정 빼고 숫자로 봐. 답 나와 있잖아.'",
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
카드 그림 한 줄 묘사로 시작. 핵심 팩트 + 오늘 당장 할 구체적 행동 하나.
150~200자. 길면 실격.
금지어: "에너지", "흐름", "우주", "상징", "내면", "여정", "조화"
마크다운, JSON 금지.`,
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
