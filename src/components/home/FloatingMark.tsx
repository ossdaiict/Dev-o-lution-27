"use client";

import { useEffect, useRef } from "react";
import { animate } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";

/** The big "?" in the empty lineup, drifting as if weightless. */
export function FloatingMark() {
  const mark = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!mark.current || prefersReducedMotion()) return;

    const drift = animate(mark.current, {
      y: { from: 8, to: -12 },
      rotate: { from: -7, to: 7 },
      duration: 2200,
      ease: "inOutSine",
      loop: true,
      alternate: true,
    });
    return () => void drift.revert();
  }, []);

  return (
    <p ref={mark} aria-hidden className="extrude font-display text-7xl text-[#fbbc05] sm:text-8xl">
      ?
    </p>
  );
}
