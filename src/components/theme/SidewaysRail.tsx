"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Keep in sync with the .rail media query in globals.css
const SIDEWAYS =
  "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

/** On large screens the section pins and vertical scrolling moves the cards sideways. */
export function SidewaysRail({
  heading,
  children,
}: {
  heading: React.ReactNode;
  children: React.ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // hold the elements: React can clear the refs before this effect is cleaned up
    const trigger = section.current;
    const frame = view.current;
    const strip = rail.current;
    if (!trigger || !frame || !strip) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(SIDEWAYS, () => {
      const distance = () => strip.scrollWidth - frame.clientWidth;
      gsap.to(strip, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="rail-section">
      {heading}
      <div ref={view} className="rail-view">
        <ul ref={rail} className="rail">
          {children}
        </ul>
      </div>
    </section>
  );
}
