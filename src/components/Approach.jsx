import { useEffect, useState } from "react";
import SectionHeading from "./ui/SectionHeading.jsx";
import Reveal, { useInView } from "./ui/Reveal.jsx";

// Copy from the Growth Era Company Profile 2026 (page 7).
const STEPS = [
  { title: "Understand", desc: "Business, audience, market, objectives." },
  { title: "Strategize", desc: "Direction, priorities, roadmap." },
  { title: "Create & Execute", desc: "Strategy turned into compelling creative work." },
  { title: "Measure & Evolve", desc: "Evaluate performance, learn, and improve." },
];

const AUTO_ADVANCE_MS = 3200;

export default function Approach() {
  const [ref, inView] = useInView({ threshold: 0.35 });
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  // Live visibility (inView above stays true once seen), so the auto-play
  // pauses whenever the timeline is scrolled out of view.
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  // Walks through the steps while the timeline is on screen, until the
  // visitor picks a step themselves. Off for reduced-motion users.
  useEffect(() => {
    if (!inView || !onScreen || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActive((a) => (a + 1) % STEPS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [inView, onScreen, touched]);

  const select = (i) => {
    setTouched(true);
    setActive(i);
  };

  // Fill reaches the active node on phones, and runs into its column on desktop.
  const progressMobile = active / (STEPS.length - 1);
  const progress = (active + 1) / STEPS.length;

  return (
    <section
      id="approach"
      className="relative scroll-mt-20 overflow-hidden bg-ink border-t border-line px-6 md:px-10 py-16 md:py-32"
    >
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-era-green/10 blur-[120px]"
        data-parallax="0.2"
        aria-hidden="true"
      />

      <div className="relative max-w-site mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:gap-10 items-end mb-12 md:mb-20">
          <div>
            <SectionHeading eyebrow="Our Approach">
              Strategy meets <span className="text-era-green">creativity.</span>
            </SectionHeading>
            <Reveal as="p" delay={100} className="mt-8 max-w-2xl text-muted text-base md:text-lg leading-relaxed">
              Effective marketing starts with understanding the business, its
              audience, and its opportunities. We combine insight, strategy,
              creativity, and execution with a clear purpose.
            </Reveal>
          </div>
          <Reveal delay={150} className="order-first lg:order-none w-28 sm:w-36 ml-auto -mb-4 lg:mb-0 lg:ml-0 lg:w-[240px] xl:w-[280px]" data-parallax="0.1" aria-hidden="true">
            <img
              src="/brand/chart-3d.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="animate-float w-full h-auto drop-shadow-[0_0_40px_rgba(139,230,0,0.2)]"
            />
          </Reveal>
        </div>

        {/* Timeline: vertical on phones, horizontal from lg */}
        <div ref={ref} className="relative">
          {/* Track + fill */}
          <div className="absolute left-[19px] top-5 bottom-5 w-px bg-line lg:left-0 lg:right-0 lg:top-[19px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden="true">
            {/* Scaled rather than resized, so the GPU animates it without re-layout */}
            <div
              className="absolute inset-0 origin-top bg-era-green transition-transform duration-700 ease-out lg:hidden"
              style={{ transform: `scaleY(${inView ? progressMobile : 0})` }}
            />
            <div
              className="absolute inset-0 origin-left bg-era-green transition-transform duration-700 ease-out hidden lg:block"
              style={{ transform: `scaleX(${inView ? progress : 0})` }}
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => {
              const isActive = i === active;
              const done = i < active;
              return (
                <Reveal as="li" key={step.title} delay={i * 120}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    onMouseEnter={() => select(i)}
                    onFocus={() => select(i)}
                    aria-current={isActive ? "step" : undefined}
                    className="group w-full text-left flex gap-6 lg:flex-col lg:gap-8"
                  >
                    <span
                      className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border font-display text-sm transition-[background-color,border-color,color,transform] duration-500 ${
                        isActive
                          ? "bg-era-green border-era-green text-ink scale-110"
                          : done
                            ? "bg-ink border-era-green text-era-green"
                            : "bg-ink border-line text-muted group-hover:border-era-green/60"
                      }`}
                    >
                      {/* Glow fades in (cheap) instead of animating the shadow itself */}
                      <span
                        className={`pointer-events-none absolute inset-0 rounded-full shadow-[0_0_30px_rgba(139,230,0,0.45)] transition-opacity duration-500 ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                        aria-hidden="true"
                      />
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="block pt-1.5 lg:pt-0">
                      <span
                        className={`block font-display font-semibold text-xl md:text-2xl transition-colors duration-300 ${
                          isActive ? "text-white" : "text-white/60 group-hover:text-white"
                        }`}
                      >
                        {step.title}
                      </span>
                      <span
                        className={`mt-2 block text-sm md:text-base leading-relaxed transition-colors duration-300 ${
                          isActive ? "text-muted" : "text-muted/80"
                        }`}
                      >
                        {step.desc}
                      </span>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal
          as="p"
          className="mt-12 md:mt-20 font-display font-medium text-lg md:text-xl border-l-2 border-era-green pl-4"
        >
          Every action has a purpose. Every idea starts with a reason.
        </Reveal>
      </div>
    </section>
  );
}
