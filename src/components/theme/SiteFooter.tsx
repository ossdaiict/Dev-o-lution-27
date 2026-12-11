import { SocialLinks } from "@/components/SocialLinks";
import { GdgMark } from "./GdgMark";
import { RocketLaunch } from "./RocketLaunch";

export function SiteFooter() {
  return (
    <footer className="mt-16 flex flex-col items-center gap-5 border-t-3 border-[#f6f3ea] bg-[#0c0d12] px-4 py-12">
      <p className="flex items-center gap-3 text-xl font-bold">
        <GdgMark className="h-8 w-auto" />
        GDG DAU
      </p>
      <RocketLaunch />
      <SocialLinks />
    </footer>
  );
}
