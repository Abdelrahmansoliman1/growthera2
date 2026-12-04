import SectionHeading from "./ui/SectionHeading.jsx";
import Reveal from "./ui/Reveal.jsx";

// Original client logos from the Growth Era Company Profile 2026 (page 16),
// shown unaltered on light tiles as in the profile. Width/height are the
// files' real pixel sizes so the browser reserves the right space.
const CLIENTS = [
  { file: "al-fath", name: "Al Fath", w: 364, h: 88 },
  { file: "grl", name: "GRL", w: 300, h: 138 },
  { file: "olympia", name: "Olympia", w: 369, h: 90 },
  { file: "portway-shipping", name: "Portway Shipping", w: 367, h: 128 },
  { file: "wcsl", name: "WCSL", w: 340, h: 97 },
  { file: "not-trip", name: "Not Trip", w: 309, h: 125 },
  { file: "novara-hotel-dahab", name: "Novara Hotel Dahab", w: 321, h: 103 },
  { file: "elite-lounge", name: "Elite Lounge", w: 366, h: 69 },
  { file: "yuki-sushi-house", name: "Yuki Sushi House", w: 269, h: 122 },
  { file: "gs", name: "GS", w: 209, h: 159 },
  { file: "client-arabic-1", name: "Client", w: 191, h: 175 }, // TODO: real brand name
  { file: "client-arabic-2", name: "Client", w: 210, h: 156 }, // TODO: real brand name
  { file: "soul-and-more", name: "Soul & More", w: 309, h: 106 },
  { file: "vie", name: "Vie", w: 165, h: 115 },
  { file: "natavis", name: "Natavis", w: 338, h: 98 },
  { file: "timber-touch", name: "Timber Touch", w: 222, h: 201 },
];

const altFor = (c) => (c.name === "Client" ? "Client logo" : `${c.name} logo`);

// Each row is rendered twice inside the track so the loop is seamless; the
// copy is hidden from screen readers. Tap/hover pauses the movement.
function LogoRows() {
  const rows = [CLIENTS.slice(0, 8), CLIENTS.slice(8)];
  return (
    <div className="logo-rows md:hidden -mx-6 flex flex-col gap-3 overflow-hidden" role="list" aria-label="Client logos">
      {rows.map((row, r) => (
        <div key={r} className="marquee">
          <div className={`marquee-track flex w-max ${r === 1 ? "marquee-reverse" : ""}`}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1 ? "true" : undefined}>
                {row.map((c) => (
                  <div
                    key={c.file}
                    role={copy === 0 ? "listitem" : undefined}
                    className="relative h-20 w-32 shrink-0 bg-[#F2F2F2]"
                  >
                    <img
                      src={`/clients/${c.file}.webp`}
                      alt={copy === 0 ? altFor(c) : ""}
                      width={c.w}
                      height={c.h}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 m-auto max-h-[60%] max-w-[78%] w-auto h-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Clients() {
  return (
    <section id="clients" className="relative scroll-mt-20 bg-ink border-t border-line px-6 md:px-10 py-16 md:py-32">
      <div className="max-w-site mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:gap-8 items-end mb-10 md:mb-20">
          <SectionHeading eyebrow="Our Clients">
            Brands we've <span className="text-era-green">grown with.</span>
          </SectionHeading>
          <Reveal as="p" delay={100} className="max-w-sm text-muted leading-relaxed lg:text-right">
            Every brand has a different story, challenge, and ambition.
          </Reveal>
        </div>

        {/* Phones: two rows of logos drifting in opposite directions */}
        <LogoRows />

        {/* Tablet and desktop: grid */}
        <ul className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {CLIENTS.map((c, i) => (
            <Reveal
              as="li"
              key={c.file}
              delay={(i % 4) * 70}
              className="client-tile group relative block aspect-[3/2] overflow-hidden bg-[#F2F2F2] hover:bg-white"
            >
              <img
                src={`/clients/${c.file}.webp`}
                alt={altFor(c)}
                width={c.w}
                height={c.h}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 m-auto max-h-[60%] max-w-[78%] w-auto h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-era-green transition-transform duration-500 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </Reveal>
          ))}
        </ul>

        <Reveal as="p" className="mt-10 md:mt-12 font-display font-medium text-lg md:text-xl border-l-2 border-era-green pl-4">
          Different businesses. Shared ambition. Meaningful collaboration.
        </Reveal>
      </div>
    </section>
  );
}
