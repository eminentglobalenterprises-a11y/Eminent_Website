"use client";
import { useState } from "react";
import { FOUNDERS } from "@/lib/content";
import { E_PATH } from "./Icon";
import { Contours } from "./Contours";

const ROT = [-12, -4, 4, 12], OFF = [-255, -85, 85, 255];

// desktop: fanned cards, the picked one straightens and its details show below; phones: a stack of cards with details inside
export function Founders() {
  const [cur, setCur] = useState(0);
  const pick = (i: number) => setCur((i + FOUNDERS.length) % FOUNDERS.length);
  const f = FOUNDERS[cur];
  return (
    <section className="band ripple" id="founders">
      <Contours seed={5} />
      <div className="wrap">
        <h2 className="h2 g"><span className="s">The</span> Founders</h2>
        <p className="lede">Four people, one group. Portraits go into these cards once you send them.</p>
        <div className="fan" onKeyDown={(e) => { if (e.key === "ArrowRight") pick(cur + 1); if (e.key === "ArrowLeft") pick(cur - 1); }}>
          {FOUNDERS.map((p, i) => {
            const on = i === cur;
            return (
              <button key={p.name} className="fc" type="button" aria-pressed={on} onClick={() => pick(i)}
                style={{ zIndex: on ? 5 : 4 - Math.abs(i - cur), transform: on ? `translateX(${OFF[i] * 0.6}px) translateY(-14px) rotate(0deg) scale(1.04)` : `translateX(${OFF[i]}px) translateY(${Math.abs(ROT[i]) * 1.6}px) rotate(${ROT[i]}deg)` }}>
                <div className="face"><svg viewBox="10 10 82 80" aria-hidden="true"><path fill="#e9e6df" d={E_PATH} /></svg><span>Portrait</span></div>
                <h4>{p.name}</h4>
                <p>{p.role}</p>
                <span className="fx">{p.expertise.map((x) => <span key={x}>{x}</span>)}</span>
              </button>
            );
          })}
        </div>
        <div className="fdet" aria-live="polite">
          <div><h3 className="g">{f.name}</h3><p className="slot">{f.role} at Eminent Global Enterprises</p></div>
          <div><ul>{f.expertise.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
