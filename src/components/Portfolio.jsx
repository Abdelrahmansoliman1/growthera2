import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import SectionHeading from "./ui/SectionHeading.jsx";
import Reveal from "./ui/Reveal.jsx";
import { PROJECTS } from "../data/portfolio.js";

// One project tile: cover image with a caption that slides up on hover.
function WorkCard({ project, large, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="work-card group relative block w-full overflow-hidden bg-surface text-left"
      aria-label={`View project: ${project.title} for ${project.client}`}
    >
      <div className={large ? "aspect-[16/10] lg:aspect-[16/9]" : "aspect-[4/3]"}>
        <img
          src={project.cover}
          alt={project.coverAlt || ""}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-90" />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex items-end justify-between gap-4">
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="tracked-label text-[10px] text-era-green mb-2">
            {project.category}
            {project.year ? ` · ${project.year}` : ""}
          </div>
          <div className={`font-display font-semibold ${large ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"}`}>
            {project.title}
          </div>
          <div className="mt-1 text-sm text-muted">{project.client}</div>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center bg-era-green text-ink opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

// Full-screen project preview using the native <dialog> element
// (focus trap, Escape to close and backdrop come from the browser).
function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
    // Keep the page behind the preview from scrolling.
    document.body.classList.toggle("menu-open", Boolean(project));
    return () => document.body.classList.remove("menu-open");
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="work-dialog m-auto w-[min(1100px,calc(100vw-2rem))] max-h-[calc(100vh-2rem)] overflow-y-auto bg-ink text-white border border-line p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      aria-labelledby="work-dialog-title"
    >
      {project && (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-ink/95 px-6 py-4">
            <div className="tracked-label text-[10px] text-era-green">{project.category}</div>
            <button type="button" onClick={onClose} className="p-2 -mr-2 text-white hover:text-era-green" aria-label="Close project">
              <X size={22} />
            </button>
          </div>
          <img src={project.cover} alt={project.coverAlt || ""} className="w-full max-h-[70vh] object-cover" />
          <div className="p-6 md:p-10 grid md:grid-cols-[1fr_auto] gap-8">
            <div>
              <h3 id="work-dialog-title" className="font-display font-semibold text-3xl md:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 text-muted">
                {project.client}
                {project.year ? ` · ${project.year}` : ""}
              </p>
              {project.summary && <p className="mt-6 max-w-2xl leading-relaxed text-white/85">{project.summary}</p>}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 tracked-label text-xs text-era-green hover:text-white"
                >
                  View project <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
            {project.services?.length > 0 && (
              <ul className="flex flex-wrap md:flex-col gap-2 md:min-w-[14rem]">
                {project.services.map((s) => (
                  <li key={s} className="border border-line px-3 py-1.5 text-xs text-muted">
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {project.gallery?.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-px bg-line border-t border-line">
              {project.gallery.map((img) => (
                <img key={img.src} src={img.src} alt={img.alt || ""} loading="lazy" className="w-full h-full object-cover bg-ink" />
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

// "Our Work" section. Renders nothing until real projects are added
// to src/data/portfolio.js.
export default function Portfolio() {
  const [open, setOpen] = useState(null);
  if (PROJECTS.length === 0) return null;

  const [featured, ...rest] = PROJECTS;

  return (
    <section id="work" className="relative scroll-mt-20 bg-ink border-t border-line px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-site mx-auto">
        <SectionHeading eyebrow="Our Work" className="mb-14 md:mb-20">
          Selected <span className="text-era-green">work.</span>
        </SectionHeading>

        <Reveal>
          <WorkCard project={featured} large onOpen={setOpen} />
        </Reveal>

        {rest.length > 0 && (
          <div className="mt-5 grid md:grid-cols-2 gap-5">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 120} className={i % 2 === 1 ? "md:mt-16" : ""}>
                <WorkCard project={p} onOpen={setOpen} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
