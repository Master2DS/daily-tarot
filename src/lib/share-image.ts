/**
 * 공유 이미지 생성 (Canvas API)
 *
 * 포맷:
 * - 인스타 스토리: 1080x1920 (9:16)
 * - 카카오톡/일반: 1080x1080 (1:1)
 */

interface ShareImageOptions {
  cards: { name: string; position: string; interpretation: string }[];
  keyMessage: string;
  category: string;
  format: "story" | "square";
}

const COLORS = {
  bg: "#0c0a1a",
  bgGradientMid: "#1e1b4b",
  bgGradientEnd: "#2e1065",
  gold: "#f5c542",
  primary: "#8b5cf6",
  primaryLight: "#a78bfa",
  text: "#e8e4f0",
  muted: "#6b6280",
  rose: "#f472b6",
};

const CATEGORY_LABELS: Record<string, string> = {
  daily: "오늘의 운세",
  love: "연애운",
  career: "취업/직장운",
  finance: "금전운",
};

function createGradientBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number
) {
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, COLORS.bg);
  gradient.addColorStop(0.5, COLORS.bgGradientMid);
  gradient.addColorStop(1, COLORS.bgGradientEnd);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
}

function drawStars(ctx: CanvasRenderingContext2D, w: number, h: number) {
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = Math.random() * 1.5 + 0.5;
    const alpha = Math.random() * 0.4 + 0.1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(232, 228, 240, ${alpha})`;
    ctx.fill();
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split("");
  const lines: string[] = [];
  let currentLine = "";

  for (const char of words) {
    const testLine = currentLine + char;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && currentLine.length > 0) {
      lines.push(currentLine);
      currentLine = char;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export async function generateShareImage(
  options: ShareImageOptions
): Promise<Blob> {
  const { cards, keyMessage, category, format } = options;

  const w = 1080;
  const h = format === "story" ? 1920 : 1080;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // 배경
  createGradientBackground(ctx, w, h);
  drawStars(ctx, w, h);

  // 상단 장식선
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.3;
  ctx.beginPath();
  ctx.moveTo(w * 0.1, format === "story" ? 180 : 100);
  ctx.lineTo(w * 0.9, format === "story" ? 180 : 100);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // 카테고리 라벨
  const topY = format === "story" ? 220 : 130;
  ctx.font = "500 28px sans-serif";
  ctx.fillStyle = COLORS.primaryLight;
  ctx.textAlign = "center";
  ctx.fillText(
    `${CATEGORY_LABELS[category] || "오늘의 운세"} · 3카드 스프레드`,
    w / 2,
    topY
  );

  // 카드 이름 (3장)
  const cardNamesY = topY + 70;
  ctx.font = "bold 48px sans-serif";
  ctx.fillStyle = COLORS.gold;
  const cardNames = cards.map((c) => c.name).join("  ·  ");
  ctx.fillText(cardNames, w / 2, cardNamesY);

  // 위치 라벨
  const posY = cardNamesY + 40;
  ctx.font = "400 24px sans-serif";
  ctx.fillStyle = COLORS.muted;
  const posLabels = cards.map((c) => c.position).join("          ");
  ctx.fillText(posLabels, w / 2, posY);

  // 구분선
  const dividerY = posY + 40;
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.2;
  ctx.beginPath();
  ctx.moveTo(w * 0.2, dividerY);
  ctx.lineTo(w * 0.8, dividerY);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // 각 카드 해석 (스토리 모드에서만 상세)
  if (format === "story") {
    let y = dividerY + 50;
    ctx.textAlign = "left";
    const margin = 80;
    const maxTextWidth = w - margin * 2;

    for (const card of cards) {
      // 위치 라벨
      ctx.font = "bold 22px sans-serif";
      ctx.fillStyle = COLORS.gold;
      ctx.fillText(`${card.position}`, margin, y);

      // 카드 이름
      ctx.font = "400 22px sans-serif";
      ctx.fillStyle = COLORS.muted;
      ctx.fillText(`  ${card.name}`, margin + ctx.measureText(card.position).width, y);
      y += 36;

      // 해석 텍스트
      ctx.font = "400 26px sans-serif";
      ctx.fillStyle = COLORS.text;
      const lines = wrapText(ctx, card.interpretation, maxTextWidth);
      for (const line of lines.slice(0, 3)) {
        ctx.fillText(line, margin, y);
        y += 36;
      }
      y += 20;
    }
  }

  // 핵심 메시지 박스
  const msgBoxY = format === "story" ? h - 500 : h - 400;
  const msgBoxH = 120;
  const msgBoxPadding = 60;

  // 박스 배경
  ctx.fillStyle = "rgba(245, 197, 66, 0.08)";
  const radius = 24;
  ctx.beginPath();
  ctx.roundRect(msgBoxPadding, msgBoxY, w - msgBoxPadding * 2, msgBoxH, radius);
  ctx.fill();

  // 박스 보더
  ctx.strokeStyle = "rgba(245, 197, 66, 0.2)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(msgBoxPadding, msgBoxY, w - msgBoxPadding * 2, msgBoxH, radius);
  ctx.stroke();

  // 핵심 메시지 텍스트
  ctx.textAlign = "center";
  ctx.font = "500 20px sans-serif";
  ctx.fillStyle = "rgba(245, 197, 66, 0.6)";
  ctx.fillText("오늘의 핵심 메시지", w / 2, msgBoxY + 40);

  ctx.font = "bold 30px sans-serif";
  ctx.fillStyle = COLORS.gold;
  ctx.fillText(`✨ ${keyMessage}`, w / 2, msgBoxY + 85);

  // 하단 브랜딩
  const brandY = h - 120;
  ctx.font = "bold 36px sans-serif";
  const brandGradient = ctx.createLinearGradient(
    w / 2 - 80,
    brandY,
    w / 2 + 80,
    brandY
  );
  brandGradient.addColorStop(0, COLORS.primary);
  brandGradient.addColorStop(1, COLORS.rose);
  ctx.fillStyle = brandGradient;
  ctx.fillText("별빛타로", w / 2, brandY);

  ctx.font = "400 22px sans-serif";
  ctx.fillStyle = COLORS.muted;
  ctx.fillText("나도 카드 뽑아보기 →", w / 2, brandY + 40);

  // 하단 장식선
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.3;
  ctx.beginPath();
  ctx.moveTo(w * 0.1, h - 60);
  ctx.lineTo(w * 0.9, h - 60);
  ctx.stroke();
  ctx.globalAlpha = 1;

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob!),
      "image/png",
      1.0
    );
  });
}

/** Blob을 다운로드 */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
