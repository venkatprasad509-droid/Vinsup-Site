import { useEffect, useRef, useState } from "react";

/*
 * Animated number that never shows a wrong value.
 * - First render shows the real number (crawlers, slow phones and
 *   screenshots never see "0+").
 * - If the counter is off-screen when the page loads, it quietly resets
 *   to 0 (the visitor can't see it) and counts up when scrolled into view.
 * - If it's already on screen, it simply stays at the final value.
 * - Fixed-width digits so the layout doesn't jump while counting.
 */
export default function Counter({
  end = 100,
  duration = 1500,
  prefix = "",
  suffix = "",
  startOnView = true,
}) {
  const [value, setValue] = useState(end);
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || !startOnView || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight && rect.bottom > 0;
    if (onScreen) return;

    setValue(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const startTime = performance.now();
        const ease = (t) => 1 - Math.pow(1 - t, 3);
        const step = (now) => {
          const p = Math.min((now - startTime) / duration, 1);
          setValue(Math.round(end * ease(p)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [duration, end, startOnView]);

  return (
    <span
      ref={elRef}
      style={{
        fontVariantNumeric: "tabular-nums",
        display: "inline-block",
        minWidth: `${String(end).length + prefix.length + suffix.length}ch`,
      }}
    >
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
