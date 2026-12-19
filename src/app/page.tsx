import Image from "next/image";
import Link from "next/link";
import { ArrowDown, CalendarDays, MapPin, Mic } from "lucide-react";
import { TeamSection } from "@/components/theme/TeamSection";
import { Countdown } from "@/components/Countdown";
import { EvolveWord } from "@/components/EvolveWord";
import { SocialLinks } from "@/components/SocialLinks";
import { PhotoWall } from "@/components/PhotoWall";
import { AboutSection } from "@/components/theme/AboutSection";
import { FlightPath } from "@/components/home/FlightPath";
import { FloatingMark } from "@/components/home/FloatingMark";
import { HeroIntro } from "@/components/motion/HeroIntro";
import { PointerPlay } from "@/components/motion/PointerPlay";
import { ScrollReveals } from "@/components/motion/ScrollReveals";
import { BouncyText } from "@/components/theme/BouncyText";
import { SiteNav } from "@/components/theme/SiteNav";
import { HeroPlanet } from "@/components/theme/HeroPlanet";
import { Starfield } from "@/components/theme/Starfield";
import { Marquee } from "@/components/theme/Marquee";
import { SectionHeading } from "@/components/theme/SectionHeading";
import { SiteFooter } from "@/components/theme/SiteFooter";
import { TrackObjects } from "@/components/theme/TrackObjects";

import { BLUE, EVENT, RED, TRACKS, YELLOW } from "@/lib/event";

const NAV = [
  { label: "About", href: "#about", wide: true },
  { label: "Tracks", href: "#tracks", wide: true },
  { label: "Timeline", href: "#timeline", wide: true },
  { label: "Speakers", href: "#speakers", wide: true },
  { label: "Speaker manual", href: "/speaker-manual" },
];

// Timeline milestones
const TIMELINE = [
  {
    title: "Registration opens",
    when: "25 December 2026",
    text: "Be the first to secure your spot.",
    color: YELLOW,
  },
  {
    title: "Speaker reveal",
    when: "Date to be announced",
    text: "Meet the industry experts joining us.",
    color: BLUE,
  },
  {
    title: "Event day",
    when: EVENT.date,
    text: "Join us for a day of innovation and learning.",
    color: RED,
  },
];

const WRAP = "mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-14 sm:py-20";

// Solid buttons lift on hover and press into their shadow on click
const BUTTON =
  "inline-flex items-center gap-2.5 border-3 border-black px-5 py-3 text-lg font-bold text-black shadow-[6px_6px_0_#f6f3ea] transition-[translate,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[7px_10px_0_#f6f3ea] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#f6f3ea]";

export default function Home() {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-[#0c0d12] text-[#f6f3ea]">
      <Starfield />
      <HeroIntro />
      <ScrollReveals />
      <PointerPlay />

      <SiteNav links={NAV} />

      <main>
        {/* ================= HERO SECTION ================= */}
        <section
          data-hero-stage
          className="mx-auto grid w-full max-w-5xl items-center gap-10 px-5 py-8 sm:gap-12 lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-[3fr_2fr]"
        >
          <div className="flex min-w-0 flex-col items-center gap-5 text-center sm:items-start sm:text-left">
            <p
              data-hero="sticker"
              className="inline-block -rotate-3 border-3 border-black bg-[#ea4335] px-4 py-2 font-bold text-black shadow-[5px_5px_0_#f6f3ea]"
            >
              GDG DAU presents
            </p>

            <h1 className="w-full">
              <Image
                data-hero="logo"
                src="/dev_logo_cropped.png"
                alt="Dev-o-lution"
                width={1875}
                height={320}
                preload
                className="mx-auto h-auto w-full max-w-xl invert sm:mx-0"
              />

              <span className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:justify-start">
                <span data-hero="year" className="extrude text-6xl font-bold text-[#fbbc05] sm:text-7xl">
                  2027
                </span>

                <span
                  data-hero="tape"
                  className="tape relative rotate-2 bg-[#f6f3ea] px-5 py-2 text-2xl font-bold uppercase text-black shadow-[6px_6px_0_#34a853]"
                >
                  <BouncyText text="Coming soon" />
                </span>
              </span>
            </h1>

            {/* When and where: the first thing anyone needs from an event page */}
            <ul
              data-hero="rise"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-lg font-bold sm:justify-start sm:text-xl"
            >
              <li className="flex items-center gap-2">
                <CalendarDays aria-hidden className="size-5 text-[#fbbc05]" />
                <time dateTime={EVENT.dateTime}>{EVENT.date}</time>
              </li>
              <li className="flex items-center gap-2">
                <MapPin aria-hidden className="size-5 text-[#fbbc05]" />
                {EVENT.city}
              </li>
            </ul>

            <Countdown />

            <EvolveWord />

            <div data-hero="rise" className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
              <a href="#tracks" data-magnetic className={`${BUTTON} bg-[#fbbc05]`}>
                Explore the tracks
                <ArrowDown aria-hidden className="size-5" />
              </a>
              <Link
                href="/speaker-manual"
                data-magnetic
                className="inline-flex items-center gap-2.5 border-3 border-[#f6f3ea] px-5 py-3 text-lg font-bold transition-colors duration-150 hover:bg-[#f6f3ea] hover:text-black"
              >
                <Mic aria-hidden className="size-5" />
                Become a speaker
              </Link>
            </div>

            <div data-hero="rise">
              <SocialLinks />
            </div>
          </div>

          <HeroPlanet />
        </section>

        {/* ================= MARQUEE ================= */}
        <Marquee items={TRACKS.map(({ name }) => name)} />

        {/* ================= ABOUT SECTION ================= */}
        <AboutSection />

        {/* ================= PHOTO WALL ================= */}
        <PhotoWall />

        {/* ================= EVENT TRACKS ================= */}
        <TrackObjects />

        {/* ================= TIMELINE ================= */}
        <section id="timeline" className={WRAP}>
          <SectionHeading eyebrow="Our journey begins" title="The" accent="flow." color={RED} className="mb-8 sm:mb-14">
            From the first registration to the big day. Follow our journey to Dev-o-lution 2027.
          </SectionHeading>

          {/* Rocket timeline: FlightPath animates the markers and cards tagged below */}
          <FlightPath>
            <ol className="relative space-y-10 py-10 sm:space-y-16 sm:py-14 md:space-y-20">
              {TIMELINE.map(({ title, when, text, color }, index) => {
                const left = index % 2 === 0; // which side of the line the card sits on, from md up

                return (
                  <li
                    key={title}
                    data-milestone
                    className="relative grid grid-cols-[38px_minmax(0,1fr)] items-center md:grid-cols-[1fr_64px_1fr]"
                  >
                    {/* Milestone marker */}
                    <div className="relative z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
                      <span
                        data-marker
                        className="size-5 rounded-full border-[4px] border-[#0c0d12] shadow-[0_0_0_2px_#f6f3ea]"
                        style={{ backgroundColor: color }}
                      />
                      {/* ring sent out when the rocket arrives */}
                      <span
                        data-ping
                        aria-hidden
                        className="pointer-events-none absolute left-1/2 top-1/2 size-5 -translate-1/2 rounded-full border-2 opacity-0"
                        style={{ borderColor: color }}
                      />
                    </div>

                    {/* Milestone card */}
                    <article
                      data-card
                      data-tilt
                      className={`col-start-2 row-start-1 border-2 border-[#f6f3ea] bg-[#15171f] p-5 sm:p-8 ${
                        left ? "md:col-start-1 md:text-right" : "md:col-start-3"
                      }`}
                      style={{ boxShadow: `7px 7px 0 ${color}` }}
                    >
                      <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color }}>
                        Milestone 0{index + 1}
                      </p>

                      <p
                        className="mt-2 text-3xl font-bold uppercase leading-[0.95] tracking-tight sm:text-4xl lg:text-5xl"
                        style={{ color }}
                      >
                        {when}
                      </p>

                      <div
                        aria-hidden
                        className={`my-5 h-1 w-14 ${left ? "md:ml-auto" : ""}`}
                        style={{ backgroundColor: color }}
                      />

                      <h3 className="text-xl font-bold uppercase tracking-tight sm:text-2xl">{title}</h3>

                      <p className="mt-3 text-base leading-relaxed text-[#f6f3ea]/75">{text}</p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </FlightPath>
        </section>

        {/* ================= SPEAKERS ================= */}
        <section id="speakers" className={WRAP}>
          <SectionHeading eyebrow="On stage" title="The" accent="lineup." />

          <div
            data-reveal="pop"
            className="mt-8 flex flex-col items-center gap-4 border-3 border-dashed border-[#f6f3ea]/60 bg-[#15171f] px-5 py-8 text-center sm:mt-12 sm:gap-5 sm:px-6 sm:py-12"
          >
            <FloatingMark />

            <h3 className="text-2xl font-bold sm:text-3xl">Our 2027 speakers are still in orbit</h3>

            <p className="max-w-md text-base text-[#f6f3ea]/80 sm:text-lg">
              The lineup will appear here once it is announced.
            </p>

            <Link href="/speaker-manual" data-magnetic className={`${BUTTON} bg-[#34a853] sm:text-xl`}>
              Want to speak? Read the speaker manual
            </Link>
          </div>
        </section>

        {/* ================= TEAM SECTION ================= */}
        <TeamSection />
      </main>

      {/* ================= FOOTER ================= */}
      <SiteFooter />
    </div>
  );
}
