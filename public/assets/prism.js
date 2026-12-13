/* SwanChanger — Obsidian Prism
   Tema ile uyumlu, fareyi (dokunmayı) takip eden ışık yansımalı cam üçgen.
   - WebGL fragment shader: yuvarlatılmış üçgen SDF, kırılma (dispersiyon),
     Fresnel kenar parlaması, speküler ışık ve gökkuşağı ışık huzmesi.
   - DOM katmanı: logo (aynak + ayna yansıma) ve SWANCHANGER yazısı (ışık süpürmeli).
   WebGL yoksa CSS yedeğine düşer; sayfa bozulmaz.                          */
(() => {
  'use strict';

  const host = document.querySelector('[data-prism]');
  if (!host) return;

  const canvas = host.querySelector('[data-prism-canvas]');
  const logo = host.querySelector('.prism-logo');
  if (!canvas) return;

  const gl = canvas.getContext('webgl', {
    antialias: true, alpha: false, depth: false, stencil: false,
    premultipliedAlpha: false, powerPreference: 'high-performance'
  }) || canvas.getContext('experimental-webgl');

  if (!gl) { host.classList.add('no-webgl'); return; }

  const VERT = `
attribute vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;

  const FRAG = `
precision highp float;

uniform vec2  u_res;      // canvas boyutu (cihaz pikseli)
uniform float u_time;     // saniye
uniform vec2  u_light;    // ışık konumu (cihaz pikseli)
uniform float u_active;   // imleç alanın içinde mi (0..1)

float hash21(vec2 p){
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

/* ── sitenin koyu mor teması: zemin + aksan parıltısı + ince ızgara ── */
vec3 themeBg(vec2 p){
  vec3 top = vec3(0.039, 0.031, 0.071);   // #0a0812
  vec3 bot = vec3(0.059, 0.047, 0.102);   // #0f0c1a
  vec3 c = mix(top, bot, clamp(p.y * 0.5 + 0.5, 0.0, 1.0));

  float g = exp(-2.05 * length(p - vec2(0.42, 0.24)));
  c += vec3(0.486, 0.227, 0.929) * g * 0.34;   // #7c3aed

  float g2 = exp(-2.9 * length(p - vec2(-0.62, -0.42)));
  c += vec3(0.655, 0.545, 0.980) * g2 * 0.11;  // #a78bfa

  vec2 gp = p * vec2(u_res.x / u_res.y, 1.0) * 9.0;
  vec2 gf = abs(fract(gp) - 0.5);
  float line = smoothstep(0.455, 0.5, max(gf.x, gf.y));
  c += vec3(0.62, 0.52, 0.95) * line * 0.05;

  c += (hash21(gl_FragCoord.xy) - 0.5) * 0.009;   // banding yok
  return c;
}

/* ── IQ eşkenar üçgen SDF (negatif = içeride) ── */
float sdTri(vec2 p, vec2 q){
  p.x = abs(p.x);
  vec2 a = p - q * clamp(dot(p, q) / dot(q, q), 0.0, 1.0);
  vec2 b = p - q * vec2(clamp(p.x / q.x, 0.0, 1.0), 1.0);
  float s = -sign(q.y);
  vec2 d = min(vec2(dot(a, a), s * (p.x * q.y - p.y * q.x)),
               vec2(dot(b, b), s * (p.y - q.y)));
  return -sqrt(d.x) * sign(d.y);
}

float triDist(vec2 p, float rot){
  float c = cos(rot), s = sin(rot);
  p = mat2(c, -s, s, c) * p;
  p.y = -p.y + 0.485;                           // üçgeni çevir + canvas ortasına getir
  return sdTri(p, vec2(0.56, 0.970)) - 0.042;  // köşeleri yuvarlat
}

vec3 spectrum(float x){
  return 0.5 + 0.5 * cos(6.28318 * (vec3(0.0, 0.33, 0.67) + x));
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float t = u_time;

  // yavaş salınım + çok hafif dönüş
  float rot = 0.018 * sin(t * 0.33);
  vec2 tp = uv - vec2(0.028 * sin(t * 0.21), 0.022 * sin(t * 0.47));

  float d = triDist(tp, rot);

  vec2 lp = (u_light - 0.5 * u_res) / u_res.y;

  vec3 col = themeBg(uv);

  // ── imlecin çevresindeki yumuşak ışık ──
  float lg = exp(-3.2 * length(uv - lp));
  col += vec3(0.72, 0.62, 1.0) * lg * 0.20 * u_active;

  // ── ışık huzmesi: imleçten üçgenin merkezine ──
  vec2 ba = vec2(0.0) - lp;
  float h = clamp(dot(uv - lp, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  float beamDist = length((uv - lp) - ba * h);
  float beam = smoothstep(0.052, 0.0, beamDist) * u_active;
  vec3 rainbow = spectrum(h * 0.85 + t * 0.04);
  col += rainbow * beam * 0.50;

  // ── cam üçgen ──
  float aa = 1.6 / u_res.y;
  float inside = smoothstep(aa, -aa, d);

  if (inside > 0.002) {
    float e = 2.0 / u_res.y;
    float dx = triDist(tp + vec2(e, 0.0), rot) - d;
    float dy = triDist(tp + vec2(0.0, e), rot) - d;
    vec2 n2 = normalize(vec2(dx, dy) + 1e-6);

    float depth = clamp(-d * 1.7, 0.0, 1.0);
    float bend = 0.085 + 0.30 * depth;

    // kırılma + renk ayrışması (kromatik dispersiyon)
    vec3 refr;
    refr.r = themeBg(uv + n2 * bend * 1.07).r;
    refr.g = themeBg(uv + n2 * bend * 1.00).g;
    refr.b = themeBg(uv + n2 * bend * 0.93).b;

    // mor tema tonu
    refr = mix(refr, refr * vec3(1.10, 0.95, 1.28), 0.62);

    // kenar içi karartma (cam kalınlığı)
    float rimIn = smoothstep(0.0, 0.17, -d);
    refr *= mix(0.48, 1.0, rimIn);

    vec3 N = normalize(vec3(n2 * 1.55, 0.82));
    vec3 L = normalize(vec3(lp - uv, 0.55));
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 H = normalize(L + V);
    float nh = max(dot(N, H), 0.0);
    float spec = pow(nh, 130.0);
    float specWide = pow(nh, 16.0) * 0.22;
    float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);

    vec3 glass = refr;
    glass += vec3(1.0, 0.96, 1.0) * spec * 1.7;
    glass += vec3(0.76, 0.60, 1.0) * specWide;
    glass += vec3(0.70, 0.56, 1.0) * fres * 0.50;
    glass += rainbow * beam * inside * 0.85;

    col = mix(col, glass, inside);

    // parlak kenar çizgisi + dış halka
    float edge = smoothstep(0.011, 0.0, abs(d));
    col += vec3(0.80, 0.70, 1.0) * edge * 0.95;
    float halo = exp(-abs(d) * 24.0);
    col += vec3(0.42, 0.28, 0.85) * halo * 0.55;
  }

  // üçgenden çıkan ikinci huzme (dispersiyon)
  vec2 ba2 = lp - vec2(0.0);
  float h2 = clamp(dot(uv - vec2(0.0), ba2) / max(dot(ba2, ba2), 1e-5), 0.0, 1.0);
  float outBeam = smoothstep(0.045, 0.0, length((uv - vec2(0.0)) - ba2 * h2)) * u_active;
  col += spectrum(h2 * 0.85 + t * 0.04 + 0.35) * outBeam * 0.16;

  // vinyet
  float vig = smoothstep(1.30, 0.32, length(uv * vec2(0.78, 1.0)));
  col *= mix(0.52, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}`;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('[prism] shader derleme hatası:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) { host.classList.add('no-webgl'); return; }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error('[prism] program link hatası:', gl.getProgramInfoLog(prog));
    host.classList.add('no-webgl');
    return;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uLight = gl.getUniformLocation(prog, 'u_light');
  const uActive = gl.getUniformLocation(prog, 'u_active');

  let w = 0, h = 0, dpr = 1;
  function resize() {
    const r = host.getBoundingClientRect();
    if (!r.width || !r.height) return;
    // shader pahalı (piksel başına birkaç kez arka plan örneklemesi): çözünürlüğü sınırla
    const MAX_PIXELS = 1500000;
    let scale = Math.min(window.devicePixelRatio || 1, 1.5);
    const wanted = r.width * r.height * scale * scale;
    if (wanted > MAX_PIXELS) scale *= Math.sqrt(MAX_PIXELS / wanted);
    dpr = scale;
    const nw = Math.max(1, Math.round(r.width * dpr));
    const nh = Math.max(1, Math.round(r.height * dpr));
    if (nw === w && nh === h) return;
    w = nw; h = nh;
    canvas.width = w; canvas.height = h;
    gl.viewport(0, 0, w, h);
  }

  const state = {
    lx: 0.5, ly: 0.4,          // ışık (0..1, alana göre)
    tx: 0.5, ty: 0.4,
    active: 0, tActive: 0,
    tiltX: 0, tiltY: 0,
    tTiltX: 0, tTiltY: 0
  };

  function setPointer(clientX, clientY) {
    const r = host.getBoundingClientRect();
    if (!r.width || !r.height) return;
    state.tx = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    state.ty = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
    state.tActive = 1;
    state.tTiltY = (state.tx - 0.5) * 26;     // logo 3D eğimi
    state.tTiltX = -(state.ty - 0.5) * 22;
  }

  function clearPointer() {
    state.tActive = 0;
    state.tTiltX = 0;
    state.tTiltY = 0;
  }

  host.addEventListener('pointermove', (e) => setPointer(e.clientX, e.clientY), { passive: true });
  host.addEventListener('pointerenter', (e) => setPointer(e.clientX, e.clientY), { passive: true });
  host.addEventListener('pointerleave', clearPointer, { passive: true });
  host.addEventListener('pointerdown', (e) => setPointer(e.clientX, e.clientY), { passive: true });

  // dokunmatik: ışık otomatik dolaşsın
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    }, { threshold: 0.01 }).observe(host);
  }

  const start = performance.now();
  let raf = 0;

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!visible) return;

    resize();

    const time = (now - start) / 1000;

    // otomatik ışık (dokunmatik / imleç yokken)
    if (coarse || state.active < 0.02) {
      state.tx = 0.5 + 0.32 * Math.cos(time * 0.42);
      state.ty = 0.46 + 0.22 * Math.sin(time * 0.31);
      if (!coarse) state.tActive = 0.85;
    }

    const k = 0.12;
    state.lx += (state.tx - state.lx) * k;
    state.ly += (state.ty - state.ly) * k;
    state.active += (state.tActive - state.active) * 0.08;
    state.tiltX += (state.tTiltX - state.tiltX) * 0.1;
    state.tiltY += (state.tTiltY - state.tiltY) * 0.1;

    if (logo) {
      logo.style.setProperty('--rx', state.tiltX.toFixed(2) + 'deg');
      logo.style.setProperty('--ry', state.tiltY.toFixed(2) + 'deg');
    }

    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uTime, reduced ? 0 : time);
    gl.uniform2f(uLight, state.lx * w, (1 - state.ly) * h);
    gl.uniform1f(uActive, state.active);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  raf = requestAnimationFrame(frame);

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pagehide', () => cancelAnimationFrame(raf));
})();
