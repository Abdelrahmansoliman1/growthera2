import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from "react";

// On phones (< md): a horizontal, swipeable row of cards with snap points and
// dot indicators. From md up it is a normal grid (pass grid classes via
// `gridClass`). `as` sets the list element (ul/ol); children should be <li>s.
// The card currently snapped into view gets data-current="true".
export default function Swipe({ as: Tag = "ul", gridClass = "", itemClass = "", label, children }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  // Track which card is snapped into view, for the dots.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const first = el.firstElementChild;
      if (!first) return;
      const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0);
      setActive(Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  const goTo = (i) => {
    const el = ref.current;
    const item = el?.children[i];
    if (item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft - 24, behavior: "smooth" });
  };

  return (
    <div>
      <Tag
        ref={ref}
        aria-label={label}
        className={`swipe flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 -mx-6 px-6 pb-2 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:snap-none ${gridClass}`}
      >
        {Children.map(children, (child, i) =>
          isValidElement(child)
            ? cloneElement(child, {
                className: `snap-start shrink-0 w-[80%] sm:w-[60%] md:w-auto ${itemClass} ${child.props.className || ""}`,
                // The card snapped into view; sections can style it on phones.
                "data-current": i === active ? "true" : undefined,
              })
            : child
        )}
      </Tag>
      {count > 1 && (
        <div className="mt-5 flex justify-center gap-2 md:hidden" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-era-green" : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
