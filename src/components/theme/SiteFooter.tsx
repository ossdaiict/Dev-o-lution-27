import { Mail, Phone } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { BLUE, CONTACT, REGISTER_URL } from "@/lib/event";
import { GdgMark } from "./GdgMark";
import { RocketLaunch } from "./RocketLaunch";
import { SectionHeading } from "./SectionHeading";

const [user, domain] = CONTACT.email.split("@");

const CONTACTS = [
  {
    label: "Email",
    // on narrow screens wrap only before the @, never mid-word
    value: (
      <>
        {user}
        <wbr />@{domain}
      </>
    ),
    href: `mailto:${CONTACT.email}`,
    Icon: Mail,
    color: "#4285f4",
  },
  { label: "Phone", value: CONTACT.phoneLabel, href: `tel:${CONTACT.phone}`, Icon: Phone, color: "#34a853" },
];

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t-3 border-[#f6f3ea] bg-[#0c0d12] px-5 py-14 sm:py-20">
      <div className="mx-auto grid w-full max-w-5xl gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <SectionHeading title="See you on 17 January" color={BLUE} />
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="border-3 border-black bg-[#fbbc05] px-5 py-3 text-xl font-bold text-black shadow-[6px_6px_0_#f6f3ea] transition-[translate,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[7px_10px_0_#f6f3ea] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#f6f3ea]"
            >
              Register now
            </a>
            <RocketLaunch />
          </div>
        </div>

        <section aria-labelledby="contact-heading" className="lg:pt-3">
          <h2 id="contact-heading" className="flex items-center gap-3 font-display text-2xl">
            <GdgMark className="h-7 w-auto" />
            Contact GDG DAU
          </h2>
          <ul className="mb-8 mt-6 space-y-4">
            {CONTACTS.map(({ label, value, href, Icon, color }) => (
              <li key={label}>
                <a href={href} aria-label={`${label}: ${href.split(":")[1]}`} className="group flex items-center gap-3 text-lg font-bold">
                  <span
                    aria-hidden
                    className="flex size-11 shrink-0 items-center justify-center text-black"
                    style={{ background: color }}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 group-hover:text-[#fbbc05] group-hover:underline">{value}</span>
                </a>
              </li>
            ))}
          </ul>
          <SocialLinks />
        </section>
      </div>
    </footer>
  );
}
