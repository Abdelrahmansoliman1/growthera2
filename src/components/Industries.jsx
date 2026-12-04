import Eyebrow from "./ui/Eyebrow.jsx";
import Reveal from "./ui/Reveal.jsx";
import Swipe from "./ui/Swipe.jsx";

// From the Growth Era Company Profile 2026.
const INDUSTRIES = [
  { title: "Logistics & Shipping", desc: "Corporate branding, digital content, and campaigns." },
  { title: "Food & Beverage", desc: "Visual content, social media, and digital advertising." },
  { title: "Beauty & Personal Care", desc: "Distinctive identities and product-value content." },
  { title: "Travel, Tourism & Hospitality", desc: "Visual storytelling and digital campaigns." },
  { title: "Retail & E-Commerce", desc: "Product visibility and digital marketing." },
  { title: "Lifestyle & Consumer Brands", desc: "Cohesive experiences across every channel." },
];

// Compact band of the industries we work across.
export default function Industries() {
  return (
    <section id="industries" className="scroll-mt-20 bg-surface border-y border-line px-6 md:px-10 py-14 md:py-24">
      <div className="max-w-site mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_2fr] gap-8 lg:gap-16">
        <Reveal>
          <Eyebrow dark>Industries We Understand</Eyebrow>
          <h2 className="font-display font-semibold uppercase tracking-tight leading-[1.1] text-2xl md:text-3xl">
            Different industries.
            <br />
            <span className="text-muted">Different challenges.</span>
          </h2>
          <p className="mt-6 text-muted leading-relaxed">
            Our solutions are shaped around each brand's goals, audience, and market context.
          </p>
        </Reveal>

        <Swipe gridClass="md:grid md:grid-cols-2 xl:grid-cols-3 md:gap-px md:bg-line md:border md:border-line" itemClass="!w-[70%] sm:!w-[45%] md:!w-auto" label="Industries">
          {INDUSTRIES.map((ind, i) => (
            <Reveal
              as="li"
              key={ind.title}
              delay={(i % 3) * 90}
              className="group relative bg-ink md:bg-surface hover:bg-ink border border-line md:border-0 p-6 transition-colors duration-300"
            >
              <span
                className="absolute left-0 top-0 h-px w-0 bg-era-green transition-[width] duration-500 group-hover:w-full"
                aria-hidden="true"
              />
              <div className="font-display text-xs text-era-green mb-4">{String(i + 1).padStart(2, "0")}</div>
              <div className="font-display font-semibold text-white mb-1.5">{ind.title}</div>
              <div className="text-sm text-muted leading-relaxed">{ind.desc}</div>
            </Reveal>
          ))}
        </Swipe>
      </div>
    </section>
  );
}
