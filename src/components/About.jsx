import Eyebrow from "./ui/Eyebrow.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import CountUp from "./ui/CountUp.jsx";
import Reveal, { trackPointer } from "./ui/Reveal.jsx";
import Swipe from "./ui/Swipe.jsx";

// Copy from the Growth Era Company Profile 2026 (pages 2–6).
const VALUES = [
  { title: "Strategic Thinking", desc: "Every decision starts with understanding the bigger picture." },
  { title: "Creative Excellence", desc: "We turn ideas into meaningful and distinctive brand experiences." },
  { title: "Collaboration", desc: "We believe the best work comes from strong partnerships." },
  { title: "Accountability", desc: "We take ownership of our work and commitments." },
  { title: "Continuous Improvement", desc: "We learn, adapt, and evolve with every opportunity." },
];

const PURPOSE = [
  {
    label: "Our Vision",
    text: "To become a trusted growth partner for ambitious brands, shaping the future of marketing through strategic thinking, creative innovation, and meaningful collaboration.",
  },
  {
    label: "Our Mission",
    text: "To empower businesses with integrated marketing and creative solutions that strengthen their presence, connect them with the right audiences, and support sustainable growth.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden bg-ink px-6 md:px-10 py-16 md:py-32">
      {/* Brand manifesto */}
      <div className="relative max-w-site mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:gap-10 items-center pb-14 md:pb-28 mb-14 md:mb-28 border-b border-line">
        <Reveal>
          <Eyebrow dark>Brand Manifesto</Eyebrow>
          <p className="font-display font-semibold uppercase tracking-tight leading-[1.05] text-[2rem] sm:text-5xl lg:text-6xl">
            Growth isn't a <span className="text-era-green">coincidence.</span>
          </p>
          <p className="mt-4 font-display text-xl md:text-2xl text-muted">It's built with purpose.</p>
          <div className="mt-6 md:mt-8 grid md:grid-cols-2 gap-6 max-w-3xl text-muted leading-relaxed">
            <p>
              Behind every growing brand is a clear vision, a strong strategy, and
              creative ideas that make a difference. At Growth Era, we bring these
              together to help brands move forward and turn opportunities into growth.
            </p>
            <p className="hidden md:block">
              Marketing should do more than create visibility. It should create
              value and move brands toward their goals.
            </p>
          </div>
        </Reveal>
        <Reveal delay={150} className="order-first lg:order-none w-32 sm:w-40 -mb-2 lg:mb-0 ml-auto lg:ml-0 lg:w-[260px] xl:w-[300px]" data-parallax="0.12" aria-hidden="true">
          <img
            src="/brand/arrow-3d.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="animate-float w-full h-auto drop-shadow-[0_0_40px_rgba(139,230,0,0.2)]"
          />
        </Reveal>
      </div>

      {/* About + 5-year counter */}
      <div className="relative max-w-site mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-20 items-start">
        <div>
          <SectionHeading eyebrow="About Us">About Growth Era</SectionHeading>
          <Reveal delay={100} className="mt-8">
            <p className="tracked-label text-xs text-era-green mb-6">Marketing that grows brands.</p>
            <p className="text-white text-lg md:text-xl leading-relaxed max-w-3xl">
              An integrated marketing and creative agency, backed by a team with 5
              years of industry experience, helping businesses build stronger brands
              and grow sustainably.
            </p>
            <div className="mt-6 hidden sm:grid sm:grid-cols-2 gap-6 max-w-3xl text-muted leading-relaxed">
              <p>
                We combine strategy, branding, advertising, content, and event
                coverage into cohesive experiences tailored to each business.
              </p>
              <p>
                From brand identities to campaigns, events, and advertising, we turn
                objectives into actionable marketing.
              </p>
            </div>
            <p className="mt-8 font-display font-medium text-white border-l-2 border-era-green pl-4 max-w-3xl">
              We don't believe in one-size-fits-all solutions. We believe in building
              what works for your brand.
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={200}
          onMouseMove={trackPointer}
          className="spotlight cut-card bg-surface border border-line p-6 md:p-10 lg:mt-24 lg:w-[300px] flex items-center gap-6 lg:block"
        >
          <div className="font-display font-semibold text-[5rem] md:text-[9rem] leading-none text-white">
            <CountUp to={5} />
            <span className="text-era-green">.</span>
          </div>
          <div className="tracked-label text-[11px] text-muted lg:mt-4 leading-relaxed">
            Years of industry experience across our team
          </div>
        </Reveal>
      </div>

      {/* Vision & mission (swipeable on phones) */}
      <div className="relative max-w-site mx-auto mt-14 md:mt-28">
        <Swipe gridClass="md:grid md:grid-cols-2 md:gap-5" label="Vision and mission">
          {PURPOSE.map((p, i) => (
            <Reveal
              as="li"
              key={p.label}
              delay={i * 120}
              onMouseMove={trackPointer}
              className="spotlight cut-card bg-surface border border-line hover:border-era-green/40 p-6 md:p-10"
            >
              <div className="tracked-label text-xs text-era-green mb-4 md:mb-5">{p.label}</div>
              <p className="font-display text-lg md:text-2xl leading-snug">{p.text}</p>
            </Reveal>
          ))}
        </Swipe>
      </div>

      {/* Core values */}
      <div className="relative max-w-site mx-auto mt-14 md:mt-28">
        <Reveal>
          <Eyebrow dark>Our Core Values</Eyebrow>
        </Reveal>
        <Swipe gridClass="md:grid md:grid-cols-2 lg:grid-cols-5 md:gap-4" label="Our core values">
          {VALUES.map((v, i) => {
            const last = i === VALUES.length - 1;
            return (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 90}
                className={`cut-card lift p-6 h-full ${
                  last
                    ? "bg-era-green text-ink md:col-span-2 lg:col-span-1"
                    : "bg-surface border border-line hover:border-era-green/60"
                }`}
              >
                <div className={`font-display text-2xl mb-6 ${last ? "text-ink" : "text-era-green"}`}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className={`font-display font-semibold mb-2 ${last ? "text-ink" : "text-white"}`}>{v.title}</div>
                <div className={`text-sm leading-relaxed ${last ? "text-ink/80" : "text-muted"}`}>{v.desc}</div>
              </Reveal>
            );
          })}
        </Swipe>
      </div>
    </section>
  );
}
