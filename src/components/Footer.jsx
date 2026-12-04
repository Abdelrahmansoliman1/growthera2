import { ArrowUpRight, MapPin } from "lucide-react";
import { NAV_LINKS } from "./Header.jsx";
import { SERVICES } from "./Services.jsx";
import { CONTACT_DETAILS } from "./Contact.jsx";
import { SOCIAL_LINKS } from "../data/social.js";

// Office address; the link opens a Google Maps search for it.
const ADDRESS = "25 El-Eqbal Street, Laurent, El Raml, Alexandria, Egypt";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const linkClass =
  "group inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-white";

function FooterLink({ href, children, external, ltr }) {
  return (
    <a
      href={href}
      className={linkClass}
      dir={ltr ? "ltr" : undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="relative">
        {children}
        <span
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-era-green transition-transform duration-300 group-hover:scale-x-100"
          aria-hidden="true"
        />
      </span>
      {external && <ArrowUpRight size={13} className="opacity-60" aria-hidden="true" />}
    </a>
  );
}

// Round icon links to the official social profiles.
export function SocialIcons({ className = "" }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Growth Era on ${label}`}
            className="grid h-11 w-11 place-items-center border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-era-green hover:bg-era-green hover:text-ink"
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Column({ title, className = "", children }) {
  return (
    <div className={className}>
      <h2 className="tracked-label text-[11px] text-white mb-5">{title}</h2>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink border-t border-line px-6 md:px-10 pt-14 md:pt-20 pb-8">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-era-green/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-site mx-auto">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:gap-12">
          <div className="col-span-2 lg:col-span-1 max-w-xs">
            <a href="#home" aria-label="Growth Era — back to top" className="inline-block">
              <img
                src="/brand/logo-wordmark.webp"
                alt="Growth Era"
                width="403"
                height="121"
                loading="lazy"
                className="h-11 w-auto"
              />
            </a>
            <p className="mt-6 font-display font-medium text-white">Marketing That Grows Brands.</p>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              An integrated marketing and creative agency helping businesses build
              stronger brands and grow sustainably.
            </p>
            <SocialIcons className="mt-6" />
          </div>

          <Column title="Explore">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
          </Column>

          <Column title="Services">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <FooterLink href="#services">{s.title}</FooterLink>
              </li>
            ))}
          </Column>

          <Column title="Contact" className="col-span-2 sm:col-span-1">
            {CONTACT_DETAILS.map(({ icon: Icon, ...d }) => (
              <li key={d.label} className="flex items-center gap-3">
                <Icon size={15} className="shrink-0 text-era-green" aria-hidden="true" />
                <FooterLink href={d.href} external={d.href.startsWith("http")} ltr={d.ltr}>
                  <span className="sr-only">{d.label}: </span>
                  {d.value}
                </FooterLink>
              </li>
            ))}
            <li className="flex items-start gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-era-green" aria-hidden="true" />
              <address className="not-italic">
                <FooterLink href={MAPS_URL} external>
                  <span className="sr-only">Address: </span>
                  25 El-Eqbal Street,
                  <br />
                  Laurent, El Raml,
                  <br />
                  Alexandria, Egypt
                </FooterLink>
              </address>
            </li>
          </Column>
        </div>

        <div className="mt-12 md:mt-16 flex flex-col-reverse gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">© {year} Growth Era. All rights reserved.</p>
          <a href="#home" className="tracked-label inline-block py-3 text-[11px] text-muted hover:text-era-green transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
