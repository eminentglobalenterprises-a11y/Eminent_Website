"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Small scroll effects shared by every page; each one only runs when its elements are on the page.
export function PageFx() {
  const path = usePathname();
  useEffect(() => {
    const offs: (() => void)[] = [];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // once seen: founders' signature draws, chart bars grow, founder cards slide up (phones)
    const once = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add(e.target.id === "word" ? "play" : "in"); once.unobserve(e.target); }
    }), { threshold: 0.3 });
    document.querySelectorAll("#word, .vp-chart, .fc").forEach((el) => once.observe(el));
    offs.push(() => once.disconnect());

    // touch screens have no hover, so cards, rows and years light up as they pass the middle of the screen
    if (matchMedia("(hover:none)").matches) {
      const mid = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)), { rootMargin: "-42% 0px -42% 0px" });
      document.querySelectorAll(".v, .row, .yr-col").forEach((el) => mid.observe(el));
      offs.push(() => mid.disconnect());
    }

    // founders' word marquee runs faster while the page scrolls, then eases back to its own pace
    const an = [...document.querySelectorAll(".mq span")].flatMap((e) => e.getAnimations());
    if (!reduce && an.length) {
      let y = scrollY, v = 0, raf = 0;
      const f = () => { v += (Math.abs(scrollY - y) - v) * 0.1; y = scrollY; an.forEach((a) => (a.playbackRate = 1 + Math.min(v * 0.3, 10))); raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
      offs.push(() => cancelAnimationFrame(raf));
    }
    return () => offs.forEach((o) => o());
  }, [path]);
  return null;
}
