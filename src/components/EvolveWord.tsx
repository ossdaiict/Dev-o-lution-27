"use client";

import { useEffect, useRef } from "react";
import { animate, scrambleText } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";

const WORDS = ["learn", "build", "ship", "evolve"];
const GLYPHS = "01<>/{}_#";

/** "Ready to ___?" – the word in the blank glitch-scrambles into the next one. */
export function EvolveWord() {
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = word.current;
    if (!el) return;

    const still = prefersReducedMotion();
    let i = 0;
    let scramble: ReturnType<typeof animate> | undefined;

    const id = setInterval(() => {
      i = (i + 1) % WORDS.length;
      if (still) {
        el.textContent = WORDS[i];
        return;
      }
      scramble?.cancel();
      scramble = animate(el, {
        textContent: scrambleText({ text: WORDS[i], chars: GLYPHS, revealRate: 22, settleDuration: 260 }),
      });
    }, 2400);

    return () => {
      clearInterval(id);
      scramble?.cancel();
    };
  }, []);

  return (
    <p data-hero="rise" className="text-xl font-medium text-white/90 sm:text-3xl">
      Ready to{" "}
      {/* a fixed-width blank, so the line doesn't shuffle as the word changes length */}
      <span className="inline-block w-[7ch] border-b-3 border-dashed border-[#f6f3ea]/50 text-center font-mono font-bold text-[#fbbc05]">
        <span ref={word} aria-live="off">
          {WORDS[0]}
        </span>
      </span>
      ?
    </p>
  );
}
