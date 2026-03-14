import { NextRequest, NextResponse } from "next/server";
import { generateThreeCardReading } from "@/lib/claude";
import { getCardById } from "@/data/tarot-cards";
import type { Category, DrawnCard, Orientation, SpreadPosition } from "@/types";

const VALID_CATEGORIES: Category[] = ["daily", "love", "career", "finance"];
const VALID_ORIENTATIONS: Orientation[] = ["upright", "reversed"];
const VALID_POSITIONS: SpreadPosition[] = ["past", "present", "future"];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cards, category } = body;

    // 유효성 검증
    if (!Array.isArray(cards) || cards.length !== 3) {
      return NextResponse.json(
        { error: "cards must be an array of 3" },
        { status: 400 }
      );
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return NextResponse.json(
        { error: "Invalid category" },
        { status: 400 }
      );
    }

    const drawnCards: DrawnCard[] = [];

    for (const c of cards) {
      if (!c.cardId || !VALID_ORIENTATIONS.includes(c.orientation) || !VALID_POSITIONS.includes(c.position)) {
        return NextResponse.json(
          { error: "Invalid card data" },
          { status: 400 }
        );
      }

      const card = getCardById(c.cardId);
      if (!card) {
        return NextResponse.json(
          { error: `Card not found: ${c.cardId}` },
          { status: 404 }
        );
      }

      drawnCards.push({
        card,
        orientation: c.orientation,
        position: c.position,
      });
    }

    const reading = await generateThreeCardReading(drawnCards, category);
    return NextResponse.json(reading);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
