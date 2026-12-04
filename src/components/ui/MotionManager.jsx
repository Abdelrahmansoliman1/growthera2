import { useEffect } from "react";

// Site-wide motion helpers, mounted once in App:
//
// 1. Pauses looping animations (floating art, drifting glows, marquee)
//    while they are off screen, so they don't use battery for nothing.
// 2. Subtle scroll parallax: any element with data-parallax="0.1" drifts
//    by that fraction of its distance from the middle of the screen.
//    Uses the CSS `translate` property so it combines with other transforms.
//    Skipped for visitors who prefer reduced motion, and on phones and touch
//    screens: there the page scrolls on a separate thread, so scroll-linked
//    movement lags behind the finger and makes scrolling feel jerky.
const LOOPING = ".animate-float, .animate-glow, .marquee-track";

export default function MotionManager() {
  useEffect(() => {
    // --- 1. Pause off-screen loops ---
    let pauseObserver;
    if ("IntersectionObserver" in window) {
      pauseObserver = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.target.classList.toggle("anim-paused", !e.isIntersecting)),
        { rootMargin: "100px 0px" }
      );
      document.querySelectorAll(LOOPING).forEach((el) => pauseObserver.observe(el));
    }

    // --- 2. Scroll parallax ---
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse), (max-width: 767px)");
    let frame = 0;
    const items = [...document.querySelectorAll("[data-parallax]")];

    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      for (const el of items) {
        const r = el.getBoundingClientRect();
        // Only move elements that are on (or near) the screen.
        if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
        const speed = parseFloat(el.dataset.parallax) || 0;
        const offset = (r.top + r.height / 2 - mid) * -speed;
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const start = () => {
      if (reduce.matches || touch.matches || items.length === 0) {
        items.forEach((el) => (el.style.translate = ""));
        return;
      }
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    const onPreferenceChange = () => {
      stop();
      start();
    };

    start();
    reduce.addEventListener("change", onPreferenceChange);
    touch.addEventListener("change", onPreferenceChange);

    return () => {
      pauseObserver?.disconnect();
      stop();
      reduce.removeEventListener("change", onPreferenceChange);
      touch.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return null;
}
