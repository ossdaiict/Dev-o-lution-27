"use client";

import { useRef } from "react";
import { BLUE } from "@/lib/event";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";

/**
 * The heading every section opens with: block letters like the logo's. They start flat and
 * are pushed out into 3D, word by word, the first time the heading scrolls into view.
 */
export function SectionHeading({
  title,
  color = BLUE,
  align = "left",
  className = "",
  children,
}: {
  title: string;
  /** Colour of the letters' sides. */
  color?: string;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-word]",
          { "--depth": 0, x: 7, y: 7 },
          {
            "--depth": 1,
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "back.out(3)",
            stagger: 0.09,
            clearProps: "transform,--depth",
            scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${align === "center" ? "text-center" : ""} ${className}`}>
      <h2
        className="text-balance font-display tracking-[0.025em] text-[2.6rem] leading-[1.08] min-[400px]:text-5xl sm:text-6xl lg:text-7xl"
        style={{ "--side": color } as React.CSSProperties}
      >
        {title.split(" ").map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span data-word className="extrude inline-block">
              {word}
            </span>
          </span>
        ))}
      </h2>

      {children && (
        <p className={`mt-6 max-w-xl text-lg leading-relaxed text-[#f6f3ea]/80 ${align === "center" ? "mx-auto" : ""}`}>
          {children}
        </p>
      )}
    </div>
  );
}
