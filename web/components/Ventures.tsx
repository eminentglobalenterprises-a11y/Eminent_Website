"use client";
import Link from "next/link";
import { useState } from "react";
import { GROUPS, PIPELINE, VENTURES, type Group } from "@/lib/content";
import { Icon } from "./Icon";

export function Ventures() {
  const [g, setG] = useState<Group>("all");
  return (
    <section className="band dark" id="ventures">
      <div className="wrap">
        <div className="vhead">
          <h2 className="h2 g"><span className="s">The</span> Ventures</h2>
          <div className="chips" role="group" aria-label="Filter ventures">
            {GROUPS.map(([id, label]) => <button key={id} className="chip" type="button" aria-pressed={g === id} onClick={() => setG(id)}>{label}</button>)}
          </div>
        </div>
        <div className="vgrid">
          {VENTURES.map((v) => (
            <Link key={v.id} href={`/ventures/${v.id}`} className="v" hidden={g !== "all" && g !== v.group}>
              <div className="obj"><Icon name={v.icon} /></div>
              <div className="meta">
                <div><h4>{v.name}</h4><small>{v.category}</small>{v.locations && <small className="loc">{v.locations}</small>}</div>
                <span className="yr">{v.year}</span>
              </div>
            </Link>
          ))}
          <article className="v wide">
            <div className="obj"><Icon name={PIPELINE.icon} /></div>
            <div className="meta"><div><h4>{PIPELINE.name}</h4><small>{PIPELINE.category}</small></div><span className="yr">Next</span></div>
          </article>
        </div>
      </div>
    </section>
  );
}
