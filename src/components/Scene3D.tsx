import { useEffect, useRef, useState } from 'react';

/**
 * Full-screen GPU background: slowly rippling wine-red silk with satin sheen
 * and champagne highlights, an occasional gold light sweeping across the
 * folds, and soft out-of-focus gold bokeh drifting in front.
 *
 * Plain WebGL1 (two tiny shader programs) — no 3D library needed.
 */

const SILK_VS = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const SILK_FS = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform vec2 uMouse;
uniform float uIntro;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// Height of the draped fabric. After rotation the folds run along x: long,
// mostly parallel ridges whose phase is bent by slow noise, so they curve,
// merge and drift like silk hanging in a gentle breeze.
float height(vec2 p, float t) {
  float bend = noise(p * vec2(0.22, 0.35) + vec2(t * 0.03, 0.0)) * 3.2
             + noise(p * vec2(0.5, 0.7) - vec2(0.0, t * 0.025)) * 1.1;
  float h = sin(p.y * 1.7 + bend + t * 0.18) * 0.6;
  h += sin(p.y * 3.3 + p.x * 0.25 + bend * 1.4 - t * 0.12 + 1.3) * 0.22;
  h += sin(p.y * 6.5 + p.x * 0.6 + bend * 2.0 + t * 0.2) * 0.05;
  // folds pinch together and relax along their length
  h *= 0.75 + 0.35 * noise(p * vec2(0.35, 0.15) + vec2(-t * 0.02, 3.0));
  return h;
}

void main() {
  vec2 uv = vUv;
  float asp = uRes.x / uRes.y;
  // intro: start slightly zoomed in, settle as the curtains part
  float zoom = 4.2 * (1.0 + (1.0 - uIntro) * 0.3);
  vec2 p = (uv - 0.5) * vec2(asp, 1.0) * zoom;
  p.y -= uScroll;
  float a = 0.6;
  p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
  float t = uTime;

  float e = 0.012;
  float h = height(p, t);
  float hx = height(p + vec2(e, 0.0), t);
  float hy = height(p + vec2(0.0, e), t);
  vec3 n = normalize(vec3((h - hx) / e * 0.55, (h - hy) / e * 0.55, 1.0));

  vec3 L = normalize(vec3(-0.45 + uMouse.x * 0.25, 0.6 - uMouse.y * 0.2, 0.7));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float ndl = clamp(dot(n, L), 0.0, 1.0);
  float ndh = clamp(dot(n, H), 0.0, 1.0);
  float spec = pow(ndh, 48.0);   // crisp satin highlight
  float sheen = pow(ndh, 7.0);   // broad soft sheen

  vec3 deep = vec3(0.03, 0.002, 0.01);
  vec3 wine = vec3(0.34, 0.025, 0.085);
  vec3 col = mix(deep, wine, pow(ndl, 1.6));
  col += vec3(0.62, 0.12, 0.2) * sheen * 0.38;
  col += vec3(1.0, 0.82, 0.62) * spec * 0.6;

  // a gold light slowly sweeps across the folds every ~12s
  float sweep = mod(t * 0.55, 13.0) - 6.5;
  float band = exp(-pow((p.x * 0.8 + p.y * 0.25) - sweep, 2.0) * 0.9);
  col += vec3(1.0, 0.74, 0.34) * band * (spec * 1.3 + sheen * 0.18);

  // ambient occlusion in the valleys
  col *= 0.45 + 0.55 * smoothstep(-0.8, 0.5, h);

  // warm light pool from above, deep vignette at the edges
  vec2 c = (uv - 0.5) * vec2(asp, 1.0);
  col += vec3(0.20, 0.035, 0.06) * smoothstep(0.75, 0.0, length(uv - vec2(0.5, 0.92))) * 0.5;
  col *= smoothstep(1.35, 0.15, length(c * vec2(0.85, 1.05)));

  col *= mix(0.25, 1.0, uIntro);
  // gentle gamma lift + dither (no banding in the dark gradients)
  col = pow(col, vec3(0.9));
  col += (hash(gl_FragCoord.xy + fract(t)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}`;

const BOKEH_VS = `
attribute vec4 aData; // x, y, depth(0 far..1 near), seed
uniform float uTime;
uniform float uScroll;
uniform float uDpr;
uniform float uScale;
varying float vDepth;
varying float vSeed;
void main() {
  float z = aData.z;
  float s = aData.w;
  float speed = 0.012 + z * 0.03;
  float y = mod(aData.y + uTime * speed + uScroll * (0.15 + z * 0.6) + 1.2, 2.4) - 1.2;
  float x = aData.x + sin(uTime * 0.15 + s * 6.28) * 0.04 * (1.0 + z);
  gl_Position = vec4(x, y, 0.0, 1.0);
  gl_PointSize = mix(3.0, 70.0, z * z) * uDpr * uScale;
  vDepth = z;
  vSeed = s;
}`;

const BOKEH_FS = `
precision highp float;
uniform float uTime;
uniform float uIntro;
varying float vDepth;
varying float vSeed;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  // far particles are sharp glints; near ones are big soft discs with a rim
  float blur = mix(0.25, 0.7, vDepth);
  float disc = 1.0 - smoothstep(1.0 - blur, 1.0, d);
  float rim = smoothstep(0.55, 0.92, d) * (1.0 - smoothstep(0.92, 1.0, d)) * vDepth;
  float a = disc * (0.55 + rim * 0.9);
  float tw = 0.65 + 0.35 * sin(uTime * (0.6 + vSeed * 1.4) + vSeed * 40.0);
  a *= mix(1.0, 0.2, vDepth) * tw * uIntro;
  vec3 gold = mix(vec3(1.0, 0.72, 0.32), vec3(1.0, 0.86, 0.6), vSeed);
  gl_FragColor = vec4(gold * a, a);
}`;

function compile(gl: WebGLRenderingContext, vs: string, fs: string) {
  const mk = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || 'shader');
    return sh;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, mk(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link');
  return prog;
}

export default function Scene3D({ opened = true }: { opened?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const openedRef = useRef(opened);
  useEffect(() => {
    openedRef.current = opened;
  }, [opened]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: true });
    if (!gl) {
      setFailed(true);
      return;
    }

    let silk: WebGLProgram, bokeh: WebGLProgram;
    try {
      silk = compile(gl, SILK_VS, SILK_FS);
      bokeh = compile(gl, BOKEH_VS, BOKEH_FS);
    } catch (err) {
      console.warn('Silk background unavailable, using fallback:', err);
      setFailed(true);
      return;
    }

    // full-screen triangle
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    // bokeh particles: mostly small far glints, a few large near discs
    const N = 70;
    const data = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      const near = Math.random() < 0.2;
      data[i * 4] = Math.random() * 2.4 - 1.2;
      data[i * 4 + 1] = Math.random() * 2.4 - 1.2;
      data[i * 4 + 2] = near ? 0.6 + Math.random() * 0.4 : Math.random() * 0.45;
      data[i * 4 + 3] = Math.random();
    }
    const pts = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pts);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

    const U = (prog: WebGLProgram, n: string) => gl.getUniformLocation(prog, n);
    const su = {
      res: U(silk, 'uRes'),
      time: U(silk, 'uTime'),
      scroll: U(silk, 'uScroll'),
      mouse: U(silk, 'uMouse'),
      intro: U(silk, 'uIntro'),
    };
    const bu = {
      time: U(bokeh, 'uTime'),
      scroll: U(bokeh, 'uScroll'),
      dpr: U(bokeh, 'uDpr'),
      scale: U(bokeh, 'uScale'),
      intro: U(bokeh, 'uIntro'),
    };
    const aPos = gl.getAttribLocation(silk, 'aPos');
    const aData = gl.getAttribLocation(bokeh, 'aData');

    // Render the silk at a slightly reduced resolution — it is soft by nature,
    // so this costs nothing visually and keeps phones at 60fps.
    let dprUsed = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      dprUsed = dpr;
      const w = Math.round(window.innerWidth * dpr * 0.75);
      const h = Math.round(window.innerHeight * dpr * 0.75);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let raf = 0;
    let t = 0;
    let last = performance.now();
    let scroll = 0;
    let introStart = -1;
    let running = true;

    const frame = (now: number) => {
      if (!reduced) raf = requestAnimationFrame(frame);
      if (!running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;

      if (!openedRef.current) introStart = -1;
      else if (introStart < 0) introStart = t;
      const ip = reduced ? 1 : introStart < 0 ? 0 : Math.min(1, (t - introStart) / 2.6);
      const intro = 1 - Math.pow(1 - ip, 4);

      const targetScroll = window.scrollY / (window.innerHeight || 1);
      scroll += (targetScroll - scroll) * 0.08;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      // silk
      gl.disable(gl.BLEND);
      gl.useProgram(silk);
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(su.res, canvas.width, canvas.height);
      gl.uniform1f(su.time, t);
      gl.uniform1f(su.scroll, scroll * 0.35);
      gl.uniform2f(su.mouse, mouse.x, mouse.y);
      gl.uniform1f(su.intro, intro);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disableVertexAttribArray(aPos);

      // bokeh (premultiplied additive)
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(bokeh);
      gl.bindBuffer(gl.ARRAY_BUFFER, pts);
      gl.enableVertexAttribArray(aData);
      gl.vertexAttribPointer(aData, 4, gl.FLOAT, false, 0, 0);
      gl.uniform1f(bu.time, t);
      gl.uniform1f(bu.scroll, scroll * 0.5);
      gl.uniform1f(bu.dpr, dprUsed * 0.75);
      gl.uniform1f(bu.scale, Math.min(1.25, Math.max(0.8, window.innerWidth / 900)));
      gl.uniform1f(bu.intro, intro);
      gl.drawArrays(gl.POINTS, 0, N);
      gl.disableVertexAttribArray(aData);
    };

    const onVis = () => {
      running = document.visibilityState === 'visible';
      last = performance.now();
    };
    const onResize = () => {
      resize();
      if (reduced) frame(performance.now());
    };
    const onScrollReduced = () => frame(performance.now());

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    if (reduced) window.addEventListener('scroll', onScrollReduced, { passive: true });
    raf = requestAnimationFrame(frame);

    const onLost = (e: Event) => {
      e.preventDefault();
      setFailed(true);
    };
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', onScrollReduced);
      canvas.removeEventListener('webglcontextlost', onLost);
      gl.deleteBuffer(quad);
      gl.deleteBuffer(pts);
      gl.deleteProgram(silk);
      gl.deleteProgram(bokeh);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background: 'radial-gradient(120% 90% at 50% 10%, #3d0614 0%, #1c020a 55%, #0b0104 100%)' }}
    >
      {!failed && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />}
      {/* fine film grain over everything */}
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
