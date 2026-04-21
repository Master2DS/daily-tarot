import { ImageResponse } from "next/og";
import { type NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const cards = searchParams.get("cards") || "오늘의 타로";
  const message = searchParams.get("message") || "별빛타로에서 카드를 뽑아보세요";
  const category = searchParams.get("category") || "daily";

  const categoryLabel: Record<string, string> = {
    daily: "오늘의 운세",
    love: "연애운",
    career: "취업/직장운",
    finance: "금전운",
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200",
          height: "630",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0c0a1a 0%, #1e1b4b 50%, #2e1065 100%)",
          fontFamily: "sans-serif",
          color: "#e8e4f0",
          padding: "60px",
        }}
      >
        {/* 상단 라벨 */}
        <div
          style={{
            display: "flex",
            fontSize: "20px",
            color: "#a78bfa",
            letterSpacing: "6px",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}
        >
          {categoryLabel[category] || "오늘의 운세"} · 3카드 스프레드
        </div>

        {/* 카드 이름 */}
        <div
          style={{
            display: "flex",
            fontSize: "42px",
            fontWeight: "bold",
            color: "#f5c542",
            marginBottom: "28px",
            textAlign: "center",
          }}
        >
          {cards}
        </div>

        {/* 핵심 메시지 */}
        <div
          style={{
            display: "flex",
            fontSize: "26px",
            color: "#e8e4f0",
            textAlign: "center",
            maxWidth: "900px",
            lineHeight: "1.5",
            marginBottom: "40px",
          }}
        >
          ✨ {message}
        </div>

        {/* 하단 브랜딩 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              fontWeight: "bold",
              background: "linear-gradient(90deg, #8b5cf6, #f472b6)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            별빛타로
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "16px",
              color: "#6b6280",
            }}
          >
            나도 카드 뽑아보기 →
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
