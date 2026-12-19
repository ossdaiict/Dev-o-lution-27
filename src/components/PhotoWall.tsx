"use client";

import { useRef } from "react";
import Image from "next/image";
import { BLUE, GREEN, RED, YELLOW } from "@/lib/event";
import { gsap, MOTION_OK, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/motion";
import { SectionHeading } from "./theme/SectionHeading";

const PHOTOS = [
  { src: "/photowall/pic1.jpg", title: "Tech talks", subtitle: "Ideas and insights from industry experts", color: RED },
  { src: "/photowall/pic2.jpg", title: "Workshops", subtitle: "Learn, experiment and build something new", color: YELLOW },
  { src: "/photowall/pic3.jpg", title: "Future tech", subtitle: "Explore technologies shaping tomorrow", color: BLUE },
  { src: "/photowall/pic4.jpg", title: "Innovation", subtitle: "Turn bold ideas into possibilities", color: GREEN },
  { src: "/photowall/pic5.jpg", title: "Community", subtitle: "Connect, collaborate and grow together", color: RED },
  { src: "/photowall/pic6.jpg", title: "Open source", subtitle: "Create, contribute and make an impact", color: YELLOW },
];

/** Degrees per second the ring turns when left alone: one lap every 28 seconds. */
const CRUISE = 360 / 28;
/** Degrees the ring turns per pixel dragged. */
const GRIP = 0.35;

/** A ring of photos that turns on its own, slows under the pointer and can be thrown by dragging. */
export function PhotoWall() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const area = stage.current!;
      const turn = gsap.quickSetter(ring.current, "rotationY", "deg");
      const cruise = prefersReducedMotion() ? 0 : CRUISE;
      const state = { angle: 0, speed: 0, onScreen: false, dragging: false, hovered: false };

      const easeSpeedTo = (speed: number, duration: number) =>
        gsap.to(state, { speed, duration, ease: "power2.out", overwrite: true });

      const tick = (_time: number, deltaMs: number) => {
        if (!state.onScreen || state.dragging || state.speed === 0) return;
        state.angle += (state.speed * deltaMs) / 1000;
        turn(state.angle);
      };
      gsap.ticker.add(tick);
      easeSpeedTo(cruise, 1.5);

      // no point spinning a ring nobody can see
      ScrollTrigger.create({
        trigger: area,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (state.onScreen = self.isActive),
      });

      // drag to spin; letting go throws it, then it settles back to its cruise
      let lastX = 0;
      let lastTime = 0;
      let flick = 0;
      const grab = (e: PointerEvent) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        state.dragging = true;
        lastX = e.clientX;
        lastTime = e.timeStamp;
        flick = 0;
        gsap.killTweensOf(state);
        area.setPointerCapture(e.pointerId);
      };
      const pull = (e: PointerEvent) => {
        if (!state.dragging) return;
        const moved = (e.clientX - lastX) * GRIP;
        flick = (moved / Math.max(1, e.timeStamp - lastTime)) * 1000;
        lastX = e.clientX;
        lastTime = e.timeStamp;
        state.angle += moved;
        turn(state.angle);
      };
      const release = () => {
        if (!state.dragging) return;
        state.dragging = false;
        state.speed = gsap.utils.clamp(-420, 420, flick);
        easeSpeedTo(state.hovered ? 0 : cruise, 1.8);
      };
      const hover = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        state.hovered = e.type === "pointerenter";
        if (!state.dragging) easeSpeedTo(state.hovered ? 0 : cruise, state.hovered ? 0.5 : 1.2);
      };

      area.addEventListener("pointerdown", grab);
      area.addEventListener("pointermove", pull);
      area.addEventListener("pointerup", release);
      area.addEventListener("pointercancel", release);
      area.addEventListener("pointerenter", hover);
      area.addEventListener("pointerleave", hover);

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-photo]", {
          autoAlpha: 0,
          scale: 0.7,
          y: 50,
          duration: 0.9,
          stagger: 0.1,
          ease: "back.out(1.5)",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: area, start: "top 80%", once: true },
        });
      });

      return () => {
        gsap.ticker.remove(tick);
        gsap.killTweensOf(state);
        area.removeEventListener("pointerdown", grab);
        area.removeEventListener("pointermove", pull);
        area.removeEventListener("pointerup", release);
        area.removeEventListener("pointercancel", release);
        area.removeEventListener("pointerenter", hover);
        area.removeEventListener("pointerleave", hover);
      };
    },
    { scope: stage },
  );

  return (
    <section id="photowall" className="relative isolate overflow-hidden px-5 py-14 sm:py-20">
      {/* Ambient lighting: fades to nothing before the section's edges, so it never ends in a hard line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_closest-side_at_50%_55%,rgba(59,130,246,0.16),rgba(59,130,246,0.06)_55%,transparent)]"
      />

      <SectionHeading
        eyebrow="Where ideas meet innovation"
        title="More than a"
        accent="tech event."
        color={GREEN}
        align="center"
        className="relative z-10 mx-auto max-w-3xl"
      >
        A collision of ideas, code and future tech. Discover new possibilities through inspiring
        talks, hands-on workshops and a community of creators.
      </SectionHeading>

      {/* 3D rotating photo wall */}
      <div
        ref={stage}
        className="relative mx-auto mt-4 flex h-[240px] w-full max-w-6xl touch-pan-y select-none items-center justify-center sm:mt-8 sm:h-[330px] lg:h-[360px]"
        style={{ perspective: "1400px" }}
      >
        <div ref={ring} className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
          {PHOTOS.map(({ src, title, subtitle, color }, index) => (
            <article
              key={src}
              className="group absolute left-1/2 top-1/2 w-[210px] sm:w-[280px] md:w-[310px]"
              style={{
                transform: `translate(-50%, -50%) rotateY(${index * 60}deg) translateZ(clamp(180px, 28vw, 340px))`,
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
            >
              <div
                data-photo
                className="relative aspect-[4/3] overflow-hidden backface-hidden border-3 border-[#f6f3ea] bg-[#15171f] transition-[translate,box-shadow] duration-300 group-hover:-translate-y-2"
                style={{ boxShadow: `8px 8px 0 ${color}` }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 310px, (min-width: 640px) 280px, 210px"
                  draggable={false}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark overlay so the caption stays readable on any photo */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <h3 className="text-lg font-bold uppercase tracking-wide sm:text-2xl">{title}</h3>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">{subtitle}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#f6f3ea]/50">
        Drag to spin
      </p>
    </section>
  );
}
