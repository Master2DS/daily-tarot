import { NextRequest, NextResponse } from "next/server";
import { generateSecondOpinion } from "@/lib/claude";
import { getCardById } from "@/data/tarot-cards";
import type { Category, DrawnCard, Orientation, SpreadPosition } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cards, category } = body;

    if (!Array.isArray(cards) || cards.length !== 3) {
      return NextResponse.json({ error: "cards must be 3" }, { status: 400 });
    }

    const drawnCards: DrawnCard[] = cards.map(
      (c: { cardId: string; orientation: Orientation; position: SpreadPosition }) => ({
        card: getCardById(c.cardId)!,
        orientation: c.orientation,
        position: c.position,
      })
    );

    const opinion = await generateSecondOpinion(
      drawnCards,
      category as Category
    );

    return NextResponse.json({ opinion });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
