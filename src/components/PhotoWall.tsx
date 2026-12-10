
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=85",
    title: "TECH TALKS",
    subtitle: "Ideas and insights from industry experts",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&q=85",
    title: "WORKSHOPS",
    subtitle: "Learn, experiment and build something new",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85",
    title: "FUTURE TECH",
    subtitle: "Explore technologies shaping tomorrow",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&q=85",
    title: "INNOVATION",
    subtitle: "Turn bold ideas into possibilities",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1000&q=85",
    title: "COMMUNITY",
    subtitle: "Connect, collaborate and grow together",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&q=85",
    title: "OPEN SOURCE",
    subtitle: "Create, contribute and make an impact",
  },
];

export function PhotoWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ring = ringRef.current;

    if (!section || !ring) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cards = ring.querySelectorAll(".orbit-card");

    gsap.set(cards, {
      opacity: 0,
      scale: 0.8,
    });

    // Entrance animation
    gsap.to(cards, {
      opacity: 1,
      scale: 1,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.2,
    });

    // Continuous 3D rotation
    let rotation: gsap.core.Tween | null = null;

    if (!reducedMotion) {
      rotation = gsap.to(ring, {
        rotateY: 360,
        duration: 32,
        repeat: -1,
        ease: "none",
      });
    }

    return () => {
      rotation?.kill();
      gsap.killTweensOf(cards);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative isolate overflow-hidden px-5 py-28 text-white sm:py-36"
    >
      {/* Ambient theme lighting */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[140px]" />

      {/* Section heading */}
      <div className="relative z-10 mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.45em] text-blue-400 sm:text-sm">
          Where ideas meet innovation
        </p>

        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          MORE THAN A{" "}
          <span className="text-[#d8b52c]">TECH EVENT</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
          A collision of ideas, code and future tech. Discover new
          possibilities through inspiring talks, hands-on workshops
          and a community of creators.
        </p>
      </div>

      {/* 3D rotating photo orbit */}
      <div
        className="relative mx-auto flex h-[420px] w-full max-w-6xl items-center justify-center sm:h-[540px]"
        style={{ perspective: "1400px" }}
      >
        <div
          ref={ringRef}
          className="relative h-full w-full"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {photos.map((photo, index) => {
            const angle = index * 60;

            return (
              <article
                key={photo.id}
                className="orbit-card group absolute left-1/2 top-1/2 w-[210px] sm:w-[280px] md:w-[310px]"
                style={{
                  transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(clamp(180px, 28vw, 340px))`,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 bg-black/50 shadow-[0_20px_70px_rgba(0,0,0,0.65)] transition-all duration-500 group-hover:border-blue-400/70 group-hover:shadow-[0_20px_80px_rgba(30,100,255,0.3)]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url("${photo.src}")`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <span className="absolute right-3 top-3 rounded-full border border-white/30 bg-black/40 px-3 py-1 text-[9px] font-bold tracking-widest text-white/80 backdrop-blur-md">
                    0{photo.id}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                    <p className="mb-2 text-[9px] font-bold tracking-[0.2em] text-[#d8b52c]">
                      DEV-O-LUTION 2027
                    </p>

                    <h3 className="text-lg font-extrabold tracking-wide sm:text-2xl">
                      {photo.title}
                    </h3>

                    <p className="mt-1 text-xs text-white/65">
                      {photo.subtitle}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-center text-xs tracking-widest text-white/35">
        IDEAS · CODE · INNOVATION · COMMUNITY
      </p>
    </section>
  );
}
