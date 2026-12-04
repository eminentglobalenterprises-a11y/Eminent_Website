import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DETAILS, VENTURES, type Block } from "@/lib/content";
import { Icon } from "@/components/Icon";
import { Contours } from "@/components/Contours";

export const generateStaticParams = () => VENTURES.map((v) => ({ id: v.id }));

export async function generateMetadata({ params }: PageProps<"/ventures/[id]">): Promise<Metadata> {
  const { id } = await params;
  const v = VENTURES.find((x) => x.id === id);
  return v ? { title: v.name, description: DETAILS[id].about } : {};
}

function BlockView({ b }: { b: Block }) {
  return (
    <div className="vp-b">
      <h2 className="vp-h g"><span className="s">{b.title[0]}</span> {b.title[1]}</h2>
      {b.kind === "places" && <div className="vp-grid">{b.items.map(([n, s]) => <div key={n} className="vp-card"><b>{n}</b><span className={"pill2" + (s === "Open" ? " on" : "")}>{s}</span></div>)}</div>}
      {b.kind === "list" && <div className="vp-grid">{b.items.map(([n, s]) => <div key={n} className="vp-card"><b>{n}</b><span>{s}</span></div>)}</div>}
      {b.kind === "stats" && <div className="nums vp-nums">{b.items.map(([n, s]) => <div key={s}><b>{n}</b><span>{s}</span></div>)}</div>}
      {b.kind === "charts" && (
        <div className="vp-charts">
          {b.items.map((c) => (
            <figure key={c.heading} className="vp-chart">
              <figcaption><b>{c.heading}</b><span>{c.sub}</span></figcaption>
              {c.bars.map(([label, val, shown], i) => (
                <div key={label} className={"cbar" + (i ? " on" : "")}><span>{label}</span><i style={{ "--w": val / c.max } as React.CSSProperties} /><b>{shown}</b></div>
              ))}
            </figure>
          ))}
        </div>
      )}
      {b.kind === "photos" && <div className="vp-logos vp-ph">{Array.from({ length: b.count }, (_, i) => <div key={i}>Photo slot</div>)}</div>}
      {b.kind === "cases" && (
        <div className="vp-grid">
          {b.items.map((c) => (
            <div key={c.client} className="vp-card vp-case"><small>{c.type}</small><b>{c.client}</b>
              <dl>{c.rows.map(([dt, dd]) => [<dt key={dt}>{dt}</dt>, <dd key={dt + "d"}>{dd}</dd>])}</dl>
            </div>
          ))}
        </div>
      )}
      {b.kind === "steps" && <ol className="vp-steps">{b.items.map(([when, what]) => <li key={what}><small>{when}</small><b>{what}</b></li>)}</ol>}
      {b.note && <p className="slot">{b.note}</p>}
    </div>
  );
}

export default async function VenturePage({ params }: PageProps<"/ventures/[id]">) {
  const { id } = await params;
  const i = VENTURES.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const v = VENTURES[i], d = DETAILS[id], next = VENTURES[(i + 1) % VENTURES.length];
  return (
    <section className="vpage ripple">
      <Contours seed={6} />
      <div className="wrap">
        <Link className="vp-back" href="/#ventures">← All ventures</Link>
        <div className="vp-top">
          <div><p className="slot">{v.category}</p><h1 className="h2 g">{v.name}</h1><p className="lede">{d.about}</p></div>
          <div className="vp-obj"><Icon name={v.icon} width={1.2} /></div>
        </div>
        <dl className="vp-facts">{d.facts.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl>
        {d.blocks.map((b) => <BlockView key={b.title.join(" ")} b={b} />)}
        <Link className="vp-next" href={`/ventures/${next.id}`}><small>Next venture</small><span className="g">{next.name} →</span></Link>
      </div>
    </section>
  );
}
