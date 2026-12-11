"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#4285f4", "#ea4335", "#fbbc05", "#34a853"];

/** Stars behind the page that stretch into warp streaks the faster you scroll. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    const stars = Array.from({ length: 170 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.2 + Math.random() * 0.8,
      color: i % 9 === 0 ? COLORS[(i / 9) % COLORS.length] : "#f6f3ea",
    }));
    let lastScroll = window.scrollY;
    let speed = 0;
    let comet: { x: number; y: number; life: number; color: string } | null = null;
    let raf = 0;

    const draw = () => {
      const moved = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      speed += (moved - speed) * 0.15;

      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (!still) {
          star.y -= (0.08 + speed * 0.35) * star.depth / height;
          star.y = ((star.y % 1) + 1) % 1;
        }
        const size = star.depth * 2.4;
        const streak = Math.min(120, Math.abs(speed) * star.depth * 2.2);
        ctx.globalAlpha = 0.25 + star.depth * 0.55;
        ctx.fillStyle = star.color;
        ctx.fillRect(star.x * width, star.y * height, size, size + streak);
      }

      if (!still) {
        if (!comet && Math.random() < 0.006) {
          comet = {
            x: Math.random() * width,
            y: Math.random() * height * 0.5,
            life: 1,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
          };
        }
        if (comet) {
          ctx.globalAlpha = comet.life;
          ctx.strokeStyle = comet.color;
          ctx.lineWidth = 3;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(comet.x, comet.y);
          ctx.lineTo(comet.x - 90, comet.y - 45);
          ctx.stroke();
          comet.x += 11;
          comet.y += 5.5;
          comet.life -= 0.015;
          if (comet.life <= 0) comet = null;
        }
        raf = requestAnimationFrame(draw);
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cancelAnimationFrame(raf);
      draw();
    };

    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}
