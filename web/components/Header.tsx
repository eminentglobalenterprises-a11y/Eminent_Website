"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { VENTURES } from "@/lib/content";

const PAGES: [string, string][] = [["/#home", "Home"], ["/#ventures", "Ventures"], ["/#timeline", "Timeline"], ["/#expertise", "Expertise"], ["/#founders", "Founders"], ["/#contact", "Contact"]];

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);
  return (
    <>
      <header className="top">
        <Link className="wm" href="/" aria-label="Eminent Global Enterprises LLP, home">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG wordmark, nothing to optimise */}
          <img src="/logo/eminent-logo-horizontal-white.svg" alt="" width={603} height={124} />
        </Link>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mid" src="/logo/eminent-mark-white.svg" alt="" width={26} height={26} />
      </header>
      <div className="acts">
        <button className="menu" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}><i /></button>
      </div>
      <nav id="site-nav" className={"nav" + (open ? " open" : "")} aria-label="Site" inert={!open}>
        <ul className="big">
          {PAGES.map(([href, label]) => <li key={href}><Link className="g" href={href} onClick={() => setOpen(false)}>{label}</Link></li>)}
        </ul>
        <ul className="small">
          {VENTURES.map((v) => <li key={v.id}><Link href={`/ventures/${v.id}`}>{v.name}</Link></li>)}
        </ul>
      </nav>
    </>
  );
}
