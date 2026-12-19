
"use client";

import { useEffect, useRef } from "react";

export function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;

        const percentage =
          scrollableHeight > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
            : 0;

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${percentage})`;
        }

        frameRef.current = null;
      });
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    // the one reading-progress bar for every page: four hard bands, like the rest of the theme
    <div aria-hidden className="fixed inset-x-0 top-0 z-40 h-1.5">
      <div
        ref={progressRef}
        className="h-full w-full origin-left bg-[linear-gradient(90deg,#4285f4_25%,#ea4335_25%_50%,#fbbc05_50%_75%,#34a853_75%)] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
