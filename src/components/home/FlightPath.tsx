"use client";

import { useEffect, useRef } from "react";
import { Rocket } from "lucide-react";

/** A dashed trajectory that a rocket travels down as the timeline scrolls past. */
export function FlightPath({ children }: { children: React.ReactNode }) {
  const path = useRef<HTMLDivElement>(null);
  const rocket = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // hold the elements: React can clear the refs before this effect is cleaned up
    const track = path.current;
    const ship = rocket.current;
    if (!track || !ship) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const box = track.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - box.top) / box.height));
      ship.style.top = `${progress * 100}%`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={path} className="relative mt-14 pl-16 sm:pl-24">
      <div aria-hidden className="absolute inset-y-0 left-5 border-l-4 border-dashed border-[#f6f3ea]/40 sm:left-8" />
      <span
        ref={rocket}
        aria-hidden
        className="absolute left-5 top-0 z-10 flex size-12 -translate-x-[22px] -translate-y-1/2 items-center justify-center rounded-full border-3 border-black bg-[#f6f3ea] text-black sm:left-8"
      >
        <Rocket className="size-6 rotate-[135deg]" />
      </span>
      {children}
    </div>
  );
}
