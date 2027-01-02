import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { TeamSection } from "@/components/theme/TeamSection";
import { Countdown } from "@/components/Countdown";
import { EarlyBird } from "@/components/EarlyBird";
import { EvolveWord } from "@/components/EvolveWord";
import { PhotoWall } from "@/components/PhotoWall";
import { AboutSection } from "@/components/theme/AboutSection";
import { FlightPath } from "@/components/home/FlightPath";
import { SpeakersLineup } from "@/components/home/SpeakersLineup";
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

import { BLUE, CONTACT, EVENT, GREEN, PARTNERS, RED, REGISTER_URL, TRACKS, YELLOW } from "@/lib/event";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Timeline", href: "#timeline" },
  { label: "Speakers", href: "#speakers" },
  { label: "Partners", href: "#partners" },
  { label: "Speaker manual", href: "/speaker-manual" },
];

// Timeline milestones
const TIMELINE = [
  {
    title: "Registration opens",
    when: "25 December 2026",
    text: "Be the first to secure your spot.",
    color: YELLOW,
    link: { label: "Register now", href: REGISTER_URL },
  },
  {
    title: "Speaker reveal",
    when: "Ongoing",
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

const PARTNER_SUBJECT = encodeURIComponent("Partnering with Dev-o-lution 2027");
const PARTNER_GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT.email)}&su=${PARTNER_SUBJECT}`;
const PARTNER_MAILTO = `mailto:${CONTACT.email}?subject=${PARTNER_SUBJECT}`;

// Open slots that fill the last row of three, so there is always room for one more
const OPEN_SLOTS = 3 - (PARTNERS.length % 3);

const WRAP = "mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-16 sm:py-24";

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
          className="mx-auto flex w-full max-w-5xl flex-col justify-center px-5 pb-10 pt-8 lg:min-h-[calc(100dvh-5.5rem)] lg:pb-6 lg:pt-4"
        >
          <p
            data-hero="sticker"
            className="self-center -rotate-3 border-3 border-black bg-[#ea4335] px-4 py-1.5 text-lg font-bold text-black shadow-[5px_5px_0_#f6f3ea] sm:self-start"
          >
            GDG DAU presents
          </p>

          <div className="mt-5 grid items-center gap-x-10 gap-y-7 lg:grid-cols-[1fr_20rem]">
            <h1 className="contents">
              <Image
                data-hero="logo"
                src="/dev_logo_cropped.png"
                alt="Dev-o-lution"
                width={1875}
                height={320}
                sizes="(min-width: 1024px) 984px, 95vw"
                preload
                className="h-auto w-full invert lg:col-span-2"
              />
              <span className="sr-only">2027</span>
            </h1>

            <div className="flex min-w-0 flex-col items-center gap-5 text-center sm:items-start sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:justify-start">
                <span
                  aria-hidden
                  data-hero="year"
                  className="extrude font-display text-7xl leading-none text-[#fbbc05] sm:text-8xl"
                >
                  2027
                </span>

                {/* When and where: the first thing anyone needs from an event page */}
                <div
                  data-hero="tape"
                  className="tape relative rotate-2 bg-[#f6f3ea] px-5 pb-2.5 pt-3.5 text-left text-black shadow-[6px_6px_0_#34a853]"
                >
                  <time dateTime={EVENT.dateTime} className="block font-display text-2xl leading-tight sm:text-3xl">
                    <BouncyText text={EVENT.date} />
                  </time>
                  <span className="flex items-center gap-1.5 text-base font-bold">
                    <MapPin aria-hidden className="size-4" />
                    {EVENT.city}
                  </span>
                </div>
              </div>

              <EvolveWord />

              <div data-hero="rise" className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                {/* equal columns keep Register and the coupon the same size */}
                <div className="grid auto-cols-fr grid-flow-col gap-4">
                  <a
                    href={REGISTER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className={`${BUTTON} justify-center whitespace-nowrap bg-[#fbbc05] text-xl max-[389px]:px-2 max-[389px]:text-lg`}
                  >
                    Register now
                  </a>
                  <EarlyBird />
                </div>
                <Link
                  href="/speaker-manual"
                  data-magnetic
                  className="inline-flex items-center border-3 border-[#f6f3ea] px-5 py-3 text-lg font-bold transition-colors duration-150 hover:bg-[#f6f3ea] hover:text-black"
                >
                  Become a speaker
                </Link>
              </div>

              <Countdown />
            </div>

            <HeroPlanet />
          </div>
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
          <SectionHeading title="Three stops to launch day" color={RED} className="mb-8 sm:mb-14">
            Registration is open. Here is what happens between now and the big day.
          </SectionHeading>

          {/* Rocket timeline: FlightPath animates the markers and cards tagged below */}
          <FlightPath>
            <ol className="relative space-y-10 py-10 sm:space-y-16 sm:py-14 md:space-y-20">
              {TIMELINE.map(({ title, when, text, color, link }, index) => {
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
                      <h3 className="font-display text-3xl leading-none sm:text-4xl" style={{ color }}>
                        {title}
                      </h3>
                      <p className="mt-3 text-xl font-bold">{when}</p>
                      <p className="mt-1 text-lg leading-relaxed text-[#f6f3ea]/80">{text}</p>
                      {link && (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-block border-b-3 pb-0.5 text-lg font-bold hover:bg-[#fbbc05] hover:text-black"
                          style={{ borderColor: color }}
                        >
                          {link.label}
                        </a>
                      )}
                    </article>
                  </li>
                );
              })}
            </ol>
          </FlightPath>
        </section>

        {/* ================= SPEAKERS ================= */}
        <section id="speakers" className={WRAP}>
          <SectionHeading title="The lineup" color={GREEN}>
            Speaker reveals are ongoing - meet the first voices joining Dev-o-lution 2027.
          </SectionHeading>

          <SpeakersLineup />

          <div
            data-reveal="pop"
            className="mt-8 flex flex-col items-center justify-between gap-4 border-2 border-dashed border-[#f6f3ea]/50 bg-[#15171f] px-5 py-6 text-center sm:mt-10 sm:flex-row sm:px-7 sm:text-left"
          >
            <div>
              <h3 className="font-display text-2xl sm:text-3xl">Want to join the lineup?</h3>
              <p className="mt-1 text-sm text-[#f6f3ea]/75 sm:text-base">
                More speaker slots are open - pitch your talk for Dev-o-lution 2027.
              </p>
            </div>

            <Link
              href="/speaker-manual"
              data-magnetic
              className={`${BUTTON} shrink-0 bg-[#34a853] sm:text-lg`}
            >
              Read the speaker manual
            </Link>
          </div>
        </section>

        {/* ================= PARTNERS ================= */}
        <section id="partners" className={WRAP}>
          <SectionHeading title="Our partners" color={BLUE} />

          <ul className="mt-14 grid gap-x-7 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERS.map(({ name, kind, logo, width, height, color }) => (
              <li
                key={name}
                data-reveal="pop"
                className="relative flex min-h-48 items-center justify-center border-3 border-[#f6f3ea] bg-[#15171f] px-5 pb-6 pt-9"
                style={{ boxShadow: `7px 7px 0 ${color}` }}
              >
                <p className="absolute -top-5 left-4 -rotate-2 border-3 border-black bg-[#fbbc05] px-3 py-1 font-bold text-black shadow-[4px_4px_0_#f6f3ea]">
                  {kind}
                </p>
                <Image
                  src={logo}
                  alt={name}
                  width={width}
                  height={height}
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 85vw"
                  className="max-h-28 w-full object-contain"
                />
              </li>
            ))}

            {/* narrower screens show one open slot, not a stack of them */}
            {Array.from({ length: OPEN_SLOTS }, (_, i) => (
              <li
                key={i}
                data-reveal="pop"
                className={`min-h-48 flex-col items-center justify-center gap-3 border-3 border-dashed border-[#f6f3ea]/60 bg-[#15171f]/60 p-5 ${
                  i === 0 ? "flex" : "hidden lg:flex"
                }`}
              >
                <span aria-hidden className="extrude font-display text-5xl text-[#fbbc05]">
                  ?
                </span>
                <span className="text-lg font-bold text-[#f6f3ea]/80">To be announced</span>
              </li>
            ))}
          </ul>

          <div
            data-reveal="pop"
            className="mt-10 flex flex-col items-center gap-5 border-3 border-dashed border-[#f6f3ea]/60 bg-[#15171f] px-5 py-8 text-center md:flex-row md:justify-between md:px-8 md:text-left"
          >
            <div>
              <h3 className="font-display text-2xl sm:text-3xl">More partners are about to dock</h3>
              <p className="mt-2 text-base text-[#f6f3ea]/80 sm:text-lg">
                Their names will appear here once they are announced.
              </p>
            </div>

            {/* Computers often have no mail app for mailto:, so they get Gmail; phones get their mail app */}
            <a
              href={PARTNER_GMAIL}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className={`${BUTTON} shrink-0 bg-[#4285f4] sm:text-xl pointer-coarse:hidden`}
            >
              Want to partner? Email us
            </a>
            <a href={PARTNER_MAILTO} className={`${BUTTON} shrink-0 bg-[#4285f4] sm:text-xl not-pointer-coarse:hidden`}>
              Want to partner? Email us
            </a>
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
