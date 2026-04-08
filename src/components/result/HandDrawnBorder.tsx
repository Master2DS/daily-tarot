"use client";

import { useRef, useEffect, useState, useMemo } from "react";

interface HandDrawnBorderProps {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
  pill?: boolean;
  bg?: string;
}

/**
 * 라운드 사각형 경로를 삐뚤삐뚤한 손그림 스타일로 생성
 * Figma 외곽선 설정: 빈도 1000%, 흔들기 100%, 부드럽게 100% 모방
 */
function generateHandDrawnPath(
  w: number,
  h: number,
  r: number,
  seed: number,
): string {
  // seeded random
  let s = seed;
  const rand = () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s / 2147483647) * 2 - 1; // -1 ~ 1
  };

  const jitter = 0.5; // 흔들기 강도 (px) — 더 부드럽게
  const step = 10; // 빈도: 몇 px마다 점을 찍을지 (클수록 부드러움)

  // 라운드 사각형의 직선 구간을 점으로 분할
  const points: [number, number][] = [];

  const addLine = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    nx: number,
    ny: number,
  ) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    const steps = Math.max(2, Math.round(len / step));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      points.push([
        x1 + dx * t + rand() * jitter * nx,
        y1 + dy * t + rand() * jitter * ny,
      ]);
    }
  };

  // 코너 아크를 점으로 분할
  const addArc = (cx: number, cy: number, startAngle: number) => {
    const arcSteps = Math.max(4, Math.round((r * Math.PI) / 2 / step));
    for (let i = 0; i <= arcSteps; i++) {
      const angle = startAngle + (Math.PI / 2) * (i / arcSteps);
      const px = cx + r * Math.cos(angle);
      const py = cy + r * Math.sin(angle);
      // 코너에서는 법선 방향으로 jitter
      points.push([
        px + rand() * jitter * Math.cos(angle),
        py + rand() * jitter * Math.sin(angle),
      ]);
    }
  };

  // 시작점: 상단 왼쪽 코너 끝
  // top edge (왼→오)
  addLine(r, 0, w - r, 0, 0, -1);
  // top-right corner
  addArc(w - r, r, -Math.PI / 2);
  // right edge (위→아래)
  addLine(w, r, w, h - r, 1, 0);
  // bottom-right corner
  addArc(w - r, h - r, 0);
  // bottom edge (오→왼)
  addLine(w - r, h, r, h, 0, 1);
  // bottom-left corner
  addArc(r, h - r, Math.PI / 2);
  // left edge (아래→위)
  addLine(0, h - r, 0, r, -1, 0);
  // top-left corner
  addArc(r, r, Math.PI);

  // Catmull-Rom → cubic bezier로 부드러운 곡선 생성
  if (points.length < 3) return "";

  const d: string[] = [];
  d.push(`M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`);

  for (let i = 0; i < points.length; i++) {
    const p0 = points[(i - 1 + points.length) % points.length];
    const p1 = points[i];
    const p2 = points[(i + 1) % points.length];
    const p3 = points[(i + 2) % points.length];

    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

    d.push(
      `C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`,
    );
  }
  d.push("Z");
  return d.join(" ");
}

export default function HandDrawnBorder({
  children,
  className = "",
  borderColor = "#0b0d06",
  pill = false,
  bg,
}: HandDrawnBorderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const seedRef = useRef(Math.floor(Math.random() * 100000));

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setSize({
        w: Math.round(entry.contentRect.width),
        h: Math.round(entry.contentRect.height),
      });
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const r = pill
    ? Math.round(size.h / 2)
    : Math.min(50, Math.round(size.h / 2));

  const path = useMemo(
    () =>
      size.w > 0
        ? generateHandDrawnPath(size.w - 2, size.h - 2, r, seedRef.current)
        : "",
    [size.w, size.h, r],
  );

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {path && (
        <svg
          className="pointer-events-none absolute inset-0 z-0 overflow-visible"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          fill="none"
          aria-hidden="true"
        >
          <g transform="translate(1,1)">
            {bg && <path d={path} fill={bg} />}
            <path d={path} stroke={borderColor} strokeWidth="1.2" fill="none" />
          </g>
        </svg>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
