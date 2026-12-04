import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import PrimaryButton from "./ui/PrimaryButton.jsx";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#clients" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Solid, blurred background once the page scrolls past the very top.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlights the nav link for whichever section sits at the middle of the
  // screen. Worked out on every scroll from all sections on the page, so
  // sections without a nav link (hero, Industries, Portfolio) clear the
  // highlight instead of leaving the previous link stuck on.
  useEffect(() => {
    const navHrefs = new Set(NAV_LINKS.map((l) => l.href));
    let current = null;
    let frame = 0;

    // syncUrl is false on the first run so a shared link like /#contact
    // isn't overwritten before the browser has scrolled to it.
    const update = (syncUrl = true) => {
      frame = 0;
      const mid = window.innerHeight / 2;
      const section = [...document.querySelectorAll("section[id]")].find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      const id = section ? section.id : "home";
      if (id === current) return;
      current = id;

      const href = `#${id}`;
      setActive(navHrefs.has(href) ? href : "");
      if (!syncUrl) return;
      // Keep the URL in step: no hash on the hero, the section's hash elsewhere.
      const url = id === "home" ? window.location.pathname + window.location.search : href;
      window.history.replaceState(null, "", url);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => update());
    };

    // The page is rendered by JavaScript, so the browser's own jump to a
    // shared link like /#clients happens too early. Do it once here instead.
    if (window.location.hash.length > 1) {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: "instant" });
    }

    update(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Mobile menu: lock page scroll, close on Escape, close if resized to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add("menu-open");
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled && !menuOpen
          ? "bg-ink/90 backdrop-blur-md border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className={`relative z-10 max-w-site mx-auto px-6 md:px-10 h-20 flex items-center justify-between ${menuOpen ? "bg-ink" : ""}`}>
        <a href="#home" onClick={close} className="animate-logo-in shrink-0 py-1.5" aria-label="Growth Era — back to top">
          <img
            src="/brand/logo-wordmark.webp"
            alt="Growth Era"
            width="403"
            height="121"
            className="h-9 md:h-10 w-auto"
          />
        </a>

        <nav className="hidden xl:flex items-center gap-8" aria-label="Main">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`nav-link tracked-label text-[11px] animate-fade-up transition-colors duration-200 ${
                active === l.href ? "text-white is-active" : "text-muted hover:text-white"
              }`}
              style={{ animationDelay: `${150 + i * 60}ms` }}
            >
              {l.label}
            </a>
          ))}
          <div className="animate-fade-up" style={{ animationDelay: "550ms" }}>
            <PrimaryButton href="#contact">Let's Grow Together</PrimaryButton>
          </div>
        </nav>

        <button
          type="button"
          className="xl:hidden -mr-2 p-2 text-white"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Full-screen mobile menu */}
      <div
        id="mobile-menu"
        className={`xl:hidden fixed inset-0 bg-ink transition-[opacity,visibility] duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-era-green/10 blur-[90px]" />
        <nav
          className="relative h-full overflow-y-auto overscroll-contain flex flex-col px-6 md:px-10 pt-24 pb-10 [@media(max-height:640px)]:pt-20"
          aria-label="Mobile"
        >
          <ul className="mt-auto flex flex-col gap-2 [@media(max-height:640px)]:gap-0">
            {NAV_LINKS.map((l, i) => (
              <li
                key={l.href}
                className={`transition-[opacity,transform] duration-500 ease-out ${
                  menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: menuOpen ? `${80 + i * 50}ms` : "0ms" }}
              >
                <a
                  href={l.href}
                  onClick={close}
                  tabIndex={menuOpen ? 0 : -1}
                  className={`group flex items-baseline gap-4 py-2 font-display font-medium text-4xl sm:text-5xl [@media(max-height:640px)]:text-2xl [@media(max-height:640px)]:py-1.5 transition-colors ${
                    active === l.href ? "text-era-green" : "text-white hover:text-era-green"
                  }`}
                >
                  <span className="tracked-label w-6 shrink-0 text-[11px] text-muted">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div
            className={`mt-10 mb-auto [@media(max-height:640px)]:mt-6 transition-[opacity,transform] duration-500 ease-out ${
              menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: menuOpen ? "420ms" : "0ms" }}
          >
            <PrimaryButton href="#contact" onClick={close} tabIndex={menuOpen ? 0 : -1}>
              Let's Grow Together
            </PrimaryButton>
            <a
              href="mailto:info@Growtheraeg.com"
              tabIndex={menuOpen ? 0 : -1}
              className="mt-6 block text-sm text-muted hover:text-white transition-colors"
            >
              info@Growtheraeg.com
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
