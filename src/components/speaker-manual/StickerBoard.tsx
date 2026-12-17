"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

/** A list whose items can be thrown around with a mouse. Touch is left alone so it can scroll. */
export function StickerBoard({ children }: { children: React.ReactNode }) {
  const board = useRef<HTMLUListElement>(null);

  useEffect(() => {
    gsap.registerPlugin(Draggable);
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine)", () => {
      const stickers = Draggable.create(board.current!.children, {
        bounds: board.current,
        type: "x,y",
        zIndexBoost: false, // would lift it above the sticky navbar
      });
      return () => stickers.forEach((s) => s.kill());
    });
    return () => mm.revert();
  }, []);

  return (
    <ul
      ref={board}
      className="mx-auto mt-8 flex max-w-4xl flex-wrap content-center justify-center gap-x-5 gap-y-7 py-6 pointer-fine:min-h-80 pointer-fine:border-3 pointer-fine:border-dashed pointer-fine:border-[#f6f3ea]/30 pointer-fine:px-6"
    >
      {children}
    </ul>
  );
}
