import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Send, CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading.jsx";
import Reveal from "./ui/Reveal.jsx";
import WhatsAppIcon from "./ui/WhatsAppIcon.jsx";
import { SOCIAL_LINKS } from "../data/social.js";

const CONTACT_ENDPOINT = "/api/contact";
const TURNSTILE_SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
// Falls back to Cloudflare's always-pass test key when no real key is configured.
const TURNSTILE_SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";

// Official contact details (Company Profile 2026, page 18).
export const CONTACT_DETAILS = [
  { icon: Mail, label: "Email", value: "info@Growtheraeg.com", href: "mailto:info@growtheraeg.com" },
  { icon: Phone, label: "Phone", value: "+20 1555419209", href: "tel:+201555419209", ltr: true },
  { icon: WhatsAppIcon, label: "WhatsApp", value: "+20 1555419209", href: "https://wa.me/201555419209", ltr: true },
];

const EMPTY_FORM = { name: "", email: "", phone: "", message: "", company: "" };

// Same rules as the server (lib/contact.js), so visitors see problems before sending.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

function validate(form) {
  const errors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const phone = form.phone.trim();
  const message = form.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Please keep your name under 100 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > 200 || !EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";

  if (!phone) errors.phone = "Please enter your phone number.";
  else if (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number (at least 7 digits).";

  if (!message) errors.message = "Please tell us a little about your project.";
  else if (message.length > 5000) errors.message = "Please keep your message under 5,000 characters.";

  return errors;
}

let turnstileLoader;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!turnstileLoader) {
    turnstileLoader = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = TURNSTILE_SCRIPT;
      script.async = true;
      script.onload = () => resolve(window.turnstile);
      script.onerror = () => {
        turnstileLoader = null;
        reject(new Error("Failed to load Turnstile"));
      };
      document.head.appendChild(script);
    });
  }
  return turnstileLoader;
}

// Labelled input with an error message linked for screen readers.
function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="tracked-label text-[11px] text-muted mb-2 block">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle size={13} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (hasError) =>
  `w-full bg-ink border ${
    hasError ? "border-red-400/70" : "border-line hover:border-white/25"
  } focus:border-era-green focus:outline-none focus:ring-1 focus:ring-era-green/40 text-white placeholder-neutral-500 px-4 py-3.5 text-sm transition-colors duration-200 disabled:opacity-60`;

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef(null);
  const widgetIdRef = useRef(null);
  const formRef = useRef(null);

  const showForm = status !== "success";
  const errors = validate(form);
  const visibleError = (field) => (touched[field] ? errors[field] : undefined);

  useEffect(() => {
    if (!showForm) return;
    let cancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !turnstileRef.current) return;
        widgetIdRef.current = turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          // "flexible" needs at least 300px; very small phones get the compact widget.
          size: turnstileRef.current.offsetWidth >= 300 ? "flexible" : "compact",
          callback: (token) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(""),
          "error-callback": () => setTurnstileToken(""),
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (widgetIdRef.current != null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
      }
      widgetIdRef.current = null;
      setTurnstileToken("");
    };
  }, [showForm]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const touch = (field) => () => setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Show every problem at once and move focus to the first one.
    if (Object.keys(errors).length > 0) {
      setTouched({ name: true, email: true, phone: true, message: true });
      const first = ["name", "email", "phone", "message"].find((f) => errors[f]);
      formRef.current?.querySelector(`#contact-${first}`)?.focus();
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...form, turnstileToken }),
      });

      if (res.ok) {
        setStatus("success");
        setForm(EMPTY_FORM);
        setTouched({});
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }

    // Tokens are single-use; get a fresh one for any retry.
    if (widgetIdRef.current != null && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
    setTurnstileToken("");
  };

  const submitting = status === "submitting";

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-ink border-t border-line px-6 md:px-10 py-16 md:py-32"
    >
      <div
        className="animate-glow pointer-events-none absolute -left-32 bottom-0 h-[300px] w-[300px] rounded-full bg-era-green/15 blur-[100px] md:h-[520px] md:w-[520px] md:blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative max-w-site mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
        <div className="relative">
          <SectionHeading eyebrow="Contact">
            Let's grow
            <br />
            <span className="text-era-green">together.</span>
          </SectionHeading>

          <Reveal delay={100} className="mt-8">
            <p className="font-display font-medium text-xl md:text-2xl">
              Every great partnership starts with a conversation.
            </p>
            <p className="mt-4 max-w-md text-muted leading-relaxed">
              Building a brand, launching a campaign, or planning an event? Let's
              explore it together. Let's turn your next idea into your next
              opportunity.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-3 max-w-md">
            {CONTACT_DETAILS.map((d, i) => {
              const Icon = d.icon;
              return (
                <Reveal as="li" key={d.label} delay={150 + i * 90}>
                  <a
                    href={d.href}
                    {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 border border-line bg-surface/60 p-4 transition-colors duration-300 hover:border-era-green/60"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center border border-line text-era-green transition-colors duration-300 group-hover:bg-era-green group-hover:text-ink group-hover:border-era-green">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="tracked-label block text-[11px] text-muted">{d.label}</span>
                      <span className="block truncate text-white" dir={d.ltr ? "ltr" : undefined}>
                        {d.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-muted transition-all duration-300 group-hover:text-era-green group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={420} className="mt-8 flex items-center gap-4">
            <span className="tracked-label text-[11px] text-muted">Follow us</span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            <ul className="flex gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Growth Era on ${label}`}
                    className="grid h-11 w-11 place-items-center border border-line text-era-green transition-all duration-300 hover:-translate-y-0.5 hover:border-era-green hover:bg-era-green hover:text-ink"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200} className="hidden xl:block pointer-events-none absolute right-0 bottom-0 w-[180px]" data-parallax="0.1" aria-hidden="true">
            <img
              src="/brand/arrows-3d.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="animate-float w-full h-auto drop-shadow-[0_0_40px_rgba(139,230,0,0.2)]"
            />
          </Reveal>
        </div>

        <Reveal delay={150} className="cut-card self-start min-w-0 border border-line bg-surface p-5 sm:p-8 md:p-10">
          {status === "success" ? (
            <div className="animate-fade-up flex flex-col items-start gap-4 py-8" role="status">
              <span className="grid h-14 w-14 place-items-center bg-era-green/10 text-era-green">
                <CheckCircle2 size={30} aria-hidden="true" />
              </span>
              <p className="font-display font-semibold text-2xl">Message sent.</p>
              <p className="text-muted">Thanks for reaching out. We'll be in touch shortly.</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-2 tracked-label text-[11px] text-era-green hover:text-white transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div>
                <p className="font-display font-semibold text-xl">Tell us about your project</p>
                <p className="mt-1 text-sm text-muted">All fields are required.</p>
              </div>

              {/* Honeypot: hidden from people, bots fill it in */}
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={update("company")}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid sm:grid-cols-2 gap-5">
                <Field id="contact-name" label="Name" error={visibleError("name")}>
                  <input
                    id="contact-name"
                    required
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    value={form.name}
                    onChange={update("name")}
                    onBlur={touch("name")}
                    aria-invalid={Boolean(visibleError("name"))}
                    aria-describedby={visibleError("name") ? "contact-name-error" : undefined}
                    className={inputClass(visibleError("name"))}
                    placeholder="Your name"
                    disabled={submitting}
                  />
                </Field>
                <Field id="contact-email" label="Email" error={visibleError("email")}>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    maxLength={200}
                    value={form.email}
                    onChange={update("email")}
                    onBlur={touch("email")}
                    aria-invalid={Boolean(visibleError("email"))}
                    aria-describedby={visibleError("email") ? "contact-email-error" : undefined}
                    className={inputClass(visibleError("email"))}
                    placeholder="you@brand.com"
                    disabled={submitting}
                  />
                </Field>
              </div>

              <Field id="contact-phone" label="Phone Number" error={visibleError("phone")}>
                <input
                  id="contact-phone"
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="\+?[0-9\s\-\(\)]{7,20}"
                  maxLength={20}
                  dir="ltr"
                  value={form.phone}
                  onChange={update("phone")}
                  onBlur={touch("phone")}
                  aria-invalid={Boolean(visibleError("phone"))}
                  aria-describedby={visibleError("phone") ? "contact-phone-error" : undefined}
                  className={inputClass(visibleError("phone"))}
                  placeholder="Your phone number"
                  disabled={submitting}
                />
              </Field>

              <Field id="contact-message" label="Message" error={visibleError("message")}>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  name="message"
                  maxLength={5000}
                  value={form.message}
                  onChange={update("message")}
                  onBlur={touch("message")}
                  aria-invalid={Boolean(visibleError("message"))}
                  aria-describedby={visibleError("message") ? "contact-message-error" : undefined}
                  className={`${inputClass(visibleError("message"))} resize-none`}
                  placeholder="What are you looking to grow?"
                  disabled={submitting}
                />
              </Field>

              <div ref={turnstileRef} className="min-h-[65px]" />

              <div aria-live="polite">
                {status === "error" && (
                  <div className="flex items-start gap-2 border border-red-400/30 bg-red-400/5 p-3 text-sm text-red-300">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Something went wrong. Please try again, or email us directly at{" "}
                      <a href="mailto:info@growtheraeg.com" className="underline hover:text-white">
                        info@Growtheraeg.com
                      </a>
                      .
                    </span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting || !turnstileToken}
                className="btn-sweep group cut tracked-label text-xs inline-flex items-center justify-center gap-2 bg-era-green text-ink px-6 py-4 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:before:hidden"
              >
                {submitting ? (
                  <>
                    <span className="relative">Sending</span>
                    <Loader2 size={14} strokeWidth={2.5} className="relative animate-spin" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span className="relative">Send Message</span>
                    <Send
                      size={14}
                      strokeWidth={2.5}
                      className="relative transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
              {!turnstileToken && !submitting && (
                <p className="-mt-2 text-xs text-muted">Complete the security check above to send.</p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
