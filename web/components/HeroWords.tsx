"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GL } from "@/lib/glyphs";
import { HERO_WORDS } from "@/lib/content";

// SVG path (M/L/H/V/Q/C/Z, implicit repeats) -> extruded letter
const geoCache: Record<string, THREE.ExtrudeGeometry> = {};
function glyph(ch: string) {
  if (geoCache[ch]) return geoCache[ch];
  const sp = new THREE.ShapePath(), tk = GL[ch][0].match(/[A-Za-z]|-?[\d.]+/g)!;
  let i = 0, c = "", x = 0, y = 0;
  const n = () => +tk[i++];
  while (i < tk.length) {
    if (/[A-Za-z]/.test(tk[i])) c = tk[i++];
    if (c === "M") { x = n(); y = n(); sp.moveTo(x, y); c = "L"; }
    else if (c === "L") { x = n(); y = n(); sp.lineTo(x, y); }
    else if (c === "H") { x = n(); sp.lineTo(x, y); }
    else if (c === "V") { y = n(); sp.lineTo(x, y); }
    else if (c === "Q") { const a = n(), b = n(); x = n(); y = n(); sp.quadraticCurveTo(a, b, x, y); }
    else if (c === "C") { const a = n(), b = n(), d = n(), e = n(); x = n(); y = n(); sp.bezierCurveTo(a, b, d, e, x, y); }
    else if (c !== "Z") i++;
  }
  return (geoCache[ch] = new THREE.ExtrudeGeometry(mockShapes(sp), { depth: 0.3, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 2, curveSegments: 5 }));
}

// three r15x ShapePath.toShapes(isCCW = true), as the approved mock used it: it reads the glyph windings backwards,
// which gives the letters with counters (A, B, D, O, P, R) their half-hollow look. Newer toShapes() draws them solid.
function mockShapes(sp: THREE.ShapePath): THREE.Shape[] {
  const subs = sp.subPaths;
  if (subs.length === 1) { const s = new THREE.Shape(); s.curves = subs[0].curves; return [s]; }
  const cw = (pts: THREE.Vector2[]) => !THREE.ShapeUtils.isClockWise(pts); // isCCW flips every test
  const inside = (p: THREE.Vector2, poly: THREE.Vector2[]) => {
    let r = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) r = !r;
    }
    return r;
  };
  const holesFirst = !cw(subs[0].getPoints());
  const shapes: ({ s: THREE.Shape; p: THREE.Vector2[] } | undefined)[] = [undefined];
  let holes: { h: THREE.Path; p: THREE.Vector2 }[][] = [[]], m = 0;
  for (const path of subs) {
    const pts = path.getPoints();
    if (cw(pts)) {
      if (!holesFirst && shapes[m]) m++;
      const s = new THREE.Shape(); s.curves = path.curves;
      shapes[m] = { s, p: pts };
      if (holesFirst) m++;
      holes[m] = [];
    } else holes[m].push({ h: path, p: pts[0] });
  }
  if (!shapes[0]) return subs.map((path) => { const s = new THREE.Shape(); s.curves = path.curves; return s; });
  if (shapes.length > 1) {
    const better: typeof holes = shapes.map(() => []);
    let moved = 0, ambiguous = false;
    holes.forEach((list, si) => list.forEach((ho) => {
      let free = true;
      shapes.forEach((sh, s2) => {
        if (sh && inside(ho.p, sh.p)) { if (si !== s2) moved++; if (free) { free = false; better[s2].push(ho); } else ambiguous = true; }
      });
      if (free) better[si].push(ho);
    }));
    if (moved > 0 && !ambiguous) holes = better;
  }
  return shapes.filter((x) => x).map((x, i) => { x!.s.holes.push(...(holes[i] ?? []).map((h) => h.h)); return x!.s; });
}

type Bit = { mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; spin: THREE.Euler; delay: number };
type Word = { group: THREE.Group; px: number; py: number; pz: number; rz: number; wi: number; w: number; s: number; mx: number; y: number; hw: number; hh: number };
type Collage = {
  root: THREE.Group; bits: Bit[]; words: Word[]; say: HTMLElement; reduce: boolean; flyStart: number;
  mx: number; my: number; tx: number; ty: number;
};

// the four business names; each letter flies in from a random direction and lands in its word
function buildCollage(say: HTMLElement): Collage {
  const cc = document.createElement("canvas");
  cc.width = cc.height = 128;
  const g2 = cc.getContext("2d")!, gr = g2.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, "#8a8e9a"); gr.addColorStop(0.3, "#26272d"); gr.addColorStop(1, "#050507");
  g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cc);
  tex.colorSpace = THREE.SRGBColorSpace;
  const ink = new THREE.MeshMatcapMaterial({ matcap: tex });
  const root = new THREE.Group(), bits: Bit[] = [];
  const words: Word[] = HERO_WORDS.map(([w, px, py, pz, rz], wi) => {
    const group = new THREE.Group(), mine: Bit[] = [];
    let cx = 0;
    for (const ch of w) {
      if (ch !== " ") {
        const mesh = new THREE.Mesh(glyph(ch), ink), u = Math.random() * Math.PI * 2, v = Math.acos(2 * Math.random() - 1), R = 10 + Math.random() * 8;
        mine.push({ mesh, to: new THREE.Vector3(cx, 0, 0), from: new THREE.Vector3(cx + R * Math.sin(v) * Math.cos(u), R * Math.sin(v) * Math.sin(u), R * Math.cos(v)), spin: new THREE.Euler(Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3), delay: wi * 180 + Math.random() * 700 });
        group.add(mesh);
      }
      cx += ch === " " ? 0.35 : GL[ch][1];
    }
    mine.forEach((b) => { b.to.x -= cx / 2; b.from.x -= cx / 2; });
    bits.push(...mine);
    root.add(group);
    return { group, px, py, pz, rz, wi, w: cx, s: 1, mx: 0, y: 0, hw: 1, hh: 1 };
  });
  return {
    root, bits, words, say,
    reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
    flyStart: Math.max(performance.now(), 1900), // after the preloader on first load, straight away on later visits
    mx: 0, my: 0, tx: 0, ty: 0,
  };
}

// keep the collage's width on screen; words share the band between the header and the sub text, never covering it
function layout(k: Collage, cam: THREE.PerspectiveCamera, w: number, h: number) {
  const tn = Math.tan((Math.PI * 16) / 180);
  cam.position.z = Math.max(13, 4.6 / (tn * (w / h)));
  cam.updateProjectionMatrix();
  const sy = k.say.getBoundingClientRect().top - k.say.parentElement!.getBoundingClientRect().top;
  for (const u of k.words) {
    const d = cam.position.z - u.pz;
    u.hw = tn * d * (w / h);
    u.hh = tn * d;
    u.s = Math.min(0.55, (1.6 * u.hw) / u.w);
    u.group.scale.setScalar(u.s);
    u.mx = Math.max(0, 0.94 * u.hw - (u.s * u.w) / 2); // furthest the centre may sit with every letter on screen
    const tilt = (Math.abs(u.rz) * u.s * u.w) / 2 + 0.12, yb = u.hh * (1 - (2 * (sy - 40)) / h) + tilt, yt = u.hh * (1 - (2 * 110) / h) - u.s - tilt;
    u.y = yb + ((u.py + 0.34) / 0.92) * Math.max(0, yt - yb);
  }
}

function Words() {
  const { camera, size, scene } = useThree();
  const k = useRef<Collage | null>(null);

  useEffect(() => {
    const c = buildCollage(document.querySelector<HTMLElement>(".say")!);
    k.current = c;
    scene.add(c.root);
    const mv = (e: PointerEvent) => { c.mx = e.clientX / innerWidth - 0.5; c.my = e.clientY / innerHeight - 0.5; };
    addEventListener("pointermove", mv, { passive: true });
    const ro = new ResizeObserver(() => layout(c, camera as THREE.PerspectiveCamera, c.say.parentElement!.clientWidth, c.say.parentElement!.clientHeight));
    ro.observe(c.say); // the sub text can re-wrap without the canvas changing size
    return () => { scene.remove(c.root); removeEventListener("pointermove", mv); ro.disconnect(); k.current = null; };
  }, [scene, camera]);

  useEffect(() => { if (k.current) layout(k.current, camera as THREE.PerspectiveCamera, size.width, size.height); }, [camera, size]);

  useFrame(() => {
    const c = k.current;
    if (!c) return;
    const t = performance.now();
    c.tx += (c.mx * 0.9 - c.tx) * 0.06;
    c.ty += (c.my * 0.5 - c.ty) * 0.06;
    for (const b of c.bits) {
      const p = c.reduce ? 1 : Math.min(Math.max((t - c.flyStart - b.delay) / 1500, 0), 1), e = 1 - Math.pow(1 - p, 4);
      b.mesh.position.lerpVectors(b.from, b.to, e);
      b.mesh.rotation.set(b.spin.x * (1 - e), b.spin.y * (1 - e), b.spin.z * (1 - e));
      b.mesh.scale.setScalar(p > 0 ? 1 : 0); // hidden until its flight starts
    }
    for (const u of c.words) {
      u.group.position.set(
        Math.max(-u.mx, Math.min(u.mx, u.px * u.hw)) - c.tx * (1.2 + u.pz * 0.2),
        u.y + (c.reduce ? 0 : Math.sin(t / 2600 + u.wi) * 0.1) + (scrollY / innerHeight) * (2.2 + u.pz * 0.3),
        u.pz,
      );
      u.group.rotation.set(c.ty * 0.2, c.reduce ? 0 : Math.sin(t / 3400 + u.wi) * 0.12, u.rz);
    }
  });
  return null;
}

export function HeroWords() {
  const [live, setLive] = useState(false);
  return (
    <div className={"stage" + (live ? " live" : "")}>
      <div className="fallback">
        <p className="g">Happenstance<br />Business Studio<br />Perfume trade<br />Eufora Silver</p>
      </div>
      <Canvas flat camera={{ fov: 32, position: [0, 0, 9], near: 0.1, far: 100 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} onCreated={() => setLive(true)} aria-hidden="true">
        <Words />
      </Canvas>
    </div>
  );
}
