import { ArrowDown } from "lucide-react";
import Eyebrow from "./ui/Eyebrow.jsx";
import PrimaryButton from "./ui/PrimaryButton.jsx";
import GhostButton from "./ui/GhostButton.jsx";

const LINES = [
  { text: "We don't just", accent: false },
  { text: "market brands.", accent: false },
  { text: "We help them", accent: true },
  { text: "grow.", accent: true },
];

// Pointer position for the glow (px) and the 3D G parallax (-1 to 1).
function handlePointer(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  el.style.setProperty("--px", ((x / rect.width) * 2 - 1).toFixed(3));
  el.style.setProperty("--py", ((y / rect.height) * 2 - 1).toFixed(3));
}

export default function Hero() {
  return (
    <section
      id="home"
      onMouseMove={handlePointer}
      className="relative overflow-hidden bg-ink text-white px-6 md:px-10 pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-28 lg:pb-20 min-h-[100svh] flex flex-col justify-center"
    >
      {/* Background: grid lines, drifting green glow, glow that follows the pointer */}
      <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div
        className="animate-glow absolute -right-24 top-1/4 h-[260px] w-[260px] bg-era-green/15 blur-[80px] lg:right-[8%] lg:top-1/4 lg:h-[520px] lg:w-[520px] lg:bg-era-green/20 lg:blur-[130px] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div className="hero-pointer absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="relative w-full max-w-site mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-4 sm:gap-8 lg:gap-10">
        {/* 3D G — background on phones/tablets, its own column on desktop */}
        <div
          className="hero-art pointer-events-none relative justify-self-center w-[58vw] max-w-[300px] sm:max-w-[340px] lg:order-2 lg:w-full lg:max-w-[520px] lg:justify-self-end"
          aria-hidden="true"
        >
          <div className="animate-logo-in" style={{ animationDelay: "200ms" }}>
            <img
              src="/brand/hero-g-820.webp"
              srcSet="/brand/hero-g-480.webp 480w, /brand/hero-g-820.webp 820w"
              sizes="(min-width: 1024px) 520px, 80vw"
              width="820"
              height="916"
              alt=""
              fetchpriority="high"
              className="animate-float w-full h-auto drop-shadow-[0_0_50px_rgba(139,230,0,0.25)]"
            />
          </div>
        </div>

        <div className="relative lg:order-1">
          <div className="animate-fade-up" style={{ animationDelay: "100ms" }}>
            <Eyebrow dark>Integrated Marketing &amp; Creative Agency</Eyebrow>
          </div>

          <h1 className="font-display font-semibold uppercase tracking-tight leading-[1.02] text-[2.5rem] sm:text-6xl lg:text-[4.25rem] xl:text-[5rem]">
            {LINES.map((line, i) => (
              <span key={line.text} className="line-mask">
                <span
                  className={line.accent ? "text-era-green" : undefined}
                  style={{ animationDelay: `${250 + i * 110}ms` }}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          <div
            className="animate-draw-line mt-8 h-px w-24 bg-era-green"
            style={{ animationDelay: "750ms" }}
            aria-hidden="true"
          />

          <p
            className="mt-6 max-w-xl text-muted text-base md:text-lg leading-relaxed animate-fade-up"
            style={{ animationDelay: "800ms" }}
          >
            An integrated marketing and creative agency helping businesses build
            stronger brands and grow sustainably.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "950ms" }}>
            <PrimaryButton href="#services">Explore Our Services</PrimaryButton>
            <GhostButton href="#contact">Let's Work Together</GhostButton>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-neutral-500 hover:text-era-green transition-colors animate-fade-up"
        style={{ animationDelay: "1300ms" }}
        aria-label="Scroll to About"
      >
        <span className="tracked-label text-[11px]">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}
