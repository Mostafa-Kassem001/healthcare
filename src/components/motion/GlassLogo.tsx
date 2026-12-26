"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import { asset } from "@/components/ui/asset";

/** Data-URI films (single-file build) become Blob URLs: Safari will not stream data: video. */
function playable(src: string) {
  if (!src.startsWith("data:")) return src;
  const [head, body] = src.split(",");
  const bin = atob(body);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: head.slice(5).split(";")[0] }));
}

const VERT = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
// Top half of each film frame: colour (premultiplied). Bottom half: transparency.
const FRAG =
  "precision mediump float;varying vec2 v;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(v.x,v.y*.5)).rgb;float a=texture2D(t,vec2(v.x,.5+v.y*.5)).r;a=clamp((a-.012)*1.03,0.,1.);gl_FragColor=vec4(min(c,vec3(a)),a);}";

function painter(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, val] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ] as const)
    gl.texParameteri(gl.TEXTURE_2D, k, val);
  return (video: HTMLVideoElement) => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

/**
 * The Clinicy emblem in solid glass, turning slowly in front of the hero photo.
 * A pre-rendered 12s loop: the glass was path-traced with the clinic photo behind
 * it, so what bends inside the arcs is the photo next to it. Real transparency in
 * every browser comes from a packed film (colour above, matte below) drawn with
 * WebGL. The still shows first, and stays without WebGL, under reduced motion,
 * with data saver, or when the browser blocks autoplay.
 */
export function GlassLogo({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const paint = painter(c);
    if (!paint) return;

    const v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = "auto";
    const src = playable(asset("/img/glass/logo.mp4"));
    v.src = src;

    let raf = 0;
    let shown = false;
    let time = -1;
    const loop = () => {
      raf = window.requestAnimationFrame(loop);
      if (v.readyState < 2 || v.currentTime === time) return;
      time = v.currentTime;
      paint(v);
      if (!shown) {
        shown = true;
        c.style.visibility = "visible";
        if (still.current) still.current.style.visibility = "hidden";
      }
    };
    const io = new IntersectionObserver(([e]) => {
      window.cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        v.play().catch(() => undefined);
        raf = window.requestAnimationFrame(loop);
      } else v.pause();
    });
    io.observe(c);
    return () => {
      io.disconnect();
      window.cancelAnimationFrame(raf);
      v.pause();
      v.removeAttribute("src");
      v.load();
      if (src.startsWith("blob:")) URL.revokeObjectURL(src);
    };
  }, []);

  return (
    <div aria-hidden="true" className={clsx("pointer-events-none aspect-square", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={still} src={asset("/img/glass/logo-poster.webp")} alt="" width={900} height={900} fetchPriority="high" className="absolute inset-0 size-full" />
      <canvas ref={canvas} width={900} height={900} className="invisible absolute inset-0 size-full" />
    </div>
  );
}
