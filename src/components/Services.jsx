import { useState } from "react";
import {
  Briefcase,
  TrendingUp,
  Target,
  PenTool,
  MonitorSmartphone,
  Clapperboard,
  Megaphone,
  ChevronDown,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading.jsx";
import Reveal, { trackPointer } from "./ui/Reveal.jsx";

// Service categories and lists as supplied by Growth Era (2026 update);
// descriptions follow the Company Profile wording where one existed.
// `motion` picks each row's icon animation (see .svc-* in index.css).
export const SERVICES = [
  {
    title: "Business Consultation",
    icon: Briefcase,
    motion: "draw",
    desc: "Clear guidance for your business and marketing decisions, grounded in an understanding of your market and competitors.",
    items: [
      "Business & Marketing Consultation",
      "Growth Planning",
      "Market & Competitor Insights",
    ],
  },
  {
    title: "Strategy & Growth",
    icon: TrendingUp,
    motion: "rise",
    desc: "Structured strategies powered by audience insight, clear planning, and performance analysis.",
    items: [
      "Marketing Strategy & Planning",
      "Social Media Management",
      "Analytics & Reporting",
    ],
  },
  {
    title: "Performance Marketing & Media Buying",
    icon: Target,
    motion: "shout",
    desc: "Paid campaigns that reach the right audience, optimized continuously and tracked against return on investment.",
    items: [
      "Paid Campaigns on Meta, Google & TikTok",
      "Audience Targeting",
      "Campaign Optimization",
      "ROI Tracking",
    ],
  },
  {
    title: "Branding & Creative",
    icon: PenTool,
    motion: "draw",
    desc: "A strong brand is more than a logo. It's how a business looks, communicates, and connects.",
    items: [
      "Brand Identity",
      "Logo Design",
      "Graphic Design",
      "Art Direction",
    ],
  },
  {
    title: "Website Development",
    icon: MonitorSmartphone,
    motion: "rise",
    desc: "Websites, landing pages, and online stores designed for your brand, ready for search engines, and built for mobile.",
    items: [
      "Website Design & Development",
      "Landing Pages",
      "E-Commerce Stores",
      "SEO-Ready, Mobile-Friendly Sites",
    ],
  },
  {
    title: "Content & Production",
    icon: Clapperboard,
    motion: "clap",
    desc: "We turn brand messages into engaging content and visual stories. From direction to final assets, every piece serves a purpose.",
    items: [
      "Photo & Video Production",
      "Reels & Short-Form Video",
      "Content Creation",
    ],
  },
  {
    title: "PR, Events & Advertising",
    icon: Megaphone,
    motion: "shout",
    desc: "Public relations, events, and campaigns that leave a lasting impression, from media outreach and on-ground coverage to brand activations.",
    items: [
      "Public Relations & Media Outreach",
      "Event Coverage",
      "Brand Activations",
      "Advertising Campaigns",
    ],
  },
];

export default function Services() {
  // Phones: one service open at a time (tap to switch). From md up all are open.
  const [open, setOpen] = useState(0);

  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden bg-ink border-t border-line px-6 md:px-10 py-16 md:py-32"
    >
      <div className="relative max-w-site mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:gap-8 items-end mb-10 md:mb-20">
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
            const isOpen = open === i;
            const num = String(i + 1).padStart(2, "0");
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
                {/* Phone header: tap to open/close */}
                <h3 className="md:hidden">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`svc-panel-${i}`}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center border transition-colors duration-300 ${
                        isOpen ? "border-era-green bg-era-green text-ink" : "border-line text-era-green"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-[11px] text-muted">{num}</span>
                      <span className="block font-display font-semibold uppercase tracking-tight text-lg leading-tight">
                        {s.title}
                      </span>
                    </span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-muted transition-transform duration-300 ${isOpen ? "rotate-180 text-era-green" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={`svc-panel-${i}`}
                  className={`${isOpen ? "grid animate-fade-up" : "hidden"} md:grid md:animate-none gap-5 pb-8 md:gap-6 md:py-12 lg:grid-cols-[5rem_1fr_1.1fr_auto] lg:gap-10 lg:px-4`}
                >
                  <span className="hidden lg:block font-display text-sm text-muted transition-colors duration-300 group-hover:text-era-green pt-2">
                    {num}
                  </span>

                  <div>
                    <h3 className="hidden md:block font-display font-semibold uppercase tracking-tight text-2xl md:text-3xl xl:text-4xl transition-transform duration-500 ease-out group-hover:translate-x-2">
                      {s.title}
                    </h3>
                    <p className="md:mt-4 max-w-md text-muted leading-relaxed">{s.desc}</p>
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

                  <div className="hidden md:flex order-first lg:order-none items-center justify-between lg:justify-end">
                    <span className="lg:hidden font-display text-sm text-muted">{num}</span>
                    <span className="svc-icon relative grid h-14 w-14 md:h-16 md:w-16 place-items-center border border-line text-era-green transition-colors duration-300 group-hover:border-era-green group-hover:bg-era-green group-hover:text-ink">
                      <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal as="p" className="mt-10 md:mt-12 font-display font-medium text-lg md:text-xl border-l-2 border-era-green pl-4">
          Integrated solutions. Tailored strategies. Creative execution.
        </Reveal>
      </div>
    </section>
  );
}
