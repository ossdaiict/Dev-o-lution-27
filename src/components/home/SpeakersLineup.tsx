"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BLUE, GREEN, RED, YELLOW } from "@/lib/event";
import { gsap, MOTION_OK, prefersReducedMotion, useGSAP } from "@/lib/motion";

export interface Speaker {
  name: string;
  role: string;
  image: string;
  color: string;
  instagram?: string;
  talkTitle: string;
  talkSummary: string[];
}

const INSTAGRAM_PATH =
  "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z";

const SPEAKERS: Speaker[] = [
  {
    name: "Manish Dudharejia",
    role: "Founder of E2M",
    image: "/speakers/manish-dudharejia.jpg",
    color: YELLOW,
    instagram: "https://www.instagram.com/manishdudharejia",
    talkTitle: "AI and the Future of Work: What to Build, Learn and Become",
    talkSummary: [
      "AI is fundamentally changing how we work, build businesses, and create value. In this session, I will talk about the opportunities emerging in an AI-driven world, what skills will matter going forward, and how the next generation can make the most of this shift rather than be disrupted by it.",
    ],
  },
  {
    name: "Neel Shah",
    role: "StackGen - Developer Advocate and Google Developer Expert in Cloud",
    image: "/speakers/neel-shah.jpg",
    color: BLUE,
    instagram: "https://www.instagram.com/neel._.24",
    talkTitle: "Observability for AI Agents: What Should You Measure?",
    talkSummary: [
      "AI agents are progressing from prototypes that experiment with decision-making, calling of tools, accessing enterprise data, and triggering of workflows towards actual production-ready agents. However, classic application observability is insufficient for investigating why an agent fails, makes wrong decisions, or uses too many compute resources.",
      "This talk covers the topic of developing the right observability strategy for production-ready AI agents deployed on Google Cloud. With the help of real-life examples that use such services as Vertex AI, GKE, Cloud Run, OpenTelemetry, Cloud Logging, and Cloud Monitoring, we'll look at important observability signals along the entire lifecycle of an agent from user request and model reasoning to tool invocation, external API calls, retries, state transitions, and outcomes.",
      "Going beyond token counts and latency measurements, we'll discuss how to measure the reliability of an agent, the rate of successful task execution, the presence of hallucinations, tool-use correctness, escalation rates, costs, and violations of policies. Also, you'll learn how to link observations on the agent level with other infrastructure and application signals in order to identify whether your model or platform has a problem.",
      "The session will end with an overview of best practices for deploying observable, debuggable, and responsible AI agents on Google Cloud without turning production operations into guesswork.",
    ],
  },
  {
    name: "Aashini Shah",
    role: "CISO",
    image: "/speakers/aashini-shah.jpg",
    color: GREEN,
    talkTitle: "Vibe Check Before You Vibe Code!",
    talkSummary: [
      "Vibe Check Before You Vibe Code! - Can We Trust the AI We're Building?",
      "AI is transforming how we learn, work, innovate and solve problems. With the growing popularity of generative AI and vibe coding, the ability to build applications using AI is becoming easier than ever. But are we thinking enough about the risks behind the technology?",
      "This interactive 45-minute session introduces responsible AI, AI security, governance, accountability and India's evolving regulatory direction. Through relatable scenarios, quick polls and interactive challenges, students will understand why building AI is not just about making it work, but making it safe, secure and trustworthy.",
      "Key takeaways for the audience - by the end of the session, participants will be able to:",
      "1. Understand the AI opportunity: Recognize how AI is transforming industries, engineering and everyday life.",
      "2. Identify AI risks: Understand threats such as deepfakes, prompt injection, misinformation, data leakage and AI-enabled cyberattacks.",
      "3. Think security-first: Appreciate why AI applications need security testing, data protection and controlled access.",
      "4. Build responsibly: Understand the importance of fairness, transparency, human oversight and accountability.",
      "5. Become responsible AI innovators: Recognize their role in developing AI solutions that are not just innovative, but trustworthy.",
    ],
  },
  {
    name: "Jaydip Parikh",
    role: "Director - EDU SolPro",
    image: "/speakers/jaydip-parikh.jpg",
    color: RED,
    talkTitle: "Using SEO, content and digital channels to improve visibility and attract customers.",
    talkSummary: [
      "A practical workshop on leveraging SEO, content marketing, AI and digital channels to enhance online visibility, attract the right audience and drive sustainable business growth. The session will explore actionable strategies and AI-powered tools to improve discoverability, strengthen customer engagement and turn digital presence into meaningful business opportunities.",
    ],
  },
];

const COMING_SOON_SLOTS = [
  { id: "upcoming-1", hint: "Next reveal in orbit", color: YELLOW },
  { id: "upcoming-2", hint: "Signal locked - dropping soon", color: BLUE },
];

function formatInstagramHandle(url: string) {
  const handle = url.replace(/\/+$/, "").split("/").pop();
  return handle ? `@${handle}` : "Instagram";
}

function SpeakerCard({ speaker, index }: { speaker: Speaker; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const floatRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const flipperRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const backBodyRef = useRef<HTMLDivElement>(null);
  const hasMounted = useRef(false);

  // Ambient hover-in-space float + interactive 3D pointer tilt & portrait sheen
  useGSAP(
    () => {
      const floatEl = floatRef.current;
      const tiltEl = tiltRef.current;
      const sheenEl = sheenRef.current;
      if (!floatEl || !tiltEl) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.to(floatEl, {
          y: -5,
          duration: 2.4 + index * 0.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
        const onMove = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          const box = tiltEl.getBoundingClientRect();
          const x = ((e.clientX - box.left) / box.width) * 2 - 1;
          const y = ((e.clientY - box.top) / box.height) * 2 - 1;
          gsap.to(tiltEl, {
            rotationY: x * 5,
            rotationX: -y * 5,
            scale: 1.015,
            transformPerspective: 1100,
            duration: 0.4,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        const onEnter = () => {
          if (!sheenEl) return;
          gsap.fromTo(
            sheenEl,
            { xPercent: -120, opacity: 0.45 },
            { xPercent: 140, opacity: 0, duration: 0.75, ease: "power2.out", overwrite: true },
          );
        };

        const onLeave = () => {
          gsap.to(tiltEl, {
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.8,
            ease: "elastic.out(1, 0.5)",
            overwrite: "auto",
          });
        };

        tiltEl.addEventListener("pointerenter", onEnter, { passive: true });
        tiltEl.addEventListener("pointermove", onMove, { passive: true });
        tiltEl.addEventListener("pointerleave", onLeave, { passive: true });
        return () => {
          tiltEl.removeEventListener("pointerenter", onEnter);
          tiltEl.removeEventListener("pointermove", onMove);
          tiltEl.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: floatRef, dependencies: [index] },
  );

  // 3D card flip with depth pop + back-face text reveal
  useEffect(() => {
    const el = flipperRef.current;
    const backBody = backBodyRef.current;
    if (!el) return;

    if (!hasMounted.current) {
      hasMounted.current = true;
      gsap.set(el, { rotationY: 0, transformStyle: "preserve-3d" });
      return;
    }

    if (prefersReducedMotion()) {
      gsap.set(el, { rotationY: flipped ? 180 : 0, scale: 1 });
      return;
    }

    const tl = gsap.timeline({ overwrite: "auto" });
    tl.to(el, {
      rotationY: flipped ? 180 : 0,
      duration: 0.72,
      ease: "back.out(1.3)",
    });
    tl.to(
      el,
      {
        scale: 1.04,
        duration: 0.24,
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
      },
      0,
    );

    if (flipped && backBody) {
      const lines = backBody.querySelectorAll("p");
      tl.fromTo(
        lines,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.06, ease: "power2.out", clearProps: "all" },
        0.25,
      );
    }
  }, [flipped]);

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <div
      data-lineup-card
      onClick={toggleFlip}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      }}
      tabIndex={0}
      aria-label={`${speaker.name} - click to flip for talk description`}
      className="h-full cursor-pointer select-none"
    >
      <div ref={floatRef} className="h-full">
        <div
          ref={tiltRef}
          className="h-full"
          style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        >
          <div
            ref={flipperRef}
            className="relative grid h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* FRONT FACE: Photo, Name, Role, Talk Title */}
            <article
              aria-hidden={flipped}
              inert={flipped}
              className="col-start-1 row-start-1 flex h-full flex-col overflow-hidden border-2 border-[#f6f3ea] bg-[#15171f]"
              style={{
                boxShadow: `6px 6px 0 ${speaker.color}`,
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              <div
                data-photo-clip
                className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#f6f3ea] bg-[#0c0d12]"
              >
                <Image
                  data-photo-img
                  src={speaker.image}
                  alt={`${speaker.name}, ${speaker.role}`}
                  fill
                  sizes="(min-width: 1024px) 310px, (min-width: 640px) 45vw, 92vw"
                  className="object-cover object-top"
                />
                {/* Diagonal sheen sweep on hover */}
                <div
                  ref={sheenRef}
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0"
                />
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <h3
                      data-speaker-meta
                      className="font-display text-2xl leading-none tracking-tight text-[#f6f3ea]"
                    >
                      {speaker.name}
                    </h3>
                    <p
                      data-speaker-meta
                      className="mt-1.5 text-xs font-bold leading-snug sm:text-sm"
                      style={{ color: speaker.color }}
                    >
                      {speaker.role}
                    </p>
                  </div>

                  {speaker.instagram && (
                    <a
                      href={speaker.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${speaker.name} on Instagram (${formatInstagramHandle(speaker.instagram)})`}
                      title={formatInstagramHandle(speaker.instagram)}
                      data-magnetic="0.35"
                      style={
                        {
                          boxShadow: `3px 3px 0 ${speaker.color}`,
                          "--accent": speaker.color,
                        } as React.CSSProperties
                      }
                      className="flex size-9 shrink-0 items-center justify-center border-2 border-[#f6f3ea] text-[#f6f3ea] transition-[translate,background-color,color] hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-black"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
                        <path d={INSTAGRAM_PATH} />
                      </svg>
                    </a>
                  )}
                </div>

                <div
                  data-speaker-meta
                  className="mt-3.5 flex flex-1 flex-col border-t-2 border-[#f6f3ea]/20 pt-3.5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6f3ea]/55">
                    Talk
                  </p>
                  <h4 className="mt-1 text-sm font-bold leading-snug text-[#f6f3ea] sm:text-base">
                    {speaker.talkTitle}
                  </h4>
                </div>
              </div>
            </article>

            {/* BACK FACE: Full Talk Description */}
            <article
              aria-hidden={!flipped}
              inert={!flipped}
              className="absolute inset-0 flex flex-col overflow-hidden border-2 border-[#f6f3ea] bg-[#15171f] p-4 sm:p-5"
              style={{
                boxShadow: `6px 6px 0 ${speaker.color}`,
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <div className="border-b-2 border-[#f6f3ea]/20 pb-3">
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: speaker.color }}
                >
                  Talk description
                </p>
                <h3 className="mt-1 font-display text-xl leading-tight text-[#f6f3ea]">
                  {speaker.name}
                </h3>
              </div>

              <h4 className="mt-3 text-sm font-bold leading-snug text-[#f6f3ea] sm:text-base">
                {speaker.talkTitle}
              </h4>

              <div
                ref={backBodyRef}
                tabIndex={flipped ? 0 : -1}
                className="mt-2.5 flex-1 space-y-2.5 overflow-y-auto overscroll-contain pr-1 text-xs leading-relaxed text-[#f6f3ea]/85 sm:text-[13px]"
              >
                {speaker.talkSummary.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {speaker.instagram && (
                <div className="mt-3 border-t border-[#f6f3ea]/15 pt-3">
                  <a
                    href={speaker.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-bold text-[#f6f3ea]/75 underline underline-offset-4 hover:text-[#4285f4]"
                  >
                    {formatInstagramHandle(speaker.instagram)}
                  </a>
                </div>
              )}
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComingSoonCard({ hint, color }: { hint: string; color: string }) {
  return (
    <article
      data-lineup-card
      data-coming-soon
      className="flex h-full flex-col overflow-hidden border-2 border-dashed border-[#f6f3ea]/45 bg-[#15171f]/85"
      style={{ boxShadow: `6px 6px 0 ${color}` }}
    >
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b-2 border-dashed border-[#f6f3ea]/30 bg-[#0c0d12]">
        <div
          aria-hidden
          className="stripes pointer-events-none absolute inset-0 opacity-10"
          style={{ color }}
        />
        <div
          data-radar
          aria-hidden
          className="pointer-events-none absolute size-28 rounded-full border border-dashed opacity-50"
          style={{ borderColor: color }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute size-40 rounded-full border opacity-20"
          style={{ borderColor: color }}
        />

        <span
          data-mystery-mark
          aria-hidden
          className="extrude relative font-display text-6xl leading-none"
          style={{ color, "--side": "#000" } as React.CSSProperties}
        >
          ?
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color }}>
            Coming soon
          </p>
          <h3 className="mt-1.5 font-display text-2xl leading-none text-[#f6f3ea]/90">
            Speaker TBA
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#f6f3ea]/65 sm:text-sm">{hint}</p>
        </div>

        <p className="mt-4 border-t border-dashed border-[#f6f3ea]/20 pt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f6f3ea]/45">
          Revealing soon
        </p>
      </div>
    </article>
  );
}

/** Compact speaker lineup grid with GSAP clip-path reveals, hover tilt/sheen, click-to-flip cards, and mystery slots. */
export function SpeakersLineup() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;

      gsap.matchMedia().add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-lineup-card]", grid);
        const photoClips = gsap.utils.toArray<HTMLElement>("[data-photo-clip]", grid);
        const photoImgs = gsap.utils.toArray<HTMLElement>("[data-photo-img]", grid);
        const metas = gsap.utils.toArray<HTMLElement>("[data-speaker-meta]", grid);
        const mysteryMarks = gsap.utils.toArray<HTMLElement>("[data-mystery-mark]", grid);
        const radars = gsap.utils.toArray<HTMLElement>("[data-radar]", grid);

        gsap.set(cards, {
          autoAlpha: 0,
          y: 28,
          clipPath: "inset(100% 0% 0% 0%)",
        });
        gsap.set(photoClips, {
          clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
        });
        gsap.set(photoImgs, {
          scale: 1.15,
        });
        gsap.set(metas, {
          autoAlpha: 0,
          y: 14,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: grid,
            start: "top 84%",
            once: true,
          },
        });

        tl.to(cards, {
          autoAlpha: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.72,
          ease: "power3.out",
          stagger: 0.09,
          clearProps: "clipPath,transform,opacity,visibility",
        });

        tl.to(
          photoClips,
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 0.8,
            ease: "power4.out",
            stagger: 0.14,
            clearProps: "clipPath",
          },
          0.16,
        );

        tl.to(
          photoImgs,
          {
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.14,
            clearProps: "transform",
          },
          0.16,
        );

        tl.to(
          metas,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.06,
            clearProps: "transform,opacity,visibility",
          },
          0.3,
        );

        mysteryMarks.forEach((mark, i) => {
          gsap.to(mark, {
            y: -6,
            rotation: i % 2 === 0 ? 5 : -5,
            duration: 1.8 + i * 0.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        radars.forEach((ring, i) => {
          gsap.to(ring, {
            rotation: i % 2 === 0 ? 360 : -360,
            duration: 16 + i * 3,
            repeat: -1,
            ease: "none",
          });
        });
      });
    },
    { scope: gridRef },
  );

  return (
    <div
      ref={gridRef}
      className="mt-8 grid items-stretch gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3"
    >
      {SPEAKERS.map((speaker, index) => (
        <SpeakerCard key={speaker.name} speaker={speaker} index={index} />
      ))}
      {COMING_SOON_SLOTS.map(({ id, ...item }) => (
        <ComingSoonCard key={id} {...item} />
      ))}
    </div>
  );
}
