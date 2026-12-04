"use client";
import { useEffect, useRef } from "react";

// Flowing contour lines behind a `.ripple` section: iso-lines of a noise terrain stretched along the Ramp logo's
// slope and flowing up it, with one cobalt contour. WebGL2; a still frame when reduced motion is on.
const FS = `#version 300 es
precision highp float;uniform vec2 o;uniform float t,dpr;uniform vec4 c,k;out vec4 f;
vec3 pm(vec3 x){return mod(((x*34.)+1.)*x,289.);}
float sn(vec2 v){const vec4 C=vec4(.211324865,.366025404,-.577350269,.024390244);vec2 i=floor(v+dot(v,C.yy)),x0=v-i+dot(i,C.xx),i1=x0.x>x0.y?vec2(1,0):vec2(0,1);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);vec3 p=pm(pm(i.y+vec3(0,i1.y,1))+i.x+vec3(0,i1.x,1));vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m*=m;m*=m;vec3 x=2.*fract(p*C.www)-1.,h=abs(x)-.5,a0=x-floor(x+.5);m*=1.79284291-.85373473*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}
void main(){vec2 p=(gl_FragCoord.xy/dpr+o)*.001,r=vec2(.39,.92);p=vec2(dot(p,r)*.7-t*.04,dot(p,vec2(r.y,-r.x)));float v=(sn(p*1.3+vec2(0,t*.012))+.35*sn(p*1.8-vec2(t*.03,t*.02)))*3.4;float d=abs(fract(v+.5)-.5),w=fwidth(v);f=(floor(v+.5)==1.?k:c)*(1.-smoothstep(w*.6,w*1.6,d));}`;

export function Contours({ seed = 0, dark = false }: { seed?: number; dark?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, el = cv.parentElement!;
    const gl = cv.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sh = (type: number, src: string) => {
      const x = gl.createShader(type)!;
      gl.shaderSource(x, src);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) ?? "shader");
      return x;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = (k: string) => gl.getUniformLocation(pr, k);
    gl.uniform4fv(U("c"), dark ? [(233 / 255) * 0.12, (230 / 255) * 0.12, (223 / 255) * 0.12, 0.12] : [(17 / 255) * 0.14, (18 / 255) * 0.14, (22 / 255) * 0.14, 0.14]);
    gl.uniform4fv(U("k"), dark ? [(138 / 255) * 0.38, (145 / 255) * 0.38, 0.38, 0.38] : [(47 / 255) * 0.5, (59 / 255) * 0.5, 0.5, 0.5]);
    gl.uniform2f(U("o"), seed * 900, seed * 530); // each section gets its own patch of terrain
    const uT = U("t"), uD = U("dpr");
    let on = false, done = false, raf = 0;
    const draw = (now: number) => {
      if (on || !done) {
        const d = Math.min(devicePixelRatio, 1.5), w = Math.round(el.clientWidth * d), h = Math.round(el.clientHeight * d);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
        gl.uniform1f(uT, still ? 40 : now / 1000 + 40);
        gl.uniform1f(uD, d);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        done = true;
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; });
    io.observe(el);
    const redraw = () => { done = false; if (still) raf = requestAnimationFrame(draw); };
    const ro = new ResizeObserver(redraw);
    ro.observe(el);
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
  }, [seed, dark]);
  return <canvas ref={ref} className="flow" aria-hidden="true" />;
}
