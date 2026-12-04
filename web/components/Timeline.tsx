"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TODAY, VENTURES } from "@/lib/content";
import { Contours } from "./Contours";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Timeline() {
  const pin = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null), fill = useRef<HTMLElement>(null);
  const years = [...new Set(VENTURES.map((v) => v.year))].sort();

  // desktop: pin the section and move the year track sideways as you scroll; phones get a plain vertical list
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => Math.max(1, track.current!.scrollWidth - innerWidth + 80);
      gsap.to(track.current, {
        x: () => -dist() + 1, ease: "none",
        scrollTrigger: { trigger: pin.current, pin: true, start: "top top", end: () => "+=" + dist(), scrub: true, invalidateOnRefresh: true, onUpdate: (s) => { fill.current!.style.width = s.progress * 100 + "%"; } },
      });
    });
  }, { scope: pin });

  return (
    <section className="tl" id="timeline">
      <div className="pin ripple" ref={pin}>
        <Contours seed={4} />
        <div className="hd">
          <h2 className="h2 g"><span className="s">How we</span> grew</h2>
          <p className="lede">Every venture started in 2026.</p>
        </div>
        <div className="track" ref={track}>
          {years.map((y) => (
            <div key={y} className="yr-col">
              <div className="y g">{y}</div>
              <ul>{VENTURES.filter((v) => v.year === y).map((v) => <li key={v.id}>{v.name}<span>{v.category}</span></li>)}</ul>
            </div>
          ))}
          <div className="yr-col now">
            <div className="y g">Today</div>
            <div className="nums">{TODAY.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
          </div>
        </div>
        <div className="bar"><i ref={fill} /></div>
      </div>
    </section>
  );
}
