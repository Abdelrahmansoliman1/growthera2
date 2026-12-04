import Eyebrow from "./Eyebrow.jsx";
import Reveal from "./Reveal.jsx";

// Eyebrow + large uppercase heading used at the top of each section.
export default function SectionHeading({ eyebrow, children, className = "" }) {
  return (
    <Reveal className={className}>
      <Eyebrow dark>{eyebrow}</Eyebrow>
      <h2 className="heading-wipe font-display font-semibold uppercase tracking-tight leading-[1.05] text-[2rem] sm:text-5xl lg:text-6xl">
        {children}
      </h2>
      <span className="reveal-line mt-6 block h-px w-20 bg-era-green" aria-hidden="true" />
    </Reveal>
  );
}
