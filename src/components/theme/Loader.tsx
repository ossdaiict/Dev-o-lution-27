"use client";

import { useRef, useState } from "react";
import { announceLoaderExit } from "@/lib/loader-signal";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";

/** Shortest time the loader stays up, in seconds, so it never just flashes. */
const MIN_SHOW = 0.9;
/** Launch after this long even if some resource never finishes. */
const MAX_WAIT = 4;
const STAR_COUNT = 90;
const STAR_COLORS = ["#4285f4", "#ea4335", "#fbbc05", "#34a853"];
const BANDS = ["#34a853", "#fbbc05", "#ea4335", "#4285f4"];

const HULL = "M0-96C27-70 38-34 36 4C35 20 32 32 27 42H-27C-32 32-35 20-36 4C-38-34-27-70 0-96Z";
const HULL_RADIUS = 34;
const FIN_ANGLES = [90, 0, -90, 180];
/** How much of the hull's radius the porthole travels as the rocket rolls. */
const PORT_RADIUS = 27;

const FLAMES = [
  { color: "#ea4335", width: 22, length: 92, rate: 13 },
  { color: "#fbbc05", width: 15, length: 62, rate: 17 },
  { color: "#f6f3ea", width: 8, length: 30, rate: 23 },
];

/**
 * A swept fin, `turn` being the sine of its angle around the hull: 1 is side-on, 0 edge-on.
 * Scaling every x by it is what makes the flat drawing appear to roll.
 */
const fin = (turn: number) => {
  const x = (n: number) => (n * turn).toFixed(1);
  return `M${x(HULL_RADIUS - 3)} 2C${x(52)} 10 ${x(66)} 32 ${x(64)} 66C${x(54)} 52 ${x(42)} 46 ${x(26)} 44Z`;
};

/** A symmetrical tongue of fire hanging from the nozzle; `bend` drags its tip sideways. */
const flame = (w: number, l: number, bend: number) =>
  `M${-w * 0.7} 0C${-w * 1.35} ${l * 0.34} ${-w * 0.4 + bend * 0.45} ${l * 0.68} ${bend} ${l}` +
  `C${w * 0.4 + bend * 0.45} ${l * 0.68} ${w * 1.35} ${l * 0.34} ${w * 0.7} 0Z`;

/**
 * Loading screen. The rocket hovers while the page loads, crouches, rolls once and takes off,
 * pulling the cover up behind it like a blind to reveal the page.
 * The rocket is in the server-rendered HTML, so it is on screen before any script runs.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const host = root.current!;
      const find = <T extends Element>(name: string) => host.querySelector<T>(`[data-l="${name}"]`)!;
      const all = (name: string) => Array.from(host.querySelectorAll<SVGPathElement>(`[data-l="${name}"]`));
      const cover = find<HTMLDivElement>("cover");
      const canvas = find<HTMLCanvasElement>("stars");
      const ctx = canvas.getContext("2d");

      if (!ctx || prefersReducedMotion()) {
        const raf = requestAnimationFrame(() => {
          announceLoaderExit();
          setDone(true);
        });
        return () => cancelAnimationFrame(raf);
      }

      const ship = find<SVGGElement>("ship");
      const fire = find<SVGGElement>("fire");
      const port = find<SVGGElement>("port");
      const eyes = find<SVGGElement>("eyes");
      const label = find<HTMLParagraphElement>("label");
      const percent = find<HTMLSpanElement>("percent");
      const flames = all("flame");
      const finsBehind = all("fin-behind");
      const finsInFront = all("fin-front");

      // ---- what "loaded" means: parsed page, fonts, and eager images ----
      // Not the window load event: slow third-party files would hold it up.
      let parsed = document.readyState !== "loading";
      let fontsReady = false;
      const onParsed = () => (parsed = true);
      document.addEventListener("DOMContentLoaded", onParsed);
      document.fonts.ready.then(() => (fontsReady = true));
      const images = Array.from(document.images).filter((img) => img.loading !== "lazy");

      let W = 1;
      let H = 1;
      const resize = () => {
        W = host.clientWidth;
        H = host.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);

      const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        depth: 0.25 + Math.random() * 0.75,
        color: i % 8 === 0 ? STAR_COLORS[(i / 8) % 4] : "#f6f3ea",
      }));

      // everything the launch timeline animates; `draw` turns it into a picture
      const s = { hover: 1, crouch: 0, roll: 0, lift: 0, thrust: 0, blind: 0 };
      let clock = 0;
      // progress runs on real time, so slow frames never keep the page covered for longer
      const opened = performance.now();
      let waited = 0;
      let shown = 0;
      let printed = -1;
      let bend = 0;
      let launch: gsap.core.Timeline | undefined;

      const finish = () => {
        announceLoaderExit();
        setDone(true);
      };

      const takeOff = () => {
        host.style.pointerEvents = "none";
        launch = gsap
          .timeline({ onComplete: finish })
          // stop swaying first, so it leaves the ground upright
          .to(s, { hover: 0, duration: 0.3, ease: "power2.out" }, 0)
          .to(s, { crouch: 1, duration: 0.3, ease: "power2.out" }, 0)
          .to(s, { roll: 1, duration: 1, ease: "power2.inOut" }, 0.05)
          .to(s, { thrust: 1, duration: 0.35, ease: "power2.in" }, 0.12)
          .to(s, { crouch: -1, duration: 0.3, ease: "power2.in" }, 0.3)
          .to(s, { lift: 1, duration: 0.85, ease: "power3.in" }, 0.3)
          .to(s, { blind: 1, duration: 0.7, ease: "power2.inOut" }, 0.72)
          // the page's entrance starts as the blind uncovers it, not after
          .call(announceLoaderExit, undefined, 0.95);
      };

      const draw = (_time: number, deltaMs: number) => {
        const dt = Math.min(0.05, deltaMs / 1000);
        clock += dt;

        if (!launch) {
          const ready = images.filter((img) => img.complete).length + Number(fontsReady) + Number(parsed);
          const now = (performance.now() - opened) / 1000;
          const passed = now - waited;
          waited = now;
          const real = waited >= MAX_WAIT ? 100 : (ready / (images.length + 2)) * 100;
          // climbs smoothly toward the real value, never faster than the minimum show time allows
          shown = Math.min(real, (waited / MIN_SHOW) * 100, shown + passed * 160);
          const whole = Math.floor(shown);
          if (whole !== printed) percent.textContent = `${(printed = whole)}%`;
          if (shown >= 100) takeOff();
        }

        // ---- rocket: hovers on a slow figure of eight, banking into each sideways move ----
        const settle = Math.min(1, clock / 0.6) * s.hover;
        const x = Math.sin(clock * 1.9) * 16 * settle;
        const bank = Math.cos(clock * 1.9) * 6 * settle;
        const y = Math.sin(clock * 3.8) * 5 * settle + Math.max(0, s.crouch) * 20;
        const shake = Math.sin(clock * 71) * 1.1 * s.thrust * (1 - s.lift);
        const stretch = 1 - s.crouch * 0.09; // squashed in the crouch, stretched on the way up
        const scale = ship.ownerSVGElement!.getBoundingClientRect().height / 400 || 1;
        const climb = (s.lift * (H * 0.5 + 330 * scale)) / scale;
        ship.setAttribute(
          "transform",
          `translate(${x + shake} ${y - climb}) rotate(${bank}) scale(${2 - stretch} ${stretch})`,
        );

        // ---- roll: fins and porthole travel around the hull ----
        const angle = s.roll * 360 + Math.sin(clock * 1.9) * 16 * settle;
        FIN_ANGLES.forEach((at, i) => {
          const rad = ((at + angle) * Math.PI) / 180;
          const front = Math.cos(rad) >= 0;
          const d = fin(Math.sin(rad));
          finsBehind[i].setAttribute("d", front ? "" : d);
          finsInFront[i].setAttribute("d", front ? d : "");
        });
        const rad = (angle * Math.PI) / 180;
        const facing = Math.cos(rad);
        port.style.display = facing > 0.05 ? "" : "none";
        port.setAttribute(
          "transform",
          `translate(${Math.sin(rad) * PORT_RADIUS} -28) scale(${Math.max(0.05, facing)} 1)`,
        );
        // the pilot looks around, then up
        eyes.setAttribute("transform", `translate(${Math.sin(clock * 1.9) * 2.5 * settle} ${s.thrust * -3})`);

        // ---- fire: the tip trails behind the sideways movement ----
        bend += (-bank * 2.6 - bend) * Math.min(1, dt * 9);
        const power = 0.8 + Math.min(1, clock / 0.5) * 0.2 + s.thrust * 0.5 + s.lift * 0.9;
        fire.setAttribute("transform", `translate(0 52) rotate(${bank * -0.4})`);
        flames.forEach((path, i) => {
          const { width, length, rate } = FLAMES[i];
          const flicker = Math.sin(clock * rate) * 0.07 + Math.sin(clock * rate * 2.3 + i) * 0.05;
          path.setAttribute(
            "d",
            flame(width * (1 + s.thrust * 0.15 - flicker * 0.5), length * power * (1 + flicker), bend * (1 - i * 0.28)),
          );
        });

        // ---- stars fall past the way the rocket is flying, and streak as it speeds up ----
        const pace = 70 + (shown / 100) ** 2 * 130 + s.thrust * 500 + s.lift * 1900;
        ctx.clearRect(0, 0, W, H);
        for (const star of stars) {
          const streak = Math.min(H * 0.35, pace * star.depth * 0.055);
          star.y += (pace * star.depth * dt) / H;
          if (star.y * H - streak > H) {
            star.y = -0.02;
            star.x = Math.random();
          }
          const size = 1 + star.depth * 1.6;
          ctx.globalAlpha = 0.25 + star.depth * 0.6;
          ctx.fillStyle = star.color;
          ctx.fillRect(star.x * W, star.y * H - streak, size, size + streak);
        }

        label.style.opacity = String(1 - s.thrust);
        // the 48px are the coloured bands along the bottom edge
        cover.style.transform = `translateY(${-s.blind * (H + 48)}px)`;
      };
      gsap.ticker.add(draw);

      host.addEventListener("click", finish);

      return () => {
        gsap.ticker.remove(draw);
        document.removeEventListener("DOMContentLoaded", onParsed);
        window.removeEventListener("resize", resize);
        host.removeEventListener("click", finish);
      };
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div
      ref={root}
      id="loader"
      aria-hidden="true"
      className="fixed inset-0 z-[100] overflow-hidden motion-reduce:hidden"
    >
      <noscript>
        <style>{"#loader{display:none}"}</style>
      </noscript>

      <div data-l="cover" className="absolute inset-0 bg-[#07080d] will-change-transform">
        <canvas data-l="stars" className="absolute inset-0 size-full" />
        <p data-l="label" className="absolute inset-x-0 top-[calc(46%+min(35vh,17rem))] text-center text-[#f6f3ea]">
          <span data-l="percent" className="block font-display text-5xl tabular-nums">
            0%
          </span>
          <span className="mt-1 block text-base text-[#f6f3ea]/75">Fuelling up</span>
        </p>
        <div className="absolute inset-x-0 top-full">
          {BANDS.map((color) => (
            <div key={color} className="h-3" style={{ background: color }} />
          ))}
        </div>
      </div>

      <svg
        viewBox="-200 -200 400 400"
        className="absolute left-1/2 top-[46%] h-[min(88vh,42rem)] w-auto -translate-1/2 overflow-visible"
      >
        <defs>
          <clipPath id="loader-hull">
            <path d={HULL} />
          </clipPath>
        </defs>
        <g data-l="ship">
          <g data-l="fire" transform="translate(0 52)">
            {FLAMES.map(({ color, width, length }) => (
              <path key={color} data-l="flame" d={flame(width, length * 0.8, 0)} fill={color} />
            ))}
          </g>
          <g fill="#c22f22" stroke="#c22f22" strokeWidth="5" strokeLinejoin="round">
            {FIN_ANGLES.map((at) => (
              <path key={at} data-l="fin-behind" d="" />
            ))}
          </g>
          <path d="M-19 40H19L24 55H-24Z" fill="#565b70" />
          <path d="M-24 50H24V55H-24Z" fill="#363a4a" />
          <path d={HULL} fill="#f6f3ea" />
          <g clipPath="url(#loader-hull)">
            <path d="M-50-100H50V-58Q0-44-50-58Z" fill="#ea4335" />
            <path d="M-50 14Q0 28 50 14V26Q0 40-50 26Z" fill="#34a853" />
            {/* the side away from the light */}
            <path d="M10-100Q32-30 14 50H60V-100Z" fill="#0c0d12" opacity="0.16" />
          </g>
          <g data-l="port" transform="translate(0 -28)">
            <circle r="18" fill="#fbbc05" />
            <circle r="13" fill="#4285f4" />
            <g data-l="eyes">
              <circle cx="-4.5" r="3.6" fill="#f6f3ea" />
              <circle cx="4.5" r="3.6" fill="#f6f3ea" />
              <circle cx="-4.5" cy="-0.5" r="1.8" fill="#0c0d12" />
              <circle cx="4.5" cy="-0.5" r="1.8" fill="#0c0d12" />
            </g>
          </g>
          <g fill="#ea4335" stroke="#ea4335" strokeWidth="5" strokeLinejoin="round">
            {FIN_ANGLES.map((at) => (
              <path key={at} data-l="fin-front" d={Math.abs(at) === 90 ? fin(at / 90) : at === 0 ? fin(0) : ""} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
