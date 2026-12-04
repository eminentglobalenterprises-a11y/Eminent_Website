import Link from "next/link";
import { Fragment } from "react";
import { VENTURES } from "@/lib/content";
import { E_PATH } from "./Icon";

const C = { textTransform: "none", fontWeight: 400, fontSize: 14 } as const;

export function Footer() {
  const names = VENTURES.map((v) => v.name);
  const run = <span className="g">{names.map((n) => <Fragment key={n}>{n}<i>✦</i></Fragment>)}</span>;
  return (
    <footer className="foot" id="contact">
      <div className="fpanel">
        <h2 className="fbig g">Always <span className="s">building</span><br />what&apos;s <span className="s">next.</span></h2>
        <svg className="fmark" viewBox="10 10 82 80" aria-hidden="true">
          <defs><linearGradient id="chr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f5f8" /><stop offset=".45" stopColor="#9ea3ae" /><stop offset=".55" stopColor="#5b606c" /><stop offset="1" stopColor="#d7dae1" /></linearGradient></defs>
          <path fill="url(#chr)" d={E_PATH} />
        </svg>
        <div className="fcols">
          <div><h5>Pages</h5><Link href="/#home">Home</Link><Link href="/#ventures">Ventures</Link><Link href="/#timeline">Timeline</Link><Link href="/#expertise">Expertise</Link><Link href="/#founders">Founders</Link></div>
          <div><h5>Ventures</h5>{VENTURES.map((v) => <Link key={v.id} href={`/ventures/${v.id}`}>{v.name}</Link>)}</div>
          <div><h5>Talk to us</h5><a className="pill" href="mailto:eminentglobalenterprises@gmail.com">Business enquiries</a>
            <a href="mailto:eminentglobalenterprises@gmail.com" style={{ ...C, marginTop: 12 }}>eminentglobalenterprises@gmail.com</a><a href="tel:+919037310880" style={C}>+91 90373 10880</a><span style={C}>Kochi</span></div>
        </div>
        <div className="brands" aria-hidden="true">{run}{run}</div>
        <div className="legal"><span>© 2026 Eminent Global Enterprises LLP</span><span>Privacy · Terms</span></div>
      </div>
    </footer>
  );
}
