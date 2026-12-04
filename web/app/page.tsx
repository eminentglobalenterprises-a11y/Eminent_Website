import { HeroWords } from "@/components/HeroWords";
import { Contours } from "@/components/Contours";
import { Ventures } from "@/components/Ventures";
import { Timeline } from "@/components/Timeline";
import { Founders } from "@/components/Founders";
import { Icon, E_PATH } from "@/components/Icon";
import { EXPERTISE, VENTURES } from "@/lib/content";

const BIG_E = <svg className="big" viewBox="10 10 82 80" fill="none" strokeWidth=".6" aria-hidden="true"><path d={E_PATH} /></svg>;

export default function Home() {
  return (
    <>
      <section className="hero ripple" id="home">
        <Contours seed={0} />
        <HeroWords />
        <p className="say">The parent company behind <b>Happenstance Outlets in Kerala</b>, <b>Eufora</b>, <b>Eminent Business Studio</b> and a growing family of businesses.</p>
        <div className="badge"><span>Parent of<b>{VENTURES.length}</b>ventures</span></div>
      </section>

      <section className="band dark ripple word" id="word">
        <Contours seed={1} dark />
        <p className="slot">A word from the founders</p>
        <div className="portrait">
          <span className="slot">Group photo of the four founders goes here</span>
          <svg className="sig" viewBox="0 0 600 340" aria-hidden="true"><path d="M60 240c40-60 70-150 100-170s10 120-10 160 60-90 90-110-10 90 10 100 50-70 70-80 0 60 20 60 40-40 60-50 10 30 30 30 50-60 80-60-30 60-10 60 60-30 90-40" /></svg>
        </div>
        <div className="mq" aria-hidden="true"><span className="s">One group, many businesses &nbsp; One group, many businesses &nbsp;</span><span className="s">One group, many businesses &nbsp; One group, many businesses &nbsp;</span></div>
        <div className="mq r g" aria-hidden="true"><span>Four founders. One story. &nbsp; Four founders. One story. &nbsp;</span><span>Four founders. One story. &nbsp; Four founders. One story. &nbsp;</span></div>
        <h2 className="stmt g"><span className="s">Building</span> brands, <span className="s">backing</span> businesses, bringing it all <span className="s">under one roof.</span></h2>
      </section>

      <section className="band ripple" id="moments">
        <Contours seed={2} />
        <div className="wrap gal">
          <figure className="ph p1"><figcaption>Happenstance outlet, Kochi</figcaption><div><Icon name="shoe" width={2} /><em>Photo slot</em></div></figure>
          <figure className="ph p2"><figcaption>Eufora collection shoot</figcaption><div><Icon name="ring" width={2} /><em>Photo slot</em></div></figure>
          <figure className="ph p3"><figcaption>Eminent Business Studio, team day</figcaption><div><Icon name="screen" width={2} /><em>Photo slot</em></div></figure>
          <figure className="ph p4"><figcaption>Perfume trade</figcaption><div><Icon name="bottle" width={2} /><em>Photo slot</em></div></figure>
          <p className="gq">Every venture has its own story. Eminent is the one behind all of them.</p>
        </div>
      </section>

      <section className="split" aria-label="Explore">
        <a className="a1" href="#ventures">{BIG_E}<h3 className="g"><span className="s">Our</span>Ventures</h3><p>Every business in the group, from franchise outlets to silver jewellery.</p></a>
        <a className="a2" href="#expertise">{BIG_E}<h3 className="g"><span className="s">Our</span>Expertise</h3><p>What the founders know how to build, run and grow.</p></a>
      </section>

      <Ventures />
      <Timeline />

      <section className="band exp" id="expertise">
        <div className="wrap">
          <h2 className="h2 g"><span className="s">What we</span> know</h2>
          <div className="rows">{EXPERTISE.map(([h, p]) => <div key={h} className="row"><h3 className="g">{h}</h3><p>{p}</p></div>)}</div>
        </div>
      </section>

      <Founders />
    </>
  );
}
