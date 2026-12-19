"use client";

import { afterLoader } from "@/lib/loader-signal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";

/**
 * Opening sequence for the hero. Plays as the loader lifts, on anything tagged `data-hero`:
 * nav, sticker, logo, year, tape, block (countdown), rise (everything else), planet, stamp.
 * Once everything has landed, scrolling away from the `data-hero-stage` section lifts the
 * pieces off at their own speeds.
 * Renders nothing; without JS or with reduced motion the hero is simply there.
 */
export function HeroIntro() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const root = document.documentElement;
      const pick = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-hero="${name}"]`);
      const all = gsap.utils.toArray<HTMLElement>("[data-hero]");
      const stage = document.querySelector<HTMLElement>("[data-hero-stage]");
      let liftOff: gsap.core.Timeline | undefined;

      // The higher a piece sits, the faster it leaves, so the stack spreads apart instead of
      // piling up. Built only after the intro has let go of the same elements.
      const float = () => {
        if (!stage) return;
        liftOff = gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: stage, start: 0, end: "bottom top", scrub: 0.6 },
          })
          .to(pick("sticker"), { y: -110, rotation: -9 }, 0)
          .to(pick("logo"), { y: -85 }, 0)
          .to(pick("year"), { y: -70, rotation: -5 }, 0)
          .to(pick("tape"), { y: -60, rotation: 7 }, 0)
          .to(pick("rise"), { y: (i) => [-48, -40, -10][i] ?? 0 }, 0)
          .to(pick("block"), { y: (i) => [-30, -16, -34, -20][i % 4], rotation: (i) => [-7, 6, -5, 8][i % 4] }, 0)
          .to(pick("stamp"), { rotation: -100 }, 0);
      };

      // holds the letter-drop CSS animation until the tape is on screen
      root.dataset.intro = "pending";

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
        onComplete: () => {
          gsap.set(all, { clearProps: "all" });
          float();
        },
      });

      tl.from(pick("nav"), { yPercent: -150, duration: 0.65, ease: "back.out(1.3)" }, 0)
        // the sticker is slapped on
        .from(pick("sticker"), { scale: 1.9, rotation: 14, autoAlpha: 0, duration: 0.4, ease: "back.out(2.2)" }, 0.1)
        // the wordmark is drawn left to right
        .fromTo(
          pick("logo"),
          { clipPath: "inset(0 100% 0 0)", x: -28 },
          { clipPath: "inset(0 0% 0 0)", x: 0, duration: 0.85, ease: "power4.out" },
          0.22,
        )
        .from(
          pick("year"),
          { scale: 0.3, rotation: -10, autoAlpha: 0, transformOrigin: "0% 100%", duration: 0.55, ease: "back.out(2.4)" },
          0.55,
        )
        .from(pick("tape"), { rotation: 16, y: -34, autoAlpha: 0, duration: 0.5, ease: "back.out(2)" }, 0.68)
        .call(() => void (root.dataset.intro = "play"), undefined, 0.72)
        .from(pick("rise"), { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.09 }, 0.8)
        // countdown blocks are dropped onto the page one by one
        .from(
          pick("block"),
          { y: -90, rotation: (i) => [-22, 18, -14, 24][i % 4], autoAlpha: 0, duration: 0.55, ease: "back.out(1.6)", stagger: 0.08 },
          0.85,
        )
        .from(pick("planet"), { scale: 0.3, rotation: -140, autoAlpha: 0, duration: 1.2, ease: "elastic.out(1, 0.65)" }, 0.4)
        // the badge is stamped down last
        .from(pick("stamp"), { scale: 2.6, rotation: 45, autoAlpha: 0, duration: 0.3, ease: "power3.in" }, 1.2);

      const cancel = afterLoader(() => tl.play());

      return () => {
        cancel();
        liftOff?.scrollTrigger?.kill();
        liftOff?.kill();
        root.dataset.intro = "play";
      };
    });
  });

  return null;
}
