"use client";

import { useRef } from "react";
import Image from "next/image";
import { BLUE, GREEN, RED, YELLOW } from "@/lib/event";
import { gsap, MOTION_OK, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/motion";
import { SectionHeading } from "./theme/SectionHeading";

const PHOTOS = [
  {
    src: "/photowall/pic1.jpg",
    title: "On stage",
    alt: "A speaker addressing a lecture hall from the stage",
    color: RED,
  },
  {
    src: "/photowall/pic2.jpg",
    title: "In the front row",
    alt: "Attendees listening from rows of desks",
    color: YELLOW,
  },
  {
    src: "/photowall/pic3.jpg",
    title: "Hands up",
    alt: "A speaker raising one hand in front of the audience",
    color: BLUE,
  },
  {
    src: "/photowall/pic4.jpg",
    title: "Mastering CP and ICPC",
    alt: "A talk on competitive programming, with slides on the big screen",
    color: GREEN,
  },
  {
    src: "/photowall/pic5.jpg",
    title: "Between sessions",
    alt: "A group talking under the trees on campus",
    color: RED,
  },
  {
    src: "/photowall/pic6.jpg",
    title: "The whole crew",
    alt: "Speakers and organisers posing together",
    color: YELLOW,
  },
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
    <section id="photowall" className="relative isolate overflow-hidden px-5 py-16 sm:py-24">
      {/* Ambient lighting: fades to nothing before the section's edges, so it never ends in a hard line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_closest-side_at_50%_55%,rgba(59,130,246,0.16),rgba(59,130,246,0.06)_55%,transparent)]"
      />

      <SectionHeading
        title="What a day here looks like"
        color={GREEN}
        align="center"
        className="relative z-10 mx-auto max-w-4xl"
      >
        Talks in the lecture hall, conversations under the trees. Drag to spin through it.
      </SectionHeading>

      {/* 3D rotating photo wall */}
      <div
        ref={stage}
        className="relative mx-auto mt-4 flex h-[250px] w-full max-w-6xl cursor-grab touch-pan-y active:cursor-grabbing select-none items-center justify-center sm:mt-8 sm:h-[340px] lg:h-[440px]"
        style={{ perspective: "1400px" }}
      >
        <div ref={ring} className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
          {PHOTOS.map(({ src, title, alt, color }, index) => (
            <article
              key={src}
              className="group absolute left-1/2 top-1/2 w-[230px] sm:w-[300px] lg:w-[400px]"
              style={{
                transform: `translate(-50%, -50%) rotateY(${index * 60}deg) translateZ(clamp(205px, 37vw, 430px))`,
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
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 360px, 280px"
                  draggable={false}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* caption on its own strip, so it reads on any photo */}
                <h3 className="absolute bottom-0 left-0 bg-[#f6f3ea] px-3 py-1.5 font-display text-lg leading-tight text-black sm:text-2xl">
                  {title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
