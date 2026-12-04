import SectionHeading from "./ui/SectionHeading.jsx";
import Reveal from "./ui/Reveal.jsx";
import Swipe from "./ui/Swipe.jsx";

// From the Growth Era Company Profile 2026 (page 17).
const REASONS = [
  { title: "Strategy Before Execution", desc: "Your goals first, then the right direction." },
  { title: "Creativity With Purpose", desc: "Ideas that communicate clearly and serve an objective." },
  { title: "Integrated Solutions", desc: "Strategy, branding, content, and production, together." },
  { title: "Tailored to Your Business", desc: "Solutions shaped around your specific needs." },
  { title: "Collaborative by Nature", desc: "Clear communication and productive partnerships." },
  { title: "Focused on Continuous Improvement", desc: "Learning from every project to get better." },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative scroll-mt-20 overflow-clip bg-ink border-t border-line px-6 md:px-10 py-16 md:py-32"
    >
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[460px] w-[460px] rounded-full bg-era-green/10 blur-[130px]"
        data-parallax="0.2"
        aria-hidden="true"
      />

      <div className="relative max-w-site mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-20">
        {/* Heading stays in view while the reasons scroll past (desktop) */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="Why Growth Era?">
            More than marketing.
            <br />
            <span className="text-era-green">A partner in growth.</span>
          </SectionHeading>
          <Reveal as="p" delay={100} className="hidden md:block mt-10 font-display font-medium text-lg md:text-xl border-l-2 border-era-green pl-4 max-w-sm">
            Your vision. Our expertise. A shared ambition to grow.
          </Reveal>
        </div>

        <Swipe as="ol" gridClass="md:block md:border-t md:border-line" label="Why Growth Era">
          {REASONS.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={60}
              className="why-row group relative cut-card md:[clip-path:none] bg-surface md:bg-transparent border border-line md:border-0 md:border-b p-6 md:p-0"
            >
              <div className="flex flex-col md:flex-row gap-4 md:gap-10 md:py-10 transition-transform duration-500 ease-out group-hover:translate-x-2">
                <span className="flex items-center gap-4 md:items-start">
                  <span className="num-roll font-display font-semibold text-5xl md:text-6xl leading-none" aria-hidden="true">
                    <span className="num-outline">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  {/* Phones: thin line beside the number that fills green on the current card */}
                  <span className="why-line md:hidden relative h-0.5 flex-1 bg-line overflow-hidden" aria-hidden="true">
                    <span className="absolute inset-0 origin-left scale-x-0 bg-era-green transition-transform duration-700 ease-out" />
                  </span>
                </span>
                <div className="md:pt-1">
                  <h3 className="font-display font-semibold text-xl md:text-2xl">{r.title}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{r.desc}</p>
                </div>
              </div>
              <span
                className="why-bar absolute left-0 bottom-[-1px] h-px w-full origin-left scale-x-0 bg-era-green transition-transform duration-700 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </Reveal>
          ))}
        </Swipe>
        <Reveal as="p" className="md:hidden font-display font-medium text-lg border-l-2 border-era-green pl-4">
          Your vision. Our expertise. A shared ambition to grow.
        </Reveal>
      </div>
    </section>
  );
}
