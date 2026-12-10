
import { Navbar } from "@/components/Navbar";
import Image from "next/image";
import { Countdown } from "@/components/Countdown";
import { CursorGlow } from "@/components/CursorGlow";
import { EvolveWord } from "@/components/EvolveWord";
import { SocialLinks } from "@/components/SocialLinks";
import { PhotoWall } from "@/components/PhotoWall";

export default function Home() {
  return (
    <div
      id="home"
      className="aurora grain relative flex min-h-dvh flex-col overflow-x-hidden text-white"
    >
      <Navbar />
      <CursorGlow />

      {/* HERO SECTION */}
      <main className="relative z-10 flex min-h-dvh flex-col items-center justify-center gap-6 px-4 pt-32 pb-12 text-center sm:gap-8 sm:pt-36 lg:gap-9">

        {/* Event presentation */}
        <div className="flex w-full max-w-5xl items-center gap-4">
          <span className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-transparent to-blue-500" />

          <p className="text-sm font-semibold tracking-wide text-blue-400 sm:text-lg">
            GDG DAU PRESENTS
          </p>

          <span className="h-0.5 flex-1 rounded-full bg-gradient-to-l from-transparent to-blue-500" />
        </div>

        {/* Event Logo */}
        <h1 className="float flex w-full max-w-4xl justify-center">
          <span className="sr-only">Dev-o-lution</span>

          <Image
            src="/dev_logo_cropped.png"
            alt="Dev-o-lution"
            width={1875}
            height={320}
            preload
            className="h-auto max-h-[18dvh] w-auto max-w-full invert drop-shadow-[0_0_30px_rgba(80,140,255,0.35)]"
          />
        </h1>

        {/* Event Year */}
        <p className="text-5xl font-extrabold tracking-wider text-[#d8b52c] sm:text-6xl">
          2027
        </p>

        {/* Coming Soon */}
        <span className="glass rounded-full px-10 py-3 text-xl font-bold uppercase tracking-[0.3em] sm:px-14 sm:py-4 sm:text-3xl">
          Coming Soon
        </span>

        {/* Countdown */}
        <Countdown />

        {/* Rotating tagline */}
        <EvolveWord />

        {/* Registration */}
        <button
          type="button"
          disabled
          className="glass cursor-not-allowed rounded-full px-7 py-3 text-base font-medium text-white/90 sm:px-10 sm:text-lg"
        >
          Registration Opening Soon
        </button>

        {/* Social Links */}
        <SocialLinks />
      </main>

      {/* 3D PHOTO WALL SECTION */}
      <PhotoWall />
    </div>
  );
}