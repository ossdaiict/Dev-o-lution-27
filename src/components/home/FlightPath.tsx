"use client";

import { useRef } from "react";
import { Rocket } from "lucide-react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/motion";

/** Where on screen (from the top) the rocket sits while the timeline scrolls past it. */
const ROCKET_LINE = "62%";

/**
 * The timeline's flight path. Scrolling flies the rocket down the line and paints the trail
 * behind it; each `data-milestone` child brings in its card as it scrolls into view and, when
 * the rocket reaches it, lights its marker and sends a ring out from its `data-ping`.
 * With reduced motion the path is simply drawn complete.
 */
export function FlightPath({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const path = root.current!;
        const rocket = path.querySelector<HTMLElement>("[data-rocket]")!;
        const nose = path.querySelector<HTMLElement>("[data-rocket-icon]")!;
        const turn = gsap.quickTo(nose, "rotation", { duration: 0.35, ease: "back.out(2)" });

        // the trail is uncovered rather than stretched, so its colour bands stay level with their milestones
        gsap.set("[data-trail]", { clipPath: "inset(0 0 100% 0)" });

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: path,
              start: `top ${ROCKET_LINE}`,
              end: `bottom ${ROCKET_LINE}`,
              scrub: 0.5,
              invalidateOnRefresh: true,
              // the rocket points the way you are scrolling
              onUpdate: (self) => turn(self.direction === 1 ? 135 : -45),
            },
          })
          .to("[data-trail]", { clipPath: "inset(0 0 0% 0)" }, 0)
          .to(rocket, { y: () => path.offsetHeight }, 0);

        gsap.utils.toArray<HTMLElement>("[data-milestone]", path).forEach((stop) => {
          const marker = stop.querySelector<HTMLElement>("[data-marker]")!;
          const card = stop.querySelector<HTMLElement>("[data-card]")!;
          const ping = stop.querySelector<HTMLElement>("[data-ping]");
          // cards fly in from their own side of the line
          const fromLeft = card.getBoundingClientRect().left < marker.getBoundingClientRect().left;

          gsap.set(marker, { scale: 0.45, opacity: 0.45 });
          gsap.from(card, {
            x: fromLeft ? -70 : 70,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });

          ScrollTrigger.create({
            trigger: marker,
            start: `center ${ROCKET_LINE}`,
            onEnter: () => {
              gsap.to(marker, { scale: 1, opacity: 1, duration: 0.7, ease: "elastic.out(1, 0.4)", overwrite: true });
              if (ping) {
                gsap.fromTo(
                  ping,
                  { scale: 1, opacity: 0.9 },
                  { scale: 4.5, opacity: 0, duration: 0.9, ease: "power2.out", overwrite: true },
                );
              }
            },
            onLeaveBack: () => gsap.to(marker, { scale: 0.45, opacity: 0.45, duration: 0.25, overwrite: true }),
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative w-full">
      {/* the route still to fly */}
      <div
        aria-hidden
        className="absolute bottom-0 left-[18px] top-0 -translate-x-1/2 border-l-3 border-dashed border-[#f6f3ea]/25 md:left-1/2"
      />

      {/* the trail already flown */}
      <div
        data-trail
        aria-hidden
        className="absolute bottom-0 left-[18px] top-0 w-[5px] -translate-x-1/2 bg-[linear-gradient(#fbbc05_0_33.3%,#4285f4_33.3%_66.6%,#ea4335_66.6%)] md:left-1/2"
      />

      {/* the rocket itself */}
      <div
        data-rocket
        aria-hidden
        className="pointer-events-none absolute left-[18px] top-0 z-20 -ml-6 -mt-6 flex size-12 items-center justify-center rounded-full border-3 border-black bg-[#fbbc05] text-black shadow-[3px_3px_0_#f6f3ea] motion-reduce:hidden md:left-1/2"
      >
        <Rocket data-rocket-icon className="size-6" style={{ transform: "rotate(135deg)" }} />
      </div>

      {children}
    </div>
  );
}
