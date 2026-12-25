"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/motion";

/**
 * Tilted scrolling banner. It drifts on its own and reacts to scrolling: faster the harder
 * you scroll, leaning into the movement, and running backwards when you scroll up.
 * Decorative: the same words appear elsewhere on the page.
 */
export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const loop = gsap.to(track.current, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
      // start deep into the loop so it can also play backwards without running out
      loop.totalTime(loop.duration() * 100);

      const lean = gsap.quickTo(track.current, "skewX", { duration: 0.4, ease: "power3.out" });
      let direction = 1;
      let settle: gsap.core.Tween | undefined;

      const scroll = ScrollTrigger.create({
        onUpdate(self) {
          const velocity = self.getVelocity();
          direction = velocity < 0 ? -1 : 1;
          loop.timeScale(direction * (1 + Math.min(7, Math.abs(velocity) / 260)));
          lean(gsap.utils.clamp(-14, 14, velocity / -160));
          // ease back to a calm drift once the scrolling stops
          gsap.to(loop, { timeScale: direction, duration: 0.9, ease: "power2.out", overwrite: true });
          settle?.kill();
          settle = gsap.delayedCall(0.15, () => lean(0));
        },
      });

      return () => {
        scroll.kill();
        settle?.kill();
      };
    });
  });

  return (
    <div aria-hidden className="relative -mx-4 my-6 -rotate-2 border-y-3 border-black bg-[#fbbc05] py-3 text-black">
      <div ref={track} className="flex w-max text-2xl font-bold uppercase will-change-transform sm:text-3xl">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-8 pr-8">
                {item}
                <span className="size-3 rotate-45 bg-black" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
