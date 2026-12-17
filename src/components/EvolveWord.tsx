"use client";

import { useEffect, useState } from "react";

const WORDS = ["learn", "build", "ship", "evolve"];
const GLYPHS = "01<>/{}_#";

/** "Ready to ___?" – the word glitch-scrambles into the next one. */
export function EvolveWord() {
  const [i, setI] = useState(0);
  const [text, setText] = useState(WORDS[0]);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const target = WORDS[i];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setText(target), 0);
      return () => clearTimeout(t);
    }
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      setText(
        target
          .split("")
          .map((c, idx) =>
            idx < frame - 2 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (frame - 2 >= target.length) {
        setText(target);
        clearInterval(id);
      }
    }, 55);
    return () => clearInterval(id);
  }, [i]);

  return (
    <p className="text-xl font-medium text-white/90 sm:text-3xl">
      Ready to{" "}
      <span
        aria-live="off"
        className="inline-block min-w-[5.5ch] text-left font-mono font-bold text-[#fbbc05]"
      >
        {text}
      </span>
      ?
    </p>
  );
}
