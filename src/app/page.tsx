
import { Navbar } from "@/components/Navbar";
import Image from "next/image";
import { Countdown } from "@/components/Countdown";
import { EvolveWord } from "@/components/EvolveWord";
import { SocialLinks } from "@/components/SocialLinks";
import { FlightPath } from "@/components/home/FlightPath";
import { BouncyText } from "@/components/theme/BouncyText";
import { PlanetTrail } from "@/components/theme/PlanetTrail";
import { SiteNav } from "@/components/theme/SiteNav";
import { Stamp } from "@/components/theme/Stamp";
import { Starfield } from "@/components/theme/Starfield";
import { Marquee } from "@/components/theme/Marquee";
import { SidewaysRail } from "@/components/theme/SidewaysRail";
import { SiteFooter } from "@/components/theme/SiteFooter";
import { TrackTicket } from "@/components/theme/TrackTicket";
import { BLUE, RED, TRACKS, YELLOW } from "@/lib/event";
import Link from "next/link";

const NAV = [
  { label: "About", href: "#about", wide: true },
  { label: "Tracks", href: "#tracks", wide: true },
  { label: "Timeline", href: "#timeline", wide: true },
  { label: "Speakers", href: "#speakers", wide: true },
  { label: "Speaker manual", href: "/speaker-manual" },
];

// Registration date matches the countdown target in Countdown.tsx
const TIMELINE = [
  { title: "Registration opens", when: "25 December 2026", text: "Be the first to secure your spot.", color: YELLOW },
  { title: "Speaker reveal", when: "Date to be announced", text: "Meet the industry experts joining us.", color: BLUE },
  { title: "Event day", when: "17 January 2027", text: "Join us for a day of innovation and learning.", color: RED },
];

const H2 = "text-4xl font-bold uppercase leading-none tracking-tight sm:text-6xl";
const WRAP = "mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-20";

export default function Home() {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-[#0c0d12] text-[#f6f3ea]">
      <Starfield />
      <SiteNav links={NAV} />

      <main>
        <section
          className="mx-auto grid min-h-[calc(100dvh-6rem)] w-full max-w-5xl items-center gap-12 px-5 py-8 lg:grid-cols-[3fr_2fr]"
        >
          <div className="flex flex-col items-start gap-6">
            <p className="inline-block -rotate-3 border-3 border-black bg-[#ea4335] px-4 py-2 font-bold text-black shadow-[5px_5px_0_#f6f3ea]">
              GDG DAU presents
            </p>

            <h1 className="w-full">
              <Image
                src="/dev_logo_cropped.png"
                alt="Dev-o-lution"
                width={1875}
                height={320}
                preload
                className="h-auto w-full max-w-xl invert"
              />
              <span className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-4">
                <span className="extrude text-6xl font-bold text-[#fbbc05] sm:text-7xl">2027</span>
                <span className="tape relative rotate-2 bg-[#f6f3ea] px-5 py-2 text-2xl font-bold uppercase text-black shadow-[6px_6px_0_#34a853]">
                  <BouncyText text="Coming soon" />
                </span>
              </span>
            </h1>

            <Countdown />

            <EvolveWord />

            <button
              type="button"
              disabled
              className="cursor-not-allowed border-3 border-dashed border-[#f6f3ea]/70 px-6 py-3 text-lg font-bold text-[#f6f3ea]/80"
            >
              Registration opening soon
            </button>

            <SocialLinks />
          </div>

          <div className="relative">
            <PlanetTrail />
            <Stamp />
          </div>
        </section>

        <Marquee items={TRACKS.map(({ name }) => name)} />

        <section id="about" className={WRAP}>
          <div className="tape relative border-3 border-black bg-[#f6f3ea] p-6 text-black shadow-[12px_12px_0_#ea4335] sm:p-12">
            <h2 className={`${H2} inline-block -rotate-1 bg-[#0c0d12] px-4 py-3 text-[#f6f3ea]`}>
              What is Dev-o-lution?
            </h2>
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed sm:text-xl">
              <p>
                Dev-o-lution is GDG DAU&apos;s flagship tech event. It&apos;s not just a
                conference; it&apos;s a{" "}
                <mark className="bg-[#fbbc05] px-1">collision of ideas, code, and future tech</mark>.
              </p>
              <p>
                Join us for <mark className="bg-[#9dc0fb] px-1">workshops</mark> and
                mind-blowing talks from industry experts and community leaders.
              </p>
            </div>
            <p className="mt-8 inline-block rotate-1 border-3 border-black bg-[#34a853] px-4 py-2 text-xl font-bold">
              Where coding meets chaos and creativity
            </p>
          </div>
        </section>

        <div id="tracks" className="scroll-mt-8">
          <SidewaysRail
            heading={
              <>
                <h2 className={H2}>Event tracks</h2>
                <p className="mt-5 max-w-2xl text-lg text-[#f6f3ea]/80">
                  Choose your adventure and dive deep into cutting-edge tech.
                </p>
              </>
            }
          >
            {TRACKS.map(({ name, pitch, Icon, color }) => (
              <TrackTicket key={name} name={name} line={pitch} Icon={Icon} color={color} />
            ))}
          </SidewaysRail>
        </div>

        <section id="timeline" className={WRAP}>
          <h2 className={H2}>The flow</h2>
          <FlightPath>
            <ol className="space-y-14">
              {TIMELINE.map(({ title, when, text, color }) => (
                <li
                  key={title}
                  className="max-w-xl border-3 border-[#f6f3ea] bg-[#15171f] p-6 odd:-rotate-1 even:rotate-1 md:even:ml-auto"
                  style={{ boxShadow: `10px 10px 0 ${color}` }}
                >
                  <p className="inline-block border-2 border-black px-3 py-1 font-bold text-black" style={{ background: color }}>
                    {when}
                  </p>
                  <h3 className="mt-4 text-3xl font-bold">{title}</h3>
                  <p className="mt-2 text-lg text-[#f6f3ea]/80">{text}</p>
                </li>
              ))}
            </ol>
          </FlightPath>
        </section>

        <section id="speakers" className={WRAP}>
          <h2 className={H2}>The lineup</h2>
          <div className="mt-10 flex flex-col items-center gap-5 border-3 border-dashed border-[#f6f3ea]/60 bg-[#15171f] px-6 py-12 text-center">
            <p aria-hidden className="extrude text-8xl font-bold text-[#fbbc05]">?</p>
            <h3 className="text-3xl font-bold">Our 2027 speakers are still in orbit</h3>
            <p className="max-w-md text-lg text-[#f6f3ea]/80">
              The lineup will appear here once it is announced.
            </p>
            <Link
              href="/speaker-manual"
              className="border-3 border-black bg-[#34a853] px-6 py-3 text-xl font-bold text-black shadow-[6px_6px_0_#f6f3ea] hover:-translate-y-1"
            >
              Want to speak? Read the speaker manual
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}