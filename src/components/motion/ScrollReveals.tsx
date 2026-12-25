"use client";

import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/motion";

const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 48 },
  left: { x: -64 },
  right: { x: 64 },
  pop: { scale: 0.86 },
  // swings from the tape along its top edge until it hangs straight
  hang: { rotation: -9, transformOrigin: "50% 0%" },
};

/**
 * Entrances played as things scroll into view, opted into with data attributes:
 * - `data-reveal` ("up" | "left" | "right" | "pop" | "hang"): the element itself comes in; neighbours
 *   that arrive together are staggered;
 * - `data-stagger`: the element's children pop in one after another;
 * - `data-highlight`: a `.highlight` background is swept across the words like a marker pen.
 * Elements start hidden only once this has run, so the page is complete without JS and with
 * reduced motion.
 */
export function ScrollReveals() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      for (const el of items) {
        gsap.set(el, { autoAlpha: 0, ...(FROM[el.dataset.reveal ?? ""] ?? FROM.up) });
      }

      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          const swinging = (el: Element) => (el as HTMLElement).dataset.reveal === "hang";
          const landing = {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            overwrite: true,
            clearProps: "transform,transformOrigin,opacity,visibility",
          };
          const hung = batch.filter(swinging);
          const rest = batch.filter((el) => !swinging(el));
          if (hung.length) gsap.to(hung, { ...landing, duration: 1.6, ease: "elastic.out(1, 0.35)" });
          if (rest.length) gsap.to(rest, { ...landing, duration: 0.7, ease: "power3.out", stagger: 0.09 });
        },
      });

      for (const group of gsap.utils.toArray<HTMLElement>("[data-stagger]")) {
        const kids = Array.from(group.children);
        gsap.set(kids, { autoAlpha: 0, y: 16, scale: 0.85 });

        ScrollTrigger.create({
          trigger: group,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(kids, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              ease: "back.out(2)",
              // lets a `data-reveal` parent land first
              delay: 0.15,
              // a long list takes no longer than a short one
              stagger: { amount: Math.min(0.6, kids.length * 0.06) },
              clearProps: "transform,opacity,visibility",
            }),
        });
      }

      for (const mark of gsap.utils.toArray<HTMLElement>("[data-highlight]")) {
        gsap.set(mark, { backgroundSize: "0% 100%" });

        ScrollTrigger.create({
          trigger: mark,
          start: "top 85%",
          once: true,
          onEnter: () =>
            gsap.to(mark, {
              backgroundSize: "100% 100%",
              duration: 0.7,
              ease: "power2.inOut",
              delay: 0.5,
              clearProps: "backgroundSize",
            }),
        });
      }
    });
  });

  return null;
}
