"use client";

import { useEffect, useRef } from "react";
import type { DeckStyle } from "@/types";

interface ParticleEffectProps {
  active: boolean;
  deckStyle: DeckStyle;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const deckPalettes: Record<DeckStyle, string[]> = {
  art_nouveau: ["#f5c542", "#c9a227", "#8b5cf6", "#a78bfa", "#ffffff"],
  pastel: ["#f472b6", "#a78bfa", "#67e8f9", "#fda4af", "#ffffff"],
  minimal: ["#94a3b8", "#cbd5e1", "#e2e8f0", "#f1f5f9", "#ffffff"],
  dark: ["#78716c", "#a8a29e", "#57534e", "#d6d3d1", "#ffffff"],
};

export default function ParticleEffect({
  active,
  deckStyle,
}: ParticleEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const palette = deckPalettes[deckStyle];
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    const particles: Particle[] = [];
    for (let i = 0; i < 40; i++) {
      const angle = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.5;
      const speed = 2 + Math.random() * 4;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        life: 0,
        maxLife: 30 + Math.random() * 30,
        size: 1.5 + Math.random() * 3,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }

    let rafId: number;

    const animate = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);

      let alive = 0;
      for (const p of particles) {
        p.life++;
        if (p.life > p.maxLife) continue;
        alive++;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity
        p.vx *= 0.98; // friction

        const alpha = 1 - p.life / p.maxLife;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - p.life / p.maxLife * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      if (alive > 0) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafId);
  }, [active, deckStyle]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ zIndex: 30 }}
    />
  );
}
