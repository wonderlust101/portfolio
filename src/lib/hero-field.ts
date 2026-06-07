/**
 * Hero "living paper" — a generative topographic contour field.
 *
 * The home page's title page sits on warm greige paper. Empty paper reads as
 * absence, so this layer gives it depth and a slow pulse of life without adding
 * a single chromatic accent: faint warm-ink iso-contours of an animated noise
 * field, drifting almost imperceptibly, drawn in the same paper/ink the tokens
 * define. It reads as cartographic draftsmanship (a survey map under glass),
 * not a shader-demo blob, which keeps it on DESIGN.md's Monochrome Index Rule
 * and clear of the gradient-blob dev-template anti-reference.
 *
 * Discipline (overdrive rules):
 *   - Strictly monochrome: paper + ink are read from the live computed tokens
 *     (via a 2D canvas readback, so any colour format resolves to sRGB bytes),
 *     so the field can never drift off-palette when the tokens move.
 *   - Top-weighted intensity: strongest in the empty upper band, fading to a
 *     whisper over the contact cluster so it never costs text contrast.
 *   - Reduced motion / no-WebGL / no-JS: a single baked frame (or nothing, and
 *     the paper still looks right). The rAF loop never runs under reduced motion.
 *   - Cheap: one fullscreen triangle, ~4-octave simplex, DPR capped. Paused when
 *     the hero scrolls offscreen and when the tab is hidden.
 *
 * The cursor gently bulges the field where the pointer is and lifts the line
 * weight there, so the paper feels like it develops under the hand. On idle or
 * touch it just drifts.
 */

export interface HeroField {
  destroy(): void;
}

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// Fragment body (GLSL ES 1.00). A define for fwidth is prepended at compile
// time when OES_standard_derivatives is available; otherwise a constant line
// width is used (slightly less crisp, still correct).
const FRAG_BODY = `
precision highp float;

varying vec2 vUv;

uniform vec2  uRes;        // drawing-buffer size, px
uniform float uTime;       // seconds
uniform vec2  uMouse;      // normalised 0..1, y up
uniform float uMouseStr;   // 0..1 cursor influence
uniform vec3  uPaper;      // sRGB 0..1
uniform vec3  uInk;        // sRGB 0..1
uniform float uScale;      // contour field zoom
uniform float uBands;      // contour count
uniform float uBase;       // max line ink opacity

// — Ashima simplex noise (2D) —
vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x){ return mod289(((x * 34.0) + 1.0) * x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * snoise(p); p *= 2.02; a *= 0.5; }
  return s;
}

void main() {
  vec2 uv  = vUv;
  vec2 asp = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 c   = (uv - 0.5) * asp;             // aspect-corrected, centred

  // Cursor presence: a broad, soft falloff around the pointer. No directional
  // domain warp (that pinches the field into a whorl). Instead we raise the
  // field's elevation under the cursor, which slides the contour levels and
  // reads as a gentle swell rising under the hand.
  vec2 mc   = (uMouse - 0.5) * asp;
  float md  = distance(c, mc);
  float infl = exp(-md * md * 3.0) * uMouseStr;

  // Slow drift forms the field's domain; the cursor never moves it.
  vec2 q = c * uScale;
  q += vec2(uTime * 0.016, uTime * 0.011);

  float hgt = fbm(q) + infl * 0.4;
  float f   = hgt * uBands;

  // Iso-lines at each integer level, constant screen-space width.
  float dline = min(fract(f), 1.0 - fract(f));
#ifdef HAS_FW
  float lw = fwidth(f) * 1.4;
#else
  float lw = 0.9 / uBands;
#endif
  float mask = 1.0 - smoothstep(0.0, lw, dline);

  // Lift line weight under the cursor so the paper develops under the hand.
  float alpha = mask * uBase * (1.0 + infl * 0.6);

  // Top-weighted: full strength in the empty upper band, whisper over the
  // contact cluster at the bottom so it never costs text contrast.
  alpha *= mix(0.26, 1.0, smoothstep(0.0, 0.36, uv.y));

  // Gentle vignette so the edges stay calm.
  float vig = smoothstep(1.18, 0.35, length(c));
  alpha *= mix(0.5, 1.0, vig);

  alpha = clamp(alpha, 0.0, 0.85);
  gl_FragColor = vec4(mix(uPaper, uInk, alpha), 1.0);
}`;

/** Resolve any CSS colour string to sRGB 0..1 via a 1px 2D readback. */
function resolveColor(css: string): [number, number, number] {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const ctx = cv.getContext('2d');
  if (!ctx) return [0, 0, 0];
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(`shader compile failed: ${log}`);
  }
  return sh;
}

export function createHeroField(hero: HTMLElement, canvas: HTMLCanvasElement): HeroField {
  const gl = (canvas.getContext('webgl', { antialias: true, alpha: false }) ||
    canvas.getContext('experimental-webgl', { antialias: true, alpha: false })) as
    | WebGLRenderingContext
    | null;
  if (!gl) throw new Error('no webgl');

  const ext = gl.getExtension('OES_standard_derivatives');
  const fragSrc = (ext ? '#extension GL_OES_standard_derivatives : enable\n#define HAS_FW 1\n' : '') + FRAG_BODY;

  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, fragSrc));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error(`program link failed: ${gl.getProgramInfoLog(prog)}`);
  }
  gl.useProgram(prog);

  // One fullscreen triangle.
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = (name: string) => gl.getUniformLocation(prog, name);
  const uRes = u('uRes');
  const uTime = u('uTime');
  const uMouse = u('uMouse');
  const uMouseStr = u('uMouseStr');

  // Static tuning + palette, read from the live tokens so the field tracks them.
  const paper = resolveColor(getComputedStyle(hero).backgroundColor || 'rgb(233,231,224)');
  const ink = resolveColor(getComputedStyle(hero).color || 'rgb(31,29,26)');
  gl.uniform3fv(u('uPaper'), paper);
  gl.uniform3fv(u('uInk'), ink);
  gl.uniform1f(u('uScale'), 2.7);
  gl.uniform1f(u('uBands'), 6.0);
  gl.uniform1f(u('uBase'), 0.14);

  const DPR_CAP = 1.75;
  let resW = 0;
  let resH = 0;
  const resize = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    const w = Math.max(1, Math.round(hero.clientWidth * dpr));
    const h = Math.max(1, Math.round(hero.clientHeight * dpr));
    if (w === resW && h === resH) return;
    resW = w;
    resH = h;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
  };
  resize();

  // Cursor: target in normalised hero space (y up); the live value eases toward
  // it so the bulge glides. Strength decays to 0 on idle, so touch / no-pointer
  // visitors get the pure drift.
  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, str: 0, tstr: 0 };
  // Cache the hero rect: reading it on every pointermove forces a layout. Only
  // scroll and resize move it, and both refresh it (the field is paused while
  // the hero is offscreen, so the cache is never stale-but-visible for long).
  let heroRect = hero.getBoundingClientRect();
  const refreshRect = (): void => {
    heroRect = hero.getBoundingClientRect();
  };
  const onMove = (e: PointerEvent): void => {
    if (heroRect.width <= 0 || heroRect.height <= 0) return;
    mouse.tx = (e.clientX - heroRect.left) / heroRect.width;
    mouse.ty = 1 - (e.clientY - heroRect.top) / heroRect.height;
    mouse.tstr = 1;
  };
  const onLeave = (): void => {
    mouse.tstr = 0;
  };
  // Scope pointer tracking to the hero element: cursor influence should only
  // activate while the pointer is actually over the hero, not while scrolling
  // over the work index below. `pointerleave` (unlike `pointerout`) does not
  // re-fire when moving between hero children, so tstr decays cleanly on exit.
  hero.addEventListener('pointermove', onMove, { passive: true });
  hero.addEventListener('pointerleave', onLeave, { passive: true });
  window.addEventListener('scroll', refreshRect, { passive: true });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const draw = (tSec: number): void => {
    gl.uniform1f(uTime, tSec);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform1f(uMouseStr, mouse.str);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // — Baked static frame for reduced motion / when paused before first paint —
  const drawStatic = (): void => {
    resize();
    mouse.str = 0;
    draw(12.0); // a settled, pleasant slice of the field
  };

  let raf = 0;
  let running = false;
  let startTs = 0;
  const tick = (now: number): void => {
    if (!startTs) startTs = now;
    const t = (now - startTs) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;
    mouse.str += (mouse.tstr - mouse.str) * 0.05;
    draw(t);
    raf = requestAnimationFrame(tick);
  };
  const start = (): void => {
    if (running || reduce.matches) return;
    running = true;
    startTs = 0;
    raf = requestAnimationFrame(tick);
  };
  const stop = (): void => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  // First paint, then mark ready so the CSS fade-in runs.
  if (reduce.matches) {
    drawStatic();
  } else {
    resize();
    draw(0);
    start();
  }
  canvas.classList.add('is-ready');

  // Pause when the hero scrolls offscreen or the tab is hidden.
  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((en) => en.isIntersecting);
      if (visible && !document.hidden) start();
      else stop();
    },
    { threshold: 0 },
  );
  io.observe(hero);

  const onVisibility = (): void => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const onResize = (): void => {
    resize();
    refreshRect();
    if (!running) draw(reduce.matches ? 12.0 : 0);
  };
  window.addEventListener('resize', onResize, { passive: true });

  // Respond if the motion preference flips mid-session.
  const onReduceChange = (): void => {
    if (reduce.matches) {
      stop();
      drawStatic();
    } else {
      start();
    }
  };
  reduce.addEventListener?.('change', onReduceChange);

  return {
    destroy(): void {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', refreshRect);
      reduce.removeEventListener?.('change', onReduceChange);
      const lose = gl.getExtension('WEBGL_lose_context');
      lose?.loseContext();
    },
  };
}
