import { useEffect, useState } from "react";
import { useInView } from "./Reveal.jsx";

// Counts up from 0 to `to` once it scrolls into view.
// Shows the final number straight away for reduced-motion users.
export default function CountUp({ to, duration = 1600 }) {
  const [ref, inView] = useInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return (
    <span ref={ref} aria-label={String(to)}>
      <span aria-hidden="true">{value}</span>
    </span>
  );
}
