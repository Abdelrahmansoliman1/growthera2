import { TrendingUp, PenTool, Clapperboard, Megaphone } from "lucide-react";
import SectionHeading from "./ui/SectionHeading.jsx";
import Reveal, { trackPointer } from "./ui/Reveal.jsx";

// Descriptions from the Growth Era Company Profile 2026; lists from the redesign brief.
// `motion` picks each row's icon animation (see .svc-icon-* in index.css).
export const SERVICES = [
  {
    title: "Strategy & Growth",
    icon: TrendingUp,
    motion: "rise",
    desc: "Structured strategies and effective digital campaigns, powered by audience insight, creative messaging, targeted advertising, and performance analysis.",
    items: [
      "Marketing Strategy & Planning",
      "Social Media Management",
      "Digital Advertising & Media Buying",
      "Campaign Management & Optimization",
      "Marketing Analytics & Reporting",
      "Audience Targeting",
    ],
  },
  {
    title: "Branding & Creative",
    icon: PenTool,
    motion: "draw",
    desc: "A strong brand is more than a logo. It's how a business looks, communicates, and connects.",
    items: [
      "Brand Strategy & Identity",
      "Logo Design",
      "Graphic Design",
      "Art Direction",
      "Creative Concepts",
      "Corporate & Promotional Materials",
    ],
  },
  {
    title: "Content & Production",
    icon: Clapperboard,
    motion: "clap",
    desc: "We turn brand messages into engaging content and visual stories. From direction to final assets, every piece serves a purpose.",
    items: [
      "Content Strategy & Creation",
      "Photography & Video Production",
      "Reels & Short-Form Video",
      "Copywriting",
      "Visual Storytelling",
      "Advertising Campaign Production",
    ],
  },
  {
    title: "Events & Advertising",
    icon: Megaphone,
    motion: "shout",
    desc: "Events are moments to connect and leave a lasting impression. We capture them and turn them into brand experiences, from on-ground coverage to campaigns.",
    items: [
      "Event Photography & Videography",
      "On-Site Content Creation",
      "Interviews & Behind-the-Scenes Coverage",
      "Event Promotional Campaigns",
      "Brand Activation Creative",
      "Advertising Materials",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden bg-ink border-t border-line px-6 md:px-10 py-24 md:py-32"
    >
      <div className="relative max-w-site mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end mb-14 md:mb-20">
          <SectionHeading eyebrow="Our Services">
            One partner.
            <br />
            Multiple ways <span className="text-era-green">to grow.</span>
          </SectionHeading>
          <Reveal as="p" delay={100} className="max-w-sm text-muted leading-relaxed lg:text-right">
            Marketing, creative, and advertising, brought together to build brands.
          </Reveal>
        </div>

        <ol className="border-t border-line">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal
                as="li"
                key={s.title}
                delay={80}
                onMouseMove={trackPointer}
                className={`svc-row svc-${s.motion} group spotlight relative border-b border-line`}
              >
                {/* Green bar that grows along the top edge on hover */}
                <span
                  className="absolute left-0 top-[-1px] h-px w-0 bg-era-green transition-[width] duration-700 ease-out group-hover:w-full"
                  aria-hidden="true"
                />
                <div className="grid gap-6 py-10 md:py-12 lg:grid-cols-[5rem_1fr_1.1fr_auto] lg:gap-10 lg:px-4">
                  <span className="hidden lg:block font-display text-sm text-muted transition-colors duration-300 group-hover:text-era-green pt-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3 className="font-display font-semibold uppercase tracking-tight text-2xl md:text-3xl xl:text-4xl transition-transform duration-500 ease-out group-hover:translate-x-2">
                      {s.title}
                    </h3>
                    <p className="mt-4 max-w-md text-muted leading-relaxed">{s.desc}</p>
                  </div>

                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 content-start lg:pt-2">
                    {s.items.map((item, j) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-white/80 transition-colors duration-300 group-hover:text-white"
                        style={{ transitionDelay: `${j * 40}ms` }}
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-era-green transition-transform duration-300 group-hover:rotate-45" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="order-first lg:order-none flex items-center justify-between lg:justify-end">
                    <span className="lg:hidden font-display text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="svc-icon relative grid h-14 w-14 md:h-16 md:w-16 place-items-center border border-line text-era-green transition-colors duration-300 group-hover:border-era-green group-hover:bg-era-green group-hover:text-ink">
                      <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal as="p" className="mt-12 font-display font-medium text-lg md:text-xl border-l-2 border-era-green pl-4">
          Integrated solutions. Tailored strategies. Creative execution.
        </Reveal>
      </div>
    </section>
  );
}
