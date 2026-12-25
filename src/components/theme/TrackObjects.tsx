"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { animate, spring } from "animejs";
import { RED, TRACKS } from "@/lib/event";
import { gsap, MOTION_OK, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { SectionHeading } from "./SectionHeading";

const STEP =
  "flex shrink-0 cursor-pointer items-center gap-2 border-2 border-[#f6f3ea] bg-[#0c0d12] px-3 py-2.5 text-base font-bold shadow-[4px_4px_0_#fbbc05] transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[5px_6px_0_#fbbc05] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_#fbbc05] sm:px-5";

/** Fan deck of the event tracks. Shared by the home page and the speaker manual; only the heading text differs. */
export function TrackObjects({
  title = "Seven tracks, pick a card",
  description = "Find your space to explore, experiment and build the future.",
}: {
  title?: string;
  description?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const deck = useRef<HTMLDivElement>(null);
  // where a touch or drag began, and whether it turned into a swipe
  const drag = useRef({ x: 0, y: 0, swiped: false });

  const total = TRACKS.length;
  const step = (by: number) => setActiveIndex((i) => (i + by + total) % total);

  // The deck is dealt out from a single pile the first time it scrolls into view.
  // `--fan` scales every card's spread: 0 is a pile, 1 the full fan.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const el = deck.current!;
        // the cards' own CSS transition would fight the tween, so it is off while dealing
        el.dataset.dealing = "";
        gsap.fromTo(
          el,
          { "--fan": 0 },
          {
            "--fan": 1,
            duration: 1.1,
            ease: "back.out(1.7)",
            scrollTrigger: { trigger: el, start: "top 72%", once: true },
            onComplete: () => void delete el.dataset.dealing,
          },
        );
        return () => void delete el.dataset.dealing;
      });
    },
    { scope: deck },
  );

  // the newly selected card's icon gives a springy nod
  const settled = useRef(activeIndex);
  useEffect(() => {
    if (settled.current === activeIndex) return;
    settled.current = activeIndex;
    const icon = deck.current?.querySelector<HTMLElement>('[aria-pressed="true"] [data-icon]');
    if (!icon || prefersReducedMotion()) return;

    const bounce = spring({ bounce: 0.6, duration: 420 });
    const nod = animate(icon, {
      scale: [
        { to: 1.35, duration: 130, ease: "outQuad" },
        { to: 1, ease: bounce },
      ],
      rotate: [
        { to: -14, duration: 130, ease: "outQuad" },
        { to: 0, ease: bounce },
      ],
      delay: 180,
    });
    return () => void nod.cancel();
  }, [activeIndex]);

  return (
    <section id="tracks" className="mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-16 sm:py-24">
      <SectionHeading title={title} color={RED} className="mb-6 sm:mb-10">
        {description}
      </SectionHeading>

      <div className="grid items-center lg:grid-cols-[1fr_35rem] lg:gap-6">
        {/* Every track by name; choosing one brings its card to the front */}
        <ul className="max-lg:hidden">
          {TRACKS.map(({ name, color }, index) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
                className="group/name flex w-full items-center gap-4 py-2 text-left font-display text-3xl leading-tight text-[#f6f3ea]/65 transition-[color,translate] duration-200 hover:text-[#f6f3ea] aria-pressed:translate-x-2 aria-pressed:text-[#f6f3ea]"
              >
                <span
                  aria-hidden
                  className="size-3 shrink-0 rotate-45 transition-[scale] duration-200 group-aria-pressed/name:scale-150"
                  style={{ background: color }}
                />
                {name}
              </button>
            </li>
          ))}
        </ul>

        <div className="min-w-0">
          {/* Fan deck */}
          <div
            ref={deck}
            role="group"
            aria-label="Tracks"
            className="group/deck relative my-2 flex h-[400px] touch-pan-y items-center justify-center sm:h-[460px]"
            style={{ "--fan": 1 } as React.CSSProperties}
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              step(e.key === "ArrowLeft" ? -1 : 1);
            }}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, y: e.clientY, swiped: false };
            }}
            onPointerUp={(e) => {
              const dx = e.clientX - drag.current.x;
              const dy = e.clientY - drag.current.y;
              if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
              drag.current.swiped = true;
              step(dx < 0 ? 1 : -1);
            }}
          >
            {TRACKS.map(({ name, pitch, color, Icon }, index) => {
              // Arrange cards around the active card
              let offset = index - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isActive = index === activeIndex;

              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    // a swipe ends in a click on whichever card is under the finger: ignore that one
                    if (drag.current.swiped) drag.current.swiped = false;
                    else setActiveIndex(index);
                  }}
                  aria-label={`${name} track`}
                  aria-pressed={isActive}
                  className="absolute left-1/2 top-1/2 flex h-[330px] w-[min(74vw,300px)] flex-col border-3 border-black p-6 text-left text-black shadow-[5px_5px_0_#f6f3ea] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[dealing]/deck:transition-none sm:h-[370px]"
                  style={{
                    transform: `
                  translate(-50%, -50%)
                  translateX(calc(var(--fan) * ${offset * 42}px))
                  translateY(calc(var(--fan) * ${Math.abs(offset) * 13}px))
                  rotate(calc(var(--fan) * ${offset * 8}deg))
                  scale(${isActive ? 1 : 0.91})
                `,
                    zIndex: isActive ? 20 : 10 - Math.abs(offset),
                    background: color,
                  }}
                >
                  <span data-icon className="flex size-16 items-center justify-center bg-black" style={{ color }}>
                    <Icon aria-hidden className="size-9" />
                  </span>

                  <span className="mt-auto block font-display text-4xl leading-none [overflow-wrap:anywhere]">
                    {name}
                  </span>
                  <span className="mt-3 block text-lg font-medium leading-snug">{pitch}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between gap-2 lg:hidden">
            <button type="button" onClick={() => step(-1)} className={STEP} aria-label="Previous track">
              <ArrowLeft aria-hidden className="size-4" />
              <span className="max-[359px]:sr-only">Previous</span>
            </button>

            <div className="flex items-center">
              {TRACKS.map(({ name, color }, index) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to ${name}`}
                  aria-pressed={activeIndex === index}
                  className="group/dot flex h-11 cursor-pointer items-center px-1 sm:px-1.5"
                >
                  <span
                    className="block h-2 transition-all duration-300 group-hover/dot:bg-[#f6f3ea]"
                    style={{
                      width: activeIndex === index ? 28 : 8,
                      backgroundColor: activeIndex === index ? color : "rgba(246,243,234,0.3)",
                    }}
                  />
                </button>
              ))}
            </div>

            <button type="button" onClick={() => step(1)} className={STEP} aria-label="Next track">
              <span className="max-[359px]:sr-only">Next</span>
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
