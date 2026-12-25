"use client";

import { useRef } from "react";
import { YELLOW } from "@/lib/event";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";

/** Each word sits in a mask so it can rise into place. */
function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
        <span data-word className="inline-block">
          {word}
        </span>
      </span>
    </span>
  ));
}

/**
 * The heading every section opens with: a sticker label, the title with an optional
 * yellow ending, and a line of description. Animates once as it scrolls into view.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  color = YELLOW,
  align = "left",
  size = "md",
  stacked = false,
  className = "",
  children,
}: {
  eyebrow: string;
  title: string;
  /** Closing words of the title, set in yellow. */
  accent?: string;
  /** Sticker colour. */
  color?: string;
  align?: "left" | "center";
  size?: "md" | "lg";
  /** Puts the accent on its own line. */
  stacked?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const tl = gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
          .from("[data-sticker]", { scale: 1.8, rotation: 12, autoAlpha: 0, duration: 0.4, ease: "back.out(2.2)" })
          .from("[data-word]", { yPercent: 120, duration: 0.75, ease: "power4.out", stagger: 0.07 }, 0.12);

        const body = root.current?.querySelector("[data-body]");
        if (body) tl.from(body, { y: 20, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 0.4);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${align === "center" ? "text-center" : ""} ${className}`}>
      <p
        data-sticker
        className="mb-5 inline-block -rotate-2 border-2 border-black px-4 py-2 text-sm font-bold uppercase text-black shadow-[4px_4px_0_#f6f3ea] sm:text-base"
        style={{ background: color }}
      >
        {eyebrow}
      </p>

      <h2
        className={`font-bold uppercase leading-none tracking-tight [overflow-wrap:anywhere] ${
          size === "lg" ? "text-5xl sm:text-7xl lg:text-8xl" : "text-3xl min-[400px]:text-4xl sm:text-6xl"
        }`}
      >
        <Words text={title} />
        {accent && (
          <>
            {stacked ? <br /> : " "}
            <span className="text-[#fbbc05]">
              <Words text={accent} />
            </span>
          </>
        )}
      </h2>

      {children && (
        <p
          data-body
          className={`mt-5 max-w-xl text-base text-[#f6f3ea]/75 min-[400px]:text-lg ${align === "center" ? "mx-auto" : ""}`}
        >
          {children}
        </p>
      )}
    </div>
  );
}
