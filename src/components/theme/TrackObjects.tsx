
"use client";

import { useState } from "react";
import { TRACKS } from "@/lib/event";

export function TrackObjects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = TRACKS.length;

  const nextTrack = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const previousTrack = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <section
      id="tracks"
      className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 py-24"
    >
      {/* Heading - original theme maintained */}
      <div className="mb-12">
        <p className="mb-4 inline-block -rotate-2 border-2 border-black bg-[#fbbc05] px-4 py-2 font-bold uppercase text-black shadow-[4px_4px_0_#f6f3ea]">
          Explore what&apos;s next
        </p>

        <h2 className="text-4xl font-bold uppercase leading-none tracking-tight sm:text-6xl">
          Event tracks
        </h2>

        <p className="mt-5 max-w-2xl text-lg text-[#f6f3ea]/80">
          Seven tracks. Endless possibilities. Find your space to explore,
          experiment and build the future.
        </p>
      </div>

      {/* Fan Deck */}
      <div className="relative mx-auto w-full max-w-5xl">

        <div className="relative flex h-[430px] items-center justify-center overflow-hidden sm:h-[460px]">

          {TRACKS.map(({ name, about, pitch, color }, index) => {

            // Arrange cards around the active card
            let offset = index - activeIndex;

            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const isActive = index === activeIndex;

            return (
              <button
                key={name}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Select ${name} track`}
                aria-pressed={isActive}
                className="absolute left-1/2 top-1/2 flex h-[340px] w-[min(78vw,320px)] flex-col justify-between border border-white/15 bg-[#15171f] p-6 text-left transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[370px] sm:p-7"
                style={{
                  transform: `
                    translate(-50%, -50%)
                    translateX(${offset * 64}px)
                    translateY(${Math.abs(offset) * 13}px)
                    rotate(${offset * 8}deg)
                    scale(${isActive ? 1 : 0.91})
                  `,
                  zIndex: isActive ? 20 : 10 - Math.abs(offset),
                  opacity: Math.abs(offset) > 2 ? 0.72 : 1,
                  boxShadow: `6px 6px 0 ${color}`,
                  borderColor: isActive ? color : "rgba(255,255,255,0.15)",
                  cursor: "pointer",
                }}
              >
                {/* Top section */}
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span
                      className="text-xs font-bold uppercase tracking-[0.18em]"
                      style={{ color }}
                    >
                      {about}
                    </span>

                    <span className="text-4xl font-black opacity-[0.12]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold uppercase leading-[1.05] tracking-tight sm:text-4xl">
                    {name}
                  </h3>
                </div>

                {/* Bottom section */}
                <div>
                  <div
                    className="mb-5 h-[2px] w-12 transition-all duration-500"
                    style={{ backgroundColor: color }}
                  />

                  <p className="text-sm leading-relaxed text-[#f6f3ea]/70">
                    {pitch}
                  </p>

                  <div className="mt-7 flex items-center justify-between">
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color }}
                    >
                      {isActive ? "Selected track" : "Explore track"}
                    </span>

                    <span
                      className="text-xl transition-transform duration-300"
                      style={{ color }}
                    >
                      ↗
                    </span>
                  </div>
                </div>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 h-1 transition-all duration-500"
                  style={{
                    width: isActive ? "100%" : "25%",
                    backgroundColor: color,
                  }}
                />
              </button>
            );
          })}

        </div>

        {/* Navigation */}
        <div className="mt-5 flex items-center justify-between">

          <button
            type="button"
            onClick={previousTrack}
            className="border border-white/20 px-5 py-3 text-sm font-bold uppercase transition-all hover:border-[#fbbc05] hover:text-[#fbbc05]"
            aria-label="Previous track"
          >
            ← Previous
          </button>

          <div className="flex items-center gap-2">
            {TRACKS.map(({ name }, index) => (
              <button
                key={name}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to track ${index + 1}`}
                aria-pressed={activeIndex === index}
                className="h-2 transition-all duration-300"
                style={{
                  width: activeIndex === index ? 28 : 8,
                  backgroundColor:
                    activeIndex === index
                      ? TRACKS[index].color
                      : "rgba(255,255,255,0.3)",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextTrack}
            className="border border-white/20 px-5 py-3 text-sm font-bold uppercase transition-all hover:border-[#fbbc05] hover:text-[#fbbc05]"
            aria-label="Next track"
          >
            Next →
          </button>

        </div>

        <p className="mt-6 text-center text-xs uppercase tracking-[0.2em] text-[#f6f3ea]/40">
          Select a card to explore the track
        </p>

      </div>
    </section>
  );
}