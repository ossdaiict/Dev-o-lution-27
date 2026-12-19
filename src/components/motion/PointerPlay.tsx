"use client";

import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";

/** Only where there is a real pointer to play with: not on touch screens, not with reduced motion. */
const POINTER_OK = `${MOTION_OK} and (hover: hover) and (pointer: fine)`;

/**
 * Pointer reactions, opted into with data attributes:
 * - `data-magnetic`: the element leans toward the pointer while it is over it (value: pull, default 0.3);
 * - `data-tilt`: the element tilts in 3D to face the pointer (value: most degrees, default 6).
 * Both spring back when the pointer leaves. Renders nothing.
 *
 * Tilt tweens are made on the fly rather than up front, so they never fight an entrance
 * animation that owns the same element (see ScrollReveals).
 */
export function PointerPlay() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(POINTER_OK, () => {
      const off = new AbortController();
      const undo: (() => void)[] = [];
      const on = (el: HTMLElement, type: "pointermove" | "pointerleave", fn: (e: PointerEvent) => void) =>
        el.addEventListener(type, fn, { signal: off.signal, passive: true });

      for (const el of gsap.utils.toArray<HTMLElement>("[data-magnetic]")) {
        const pull = Number(el.dataset.magnetic) || 0.3;
        // The offset is tweened here and written to `transform` by hand. Handing the element to
        // GSAP would make it take over the `translate` property too, and with it the hover lift
        // and the press-into-the-shadow that the buttons do in CSS.
        const at = { x: 0, y: 0 };
        const place = () => (el.style.transform = `translate(${at.x}px, ${at.y}px)`);

        on(el, "pointermove", (e) => {
          if (e.pointerType === "touch") return;
          const box = el.getBoundingClientRect();
          // measure from where the element rests, not from where the pull has already moved it
          const restX = box.left + box.width / 2 - at.x;
          const restY = box.top + box.height / 2 - at.y;
          gsap.to(at, {
            x: (e.clientX - restX) * pull,
            y: (e.clientY - restY) * pull,
            duration: 0.35,
            ease: "power3.out",
            overwrite: true,
            onUpdate: place,
          });
        });
        on(el, "pointerleave", () =>
          gsap.to(at, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.4)",
            overwrite: true,
            onUpdate: place,
            onComplete: () => el.style.removeProperty("transform"),
          }),
        );
        undo.push(() => {
          gsap.killTweensOf(at);
          el.style.removeProperty("transform");
        });
      }

      for (const el of gsap.utils.toArray<HTMLElement>("[data-tilt]")) {
        const most = Number(el.dataset.tilt) || 6;

        on(el, "pointermove", (e) => {
          if (e.pointerType === "touch") return;
          const box = el.getBoundingClientRect();
          // -1 at one edge, 1 at the other
          const across = ((e.clientX - box.left) / box.width) * 2 - 1;
          const down = ((e.clientY - box.top) / box.height) * 2 - 1;
          gsap.to(el, {
            rotationY: across * most,
            rotationX: -down * most,
            transformPerspective: 900,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
          });
        });
        on(el, "pointerleave", () =>
          gsap.to(el, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.9,
            ease: "elastic.out(1, 0.5)",
            overwrite: "auto",
            // hand the element back untouched, CSS `rotate` and all
            clearProps: "transform",
          }),
        );
      }

      return () => {
        off.abort();
        undo.forEach((fn) => fn());
      };
    });
  });

  return null;
}
