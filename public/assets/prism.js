/* ═══════════════════════════════════════════════════════════════════════
   SwanChanger — Obsidian Prism
   ---------------------------------------------------------------------------
   Hero'daki cam prizma vitrini:
     · 2B katman  : ışık huzmesi + üçgen içinde/sonrası kırılma (dispersiyon)
                     — 72 dalga boyu, gerçek Snell kırılması, toz zerreleri.
     · 3B katman  : three.js ile gerçek cam prizma (ExtrudeGeometry + bevel),
                     içten yansıma (TIR), ortam (stüdyo) yansıması, emilim.
     · Marka      : kuğu logosu + SWANCHANGER yazısı (fareye göre 3B eğim +
                     ayna yansıması).
   Referans: clashgear scan prizması; SwanChanger "Obsidian Purple" temasına
   uyarlandı (mor stüdyo ışıkları, mor cam emilimi, #0a0812 zemin).
   WebGL2/three.js yoksa 2B katman tek başına çalışır (sayfa bozulmaz).
   ═══════════════════════════════════════════════════════════════════════ */

const host = document.querySelector('[data-prism]');
const canvasGL = host && host.querySelector('[data-prism-canvas]');   // three.js
const canvas2D = host && host.querySelector('[data-prism-light]');    // ışık katmanı
const brand = host && host.querySelector('.prism-brand');
const logo = host && host.querySelector('.prism-logo');

if (host && canvasGL && canvas2D) {
  /* ── küçük 2B vektör yardımcıları ───────────────────────────────────── */
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const norm = (a) => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };

  /* ── spektrum: dalga boyu (nm) → RGB ─────────────────────────────────── */
  function wavelengthToRgb(nm) {
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
    else { r = 1; }

    const f = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40
      : nm > 680 ? 0.3 + 0.7 * (700 - nm) / 20 : 1;

    return [Math.max(0, r * f), Math.max(0, g * f), Math.max(0, b * f)];
  }

  const SPECTRUM_N = 72;
  const NM_MIN = 410, NM_MAX = 695;
  const wavelengthAt = (i) => NM_MIN + (NM_MAX - NM_MIN) * i / (WAVES - 1);
  const iorAt = (nm) => 1.2 + 0.1 / Math.pow(nm / 1000, 2);   // kısa dalga = çok kırılır

  /* zayıf cihazlarda daha az dalga boyu (daha az ışın hesabı) */
  const WEAK = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const WAVES = WEAK ? 24 : SPECTRUM_N;
  const FRAME_CAP = WEAK ? 30 : 45;      // saniyede en fazla kare

  /* her dalga boyu için: vivid (dolgu), core (çizgi), weight (parlaklık) */
  const SPECTRUM = (() => {
    const raw = Array.from({ length: WAVES }, (_, i) => wavelengthToRgb(wavelengthAt(i)));
    const total = raw.reduce((s, c) => [s[0] + c[0], s[1] + c[1], s[2] + c[2]], [0, 0, 0]);
    return raw.map((c) => {
      const n = [c[0] / total[0], c[1] / total[1], c[2] / total[2]];
      const w = Math.max(n[0], n[1], n[2]) || 1e-6;
      return {
        vivid: n.map((v) => Math.round(Math.min(1, v * 1.15) * 255)),
        core: n.map((v) => Math.round(v / w * 255)),
        weight: w
      };
    });
  })();

  /* ── 2B üçgen (ışık katmanı için) ───────────────────────────────────── */
  function makeTriangle(cx, cy, size) {
    const r = size / Math.sqrt(3);
    const top = [cx, cy - r];
    const right = [cx + size / 2, cy + r / 2];
    const left = [cx - size / 2, cy + r / 2];
    const pts = [top, right, left];

    const normals = [[top, right], [right, left], [left, top]].map(([a, b]) => {
      const edge = sub(b, a);
      let n = norm([edge[1], -edge[0]]);
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      /* normal merkezden dışarı bakmalı */
      if (dot(n, sub(mid, [cx, cy])) < 0) n = [-n[0], -n[1]];
      return n;
    });

    return { pts, normals, S: size, cx, cy };
  }

  const edgeOf = (tri, i) => [tri.pts[i], tri.pts[(i + 1) % 3]];

  /* ışın–üçgen kesişimi: en yakın yüzü bulur */
  function intersect(tri, origin, dir, skip) {
    let best = null;
    for (let i = 0; i < 3; i++) {
      if (i === skip) continue;
      const [a, b] = edgeOf(tri, i);
      const e = sub(b, a);
      const den = dir[0] * e[1] - dir[1] * e[0];
      if (Math.abs(den) < 1e-9) continue;
      const ao = sub(a, origin);
      const t = (ao[0] * e[1] - ao[1] * e[0]) / den;
      const s = (ao[0] * dir[1] - ao[1] * dir[0]) / den;
      if (t > 1e-4 && s >= 0 && s <= 1 && (!best || t < best.t)) {
        best = { k: i, t, p: add(origin, dir, t) };
      }
    }
    return best;
  }

  /* ışını üçgenin içinden/üzerinden geçirir: kırılma + yansıma + TIR */
  function traceRay(tri, origin, dir, ior, intensity) {
    const waves = [];

    const walk = (o, d, s, inside, key, segs, entryEdge, depth) => {
      const hit = intersect(tri, o, d, entryEdge);

      if (!hit) {                                   // üçgenden kaçtı → dış segment
        waves.push({ key: key || 'miss', segs: [...segs, { a: o, b: add(o, d, intensity), e: s, inside, out: true }] });
        return;
      }

      const seg = { a: o, b: hit.p, e: s, inside, out: false };
      const stack = [...segs, seg];

      if (depth >= 7) { waves.push({ key, segs: stack }); return; }

      const face = tri.normals[hit.k];
      const n = inside ? [-face[0], -face[1]] : face;
      const n1 = inside ? ior : 1;
      const n2 = inside ? 1 : ior;
      const eta = n1 / n2;
      const cosI = -dot(n, d);
      const k = 1 - eta * eta * (1 - cosI * cosI);

      if (k < 0) {                                  // tam iç yansıma
        walk(hit.p, norm(add(d, n, 2 * cosI)), s, inside, `${key}R${hit.k}`, stack, hit.k, depth + 1);
        return;
      }

      const refr = norm(add([d[0] * eta, d[1] * eta], n, eta * cosI - Math.sqrt(k)));
      const refl = norm(add(d, n, 2 * cosI));

      /* Fresnel: s- ve p-polarizasyon yansıma genlikleri */
      const root = Math.sqrt(k);
      const rs = (n1 * cosI - n2 * root) / (n1 * cosI + n2 * root);
      const rp = (n1 * root - n2 * cosI) / (n1 * root + n2 * cosI);
      const reflect = (rs * rs + rp * rp) / 2;

      if (s * (1 - reflect) > 0.08)                // kırılan ışık
        walk(hit.p, refr, s * (1 - reflect), !inside, `${key}T${hit.k}`, stack, hit.k, depth + 1);
      if (s * reflect > 0.12)                      // yansıyan ışık
        walk(hit.p, refl, s * reflect, inside, `${key}R${hit.k}`, stack, hit.k, depth + 1);
    };

    walk(origin, dir, 1, false, '', [], -1, 0);
    return waves;
  }

  /* ışık huzmesi: imleç yönüne göre üçgenin kenarına düşen giriş noktası */
  function beamSetup(tri, mouseX, mouseY, length) {
    const angle = (mouseY < 0.5
      ? -35 + mouseY / 0.5 * 95
      : 60 + 15 * ((mouseY - 0.5) / 0.5)) * Math.PI / 180;

    const inward = [-tri.normals[0][0], -tri.normals[0][1]];
    const dir = norm([
      inward[0] * Math.cos(angle) - inward[1] * Math.sin(angle),
      inward[0] * Math.sin(angle) + inward[1] * Math.cos(angle)
    ]);

    const [a, b] = edgeOf(tri, 0);
    const t = 0.08 + 0.84 * mouseX;
    const entry = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

    return { src: add(entry, dir, -length), dir, entry };
  }

  /* ── ışık katmanının çizimi ─────────────────────────────────────────── */
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;

  function segmentGradient(ctx, from, to, color, alpha) {
    const g = ctx.createLinearGradient(from[0], from[1], to[0], to[1]);
    g.addColorStop(0, rgba(color, alpha));
    g.addColorStop(0.3, rgba(color, alpha * 0.75));
    g.addColorStop(0.7, rgba(color, alpha * 0.25));
    g.addColorStop(1, rgba(color, 0));
    return g;
  }

  function drawLight(ctx, state) {
    const { waves, tri, src, entry, motes, time, scale, mobile, map } = state;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const s0 = map(src), e0 = map(entry);
    const w = mobile ? 0.8 : 1;

    /* ışık huzmesi: geniş parıltı + parlak çekirdek */
    ctx.strokeStyle = 'rgba(255,255,255,0.30)';
    ctx.lineWidth = 12 * w * scale;
    ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(e0[0], e0[1]); ctx.stroke();

    ctx.strokeStyle = 'rgba(255,255,255,1)';
    ctx.lineWidth = 4.5 * w * scale;
    ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(e0[0], e0[1]); ctx.stroke();

    /* huzme boyunca uçuşan toz zerreleri */
    const dx = src[0] - entry[0], dy = src[1] - entry[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;

    for (const m of motes) {
      const d = m.t * Math.min(len, 900);
      const spread = 4 + m.t * 70;
      const p = map([entry[0] + dx / len * d + nx * m.off * spread,
                     entry[1] + dy / len * d + ny * m.off * spread]);
      ctx.fillStyle = `rgba(255,255,255,${(0.3 + 0.7 * (0.5 + 0.5 * Math.sin(time * 2.2 + m.phase))) * 0.75})`;
      ctx.beginPath(); ctx.arc(p[0], p[1], m.r * scale, 0, Math.PI * 2); ctx.fill();
    }

    /* kırılma dalgaları: aynı "key"teki dalgalar bir şerit oluşturur
       (waves[dalga boyu][dalga] → {key, segs[]}) */
    const groups = new Map();
    waves.forEach((list, i) => {
      for (const wave of list) {
        let bucket = groups.get(wave.key);
        if (!bucket) { bucket = new Array(WAVES); groups.set(wave.key, bucket); }
        bucket[i] = bucket[i] || wave;
      }
    });

    for (const list of groups.values()) {
      const depth = list.reduce((m, item) => Math.max(m, item ? item.segs.length : 0), 0);

      for (let layer = 1; layer < depth; layer++) {
        /* şerit dolgusu */
        for (let i = 0; i < WAVES - 1; i++) {
          const a = list[i] && list[i].segs[layer];
          const b = list[i + 1] && list[i + 1].segs[layer];
          if (!a || !b) continue;

          const pa = map(a.a), pb = map(a.b), pc = map(b.b), pd = map(b.a);
          const alpha = ((a.e + b.e) / 2) * (a.inside ? 0.5 : 0.78);
          const color = SPECTRUM[i].vivid;

          ctx.fillStyle = a.out ? segmentGradient(ctx, pa, pb, color, alpha) : rgba(color, alpha);
          ctx.beginPath();
          ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]);
          ctx.lineTo(pc[0], pc[1]); ctx.lineTo(pd[0], pd[1]);
          ctx.closePath(); ctx.fill();
        }

        /* şerit çizgisi (spektrumun saf rengi) */
        for (let i = 0; i < WAVES; i++) {
          const seg = list[i] && list[i].segs[layer];
          if (!seg) continue;
          const pa = map(seg.a), pb = map(seg.b);
          const spec = SPECTRUM[i];
          const alpha = spec.weight * seg.e * 2.2;

          ctx.strokeStyle = seg.out ? segmentGradient(ctx, pa, pb, spec.core, alpha) : rgba(spec.core, alpha);
          ctx.lineWidth = (seg.inside ? 4 : 3.4) * scale;
          ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
        }
      }
    }

    /* giriş noktasında parlama */
    const mid = waves[Math.floor(WAVES / 2)] || [];
    const seen = new Set();
    for (const wave of mid) {
      for (const seg of wave.segs) {
        if (seg.out) continue;
        const p = seg.b;
        const key = `${Math.round(p[0])},${Math.round(p[1])}`;
        if (seen.has(key)) continue;
        seen.add(key);

        let bestEdge = 0, bestDist = Infinity;
        for (let i = 0; i < 3; i++) {
          const [a, b] = edgeOf(tri, i);
          const ex = b[0] - a[0], ey = b[1] - a[1];
          const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * ex + (p[1] - a[1]) * ey) / (ex * ex + ey * ey)));
          const d = Math.hypot(a[0] + ex * t - p[0], a[1] + ey * t - p[1]);
          if (d < bestDist) { bestDist = d; bestEdge = i; }
        }

        const [ea, eb] = edgeOf(tri, bestEdge);
        const pa = map(p), eaPx = map(ea), ebPx = map(eb);
        const glow = ctx.createRadialGradient(pa[0], pa[1], 0, pa[0], pa[1], 0.2 * tri.S * scale);
        glow.addColorStop(0, 'rgba(255,255,255,0.9)');
        glow.addColorStop(1, 'rgba(255,255,255,0)');

        ctx.strokeStyle = glow;
        ctx.lineWidth = 2 * scale;
        ctx.beginPath(); ctx.moveTo(eaPx[0], eaPx[1]); ctx.lineTo(ebPx[0], ebPx[1]); ctx.stroke();

        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(pa[0], pa[1], 2.6 * scale, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.restore();
  }

  /* ── parıltı (bloom): ışık katmanını üç kademe bulanıklaştır ───────── */
  const bloomCanvases = [];
  let canBlur = null;

  function detectBlur(ctx) {
    if (canBlur === null) {
      ctx.filter = 'blur(2px)';
      canBlur = ctx.filter === 'blur(2px)';
      ctx.filter = 'none';
    }
    return canBlur;
  }

  function drawBloom(ctx, src, scale) {
    const w = ctx.canvas.width, h = ctx.canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';

    const layers = [[34, 0.6, 16], [12, 0.9, 6], [3.2, 1, 2]];

    if (detectBlur(ctx)) {
      for (const [blur, alpha, ] of layers) {
        ctx.filter = `blur(${blur * scale}px)`;
        ctx.globalAlpha = alpha;
        ctx.drawImage(src, 0, 0);
      }
      ctx.filter = 'none';
    } else {
      layers.forEach(([, alpha, div], i) => {
        let small = bloomCanvases[i];
        if (!small) { small = document.createElement('canvas'); bloomCanvases[i] = small; }
        const sw = Math.max(1, Math.round(w / div));
        const sh = Math.max(1, Math.round(h / div));
        if (small.width !== sw || small.height !== sh) { small.width = sw; small.height = sh; }
        const sctx = small.getContext('2d');
        sctx.clearRect(0, 0, sw, sh);
        sctx.imageSmoothingEnabled = true;
        sctx.drawImage(src, 0, 0, sw, sh);
        ctx.imageSmoothingEnabled = true;
        ctx.globalAlpha = alpha;
        ctx.drawImage(small, 0, 0, w, h);
      });
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ── three.js parçası (dinamik import: yüklenemezse 2B yedeğe düşer) ── */
  let THREE = null;
  try {
    THREE = await import('/assets/three.module.js');
  } catch (err) {
    console.warn('[prism] three.js yüklenemedi, 2B katman kullanılacak:', err);
  }

  const {
    E: Shape, M: WebGLRenderer, O: Vector2, T: ShaderMaterial,
    _: OrthographicCamera, c: UnsignedByteType, f: RepeatWrapping,
    g: Mesh, h: Matrix4, j: WebGLRenderTarget, k: Vector3,
    o: ExtrudeGeometry, r: CanvasTexture, v: PerspectiveCamera,
    w: Group, y: PlaneGeometry
  } = THREE || {};

  /* ── shader'lar ──────────────────────────────────────────────────────── */
  const SHADER_HELPERS = `
    vec3 srgbToLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
    vec3 linearToSrgb(vec3 c) { c = max(c, 0.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    float panel(vec3 d, vec3 c, vec2 size, float feather) {
      float k = dot(d, c);
      if (k <= 0.0) return 0.0;
      vec3 t = normalize(cross(abs(c.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0), c));
      vec3 b = cross(c, t);
      vec2 uv = vec2(dot(d, t), dot(d, b)) / k;
      vec2 q = abs(uv) - size * 0.5;
      float dist = max(q.x, q.y);
      return 1.0 - smoothstep(-feather, feather, dist);
    }
    /* Obsidian stüdyo: koyu oda, mor-menenşe yumuşak kutular, açık zemin */
    vec3 studio(vec3 d) {
      d = normalize(d);
      vec3 c = vec3(0.010);
      c = mix(c, vec3(0.016), smoothstep(0.0, -0.6, d.y));
      c *= mix(1.0, 0.6, smoothstep(0.0, -1.0, d.z));
      /* sol softbox — hafif menekşe */
      c += panel(d, normalize(vec3(-0.82, 0.08, 0.57)), vec2(1.35, 1.1), 0.22) * vec3(0.86, 0.78, 1.0) * 0.013;
      /* zemin — ılık */
      c += panel(d, normalize(vec3(0.0, -0.707, 0.707)), vec2(0.38, 0.62), 0.18) * vec3(1.0, 0.97, 0.91) * 0.22;
      /* arka kenar — mavi-mor parlaklık */
      c += panel(d, normalize(vec3(0.612, 0.354, 0.707)), vec2(0.5, 0.16), 0.035) * vec3(0.74, 0.80, 1.0) * 20.0;
      /* obsidian mor ambient */
      c += vec3(0.486, 0.227, 0.929) * 0.004;
      c = c / (1.0 + c);
      c = pow(c, vec3(1.0 / 2.2));
      return srgbToLinear(c) * 2.3;
    }`;

  const SHADER_PLANES = `
    uniform vec4 uPlanes[5]; // xyz: dış normal, w: düzlem ofseti
    float exitPlane(vec3 p, vec3 dir, int skip, out int which) {
      float best = 1e9; which = -1;
      for (int i = 0; i < 5; i++) {
        if (i == skip) continue;
        float den = dot(uPlanes[i].xyz, dir);
        if (den > 1e-4) {
          float t = (uPlanes[i].w - dot(uPlanes[i].xyz, p)) / den;
          if (t > 0.01 && t < best) { best = t; which = i; }
        }
      }
      return best;
    }`;

  const VERTEX_PRISM = `
    varying vec3 vWorld;
    varying vec3 vNormal;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      vNormal = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`;

  /* arka yüzler: içten yansıma + stüdyo ortamı */
  const FRAGMENT_BACK = `
    uniform float uIor;
    uniform float uF0;
    uniform float uRefl;
    varying vec3 vWorld;
    varying vec3 vNormal;
    ${SHADER_HELPERS}
    ${SHADER_PLANES}
    void main() {
      vec3 V = normalize(vWorld - cameraPosition);
      vec3 N = normalize(vNormal);
      vec3 dir = V;
      vec3 p = vWorld;
      vec3 nIn = -N;
      int skip = -1;
      float w = 1.0;
      vec3 col = vec3(0.0);
      bool escaped = false;
      for (int b = 0; b < 3; b++) {
        vec3 t = refract(dir, nIn, uIor);
        float cosi = clamp(dot(-dir, nIn), 0.0, 1.0);
        float F = uF0 + (1.0 - uF0) * pow(1.0 - cosi, 5.0);
        if (dot(t, t) > 0.0) {
          col += studio(t) * (1.0 - F);
          w = F;
          escaped = true;
          break;
        }
        dir = reflect(dir, nIn);
        int which;
        float d = exitPlane(p, dir, skip, which);
        if (which < 0) break;
        p += dir * d;
        nIn = -uPlanes[which].xyz;
        skip = which;
      }
      float weight = escaped ? w : 1.0;
      gl_FragColor = vec4(col * uRefl * weight, weight * 0.5);
    }`;

  /* ön yüzler: arka planın kırılması + emilim + yansıma */
  const FRAGMENT_FRONT = `
    uniform sampler2D tScene;
    uniform mat4 uViewProj;
    uniform float uIor;
    uniform float uF0;
    uniform float uRefl;
    uniform vec3 uAbsorb;
    varying vec3 vWorld;
    varying vec3 vNormal;
    ${SHADER_HELPERS}
    ${SHADER_PLANES}
    void main() {
      vec3 V = normalize(vWorld - cameraPosition);
      vec3 N = normalize(vNormal);
      float facing = clamp(dot(-V, N), 0.0, 1.0);
      float F = uF0 + (1.0 - uF0) * pow(1.0 - facing, 5.0);
      vec3 env = studio(reflect(V, N));
      vec3 T = refract(V, N, 1.0 / uIor);
      if (dot(T, T) == 0.0) T = reflect(V, N);
      int which;
      float dist = exitPlane(vWorld, T, -1, which);
      if (which < 0) dist = 0.0;
      vec3 exitP = vWorld + T * dist;
      vec4 clip = uViewProj * vec4(exitP, 1.0);
      vec2 uv = clip.xy / clip.w * 0.5 + 0.5;
      vec3 trans = texture2D(tScene, clamp(uv, 0.001, 0.999)).rgb * exp(-uAbsorb * dist);
      vec3 col = trans * (1.0 - F) + env * uRefl * F;
      col += smoothstep(0.5, 0.82, lum(env)) * clamp(uRefl * 0.4, 0.0, 0.7) * (0.65 + 0.35 * pow(1.0 - facing, 1.5));
      vec3 over = max(col - 0.8, 0.0);
      col = min(col, 0.8) + over / (1.0 + over * 5.0);
      gl_FragColor = vec4(linearToSrgb(col), 1.0);
    }`;

  const VERTEX_QUAD = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

  /* ışık katmanının ekrana bindirilmesi (screen blend) */
  const FRAGMENT_LIGHT = `
    uniform sampler2D tLight; uniform vec3 uBg; varying vec2 vUv;
    ${SHADER_HELPERS}
    void main() {
      vec4 L = texture2D(tLight, vUv);
      vec3 s = 1.0 - (1.0 - uBg) * (1.0 - L.rgb * L.a);
      gl_FragColor = vec4(srgbToLinear(s), 1.0);
    }`;

  const FRAGMENT_SCENE = `
    uniform sampler2D tScene; varying vec2 vUv;
    ${SHADER_HELPERS}
    void main() { gl_FragColor = vec4(linearToSrgb(texture2D(tScene, vUv).rgb), 1.0); }`;

  /* ── geometri: yuvarlatılmış üçgen prizma ───────────────────────────── */
  function mergeVertices(geometry, tolerance = 1e-4) {
    tolerance = Math.max(tolerance, Number.EPSILON);
    const hash = {};
    const index = geometry.getIndex();
    const position = geometry.getAttribute('position');
    const count = index ? index.count : position.count;
    const names = Object.keys(geometry.attributes);
    const copies = {};
    const morphs = {};
    const out = [];
    const getters = ['getX', 'getY', 'getZ', 'getW'];
    const setters = ['setX', 'setY', 'setZ', 'setW'];

    for (const name of names) {
      const attr = geometry.attributes[name];
      copies[name] = new attr.constructor(new attr.array.constructor(attr.count * attr.itemSize), attr.itemSize, attr.normalized);
      const morph = geometry.morphAttributes[name];
      if (morph) {
        morphs[name] = morphs[name] || [];
        morph.forEach((m, i) => {
          const data = new m.array.constructor(m.count * m.itemSize);
          morphs[name][i] = new m.constructor(data, m.itemSize, m.normalized);
        });
      }
    }

    const precision = tolerance * 0.5;
    const multiplier = 10 ** Math.log10(1 / tolerance);
    const offset = precision * multiplier;

    for (let i = 0; i < count; i++) {
      const vi = index ? index.getX(i) : i;
      let key = '';
      for (const name of names) {
        const attr = geometry.attributes[name];
        for (let c = 0; c < attr.itemSize; c++) {
          key += `${Math.round(attr[getters[c]](vi) * multiplier + offset)},`;
        }
      }

      if (key in hash) {
        out.push(hash[key]);
      } else {
        for (const name of names) {
          const attr = geometry.attributes[name];
          const copy = copies[name];
          const morph = geometry.morphAttributes[name];
          const morphCopy = morphs[name];
          for (let c = 0; c < attr.itemSize; c++) {
            const g = getters[c], s = setters[c];
            copy[s](vi, attr[g](vi));
            if (morph) for (let m = 0; m < morph.length; m++) morphCopy[m][s](vi, morph[m][g](vi));
          }
        }
        hash[key] = out.length;
        out.push(out.length);
        out.length;
      }
    }

    const merged = geometry.clone();
    for (const name of names) {
      const attr = copies[name];
      merged.setAttribute(name, new attr.constructor(attr.array.slice(0, out.length * attr.itemSize), attr.itemSize, attr.normalized));
      if (name in morphs) {
        merged.morphAttributes[name] = [];
        morphs[name].forEach((m, i) => {
          const data = m.array.slice(0, out.length * m.itemSize);
          merged.morphAttributes[name][i] = new m.constructor(data, m.itemSize, m.normalized);
        });
      }
    }
    merged.setIndex(out);
    return merged;
  }

  function buildPrism(size) {
    const depth = size * 0.3 / 0.57;
    const bevel = Math.max(1.5, size * 0.008 / 0.57);
    const radius = 2 * (size / (2 * Math.sqrt(3)) - bevel);

    const shape = new Shape();
    const pts = [0, 1, 2].map((i) => {
      const a = Math.PI / 2 + i * 2 * Math.PI / 3;
      return new Vector2(Math.cos(a) * radius, Math.sin(a) * radius);
    });

    const bevelSize = bevel * 2;
    pts.forEach((p, i) => {
      const next = pts[(i + 2) % 3];
      const prev = pts[(i + 1) % 3];
      const a = p.clone().add(next.clone().sub(p).setLength(bevelSize * 1.7));
      const b = p.clone().add(prev.clone().sub(p).setLength(bevelSize * 1.7));
      if (i === 0) shape.moveTo(a.x, a.y); else shape.lineTo(a.x, a.y);
      shape.quadraticCurveTo(p.x, p.y, b.x, b.y);
    });
    shape.closePath();

    let geo = new ExtrudeGeometry(shape, {
      depth: depth - 2 * bevel,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 4,
      curveSegments: 4,
      steps: 1
    });
    geo.translate(0, 0, -(depth - 2 * bevel) / 2);
    geo.deleteAttribute('normal');
    geo.deleteAttribute('uv');
    geo = mergeVertices(geo, 0.001);
    geo.computeVertexNormals();

    /* analitik düzlemler: 3 kenar + 2 kapak (normal, ofset) */
    const inradius = size / (2 * Math.sqrt(3));
    const nx = Math.cos(Math.PI / 6), ny = Math.sin(Math.PI / 6);
    const planes = new Float32Array([
      nx, ny, 0, inradius,
      0, -1, 0, inradius,
      -nx, ny, 0, inradius,
      0, 0, 1, depth / 2,
      0, 0, -1, depth / 2
    ]);

    return { geo, planes, depth };
  }

  /* ── 3B sahne ────────────────────────────────────────────────────────── */
  function createScene(lightCanvas, glCanvas, bg) {
    const renderer = new WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.autoClear = false;
    renderer.toneMapping = 0;

    const camera = new PerspectiveCamera(48, 1, 1, 1e4);
    const lightTexture = new CanvasTexture(lightCanvas);
    lightTexture.colorSpace = '';
    lightTexture.minFilter = RepeatWrapping;
    lightTexture.generateMipmaps = false;

    const target = new WebGLRenderTarget(2, 2, { type: UnsignedByteType, depthBuffer: true });

    const quad = new PlaneGeometry(2, 2);
    const quadCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const lightMaterial = new ShaderMaterial({
      vertexShader: VERTEX_QUAD,
      fragmentShader: FRAGMENT_LIGHT,
      uniforms: { tLight: { value: lightTexture }, uBg: { value: new Vector3(bg[0], bg[1], bg[2]) } },
      depthTest: false,
      depthWrite: false
    });

    const sceneMaterial = new ShaderMaterial({
      vertexShader: VERTEX_QUAD,
      fragmentShader: FRAGMENT_SCENE,
      uniforms: { tScene: { value: target.texture } },
      depthTest: false,
      depthWrite: false
    });

    const lightGroup = new Group(); lightGroup.add(new Mesh(quad, lightMaterial));
    const sceneGroup = new Group(); sceneGroup.add(new Mesh(quad, sceneMaterial));

    const f0 = Math.pow(0.645 / 2.645, 2);
    const baseUniforms = () => ({
      uIor: { value: 1.645 },
      uF0: { value: f0 },
      uRefl: { value: 2.75 },
      uPlanes: { value: new Float32Array(20) }
    });

    const backMaterial = new ShaderMaterial({
      vertexShader: VERTEX_PRISM,
      fragmentShader: FRAGMENT_BACK,
      uniforms: baseUniforms(),
      side: 1, transparent: true, depthWrite: false,
      blending: 5, blendSrc: 201, blendDst: 205
    });

    const frontMaterial = new ShaderMaterial({
      vertexShader: VERTEX_PRISM,
      fragmentShader: FRAGMENT_FRONT,
      side: 0,
      uniforms: {
        ...baseUniforms(),
        tScene: { value: target.texture },
        uViewProj: { value: new Matrix4() },
        uAbsorb: { value: new Vector3(0.78, 0.62, 1.0) }   // mor cam: yeşil/sarı soğurulur
      }
    });

    const backGroup = new Group();
    const frontGroup = new Group();

    let prism = null;
    let lastSize = 0;

    function rebuild(size) {
      if (Math.abs(size - lastSize) < 0.5) return;
      lastSize = size;
      if (prism) { prism.geometry.dispose(); backGroup.remove(prism); frontGroup.remove(prism); }

      const built = buildPrism(size);
      prism = built.geo;

      backMaterial.uniforms.uPlanes.value = built.planes;
      frontMaterial.uniforms.uPlanes.value = built.planes;

      backGroup.add(new Mesh(prism, backMaterial));
      frontGroup.add(new Mesh(prism, frontMaterial));

      const absorb = 0.57 / size;
      frontMaterial.uniforms.uAbsorb.value.set(0.78 * absorb, 0.62 * absorb, 1.0 * absorb);
    }

    const layout = { W: 1, H: 1, dpr: 1, cx: 0, cy: 0, S: 100 };

    function resize(next) {
      Object.assign(layout, next);
      renderer.setPixelRatio(layout.dpr);
      renderer.setSize(layout.W, layout.H, false);
      target.setSize(Math.round(layout.W * layout.dpr), Math.round(layout.H * layout.dpr));
      camera.aspect = layout.W / layout.H;
      camera.setViewOffset(layout.W, layout.H, layout.W / 2 - layout.cx, layout.H / 2 - layout.cy, layout.W, layout.H);
      rebuild(layout.S);
    }

    function place(x, y) {
      layout.cx = x; layout.cy = y;
      camera.setViewOffset(layout.W, layout.H, layout.W / 2 - x, layout.H / 2 - y, layout.W, layout.H);
    }

    function aim(x, y) {
      const distance = layout.H / 2 / Math.tan(24 * Math.PI / 180);
      const yaw = x * 3.5 * Math.PI / 180;
      const pitch = -y * 3.5 * Math.PI / 180;
      camera.position.set(
        distance * Math.sin(yaw) * Math.cos(pitch),
        distance * Math.sin(pitch),
        distance * Math.cos(yaw) * Math.cos(pitch)
      );
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
    }

    const tmp = new Vector3();
    function project(x, y) {
      tmp.set(x - layout.cx, -(y - layout.cy), 0).project(camera);
      return [(tmp.x * 0.5 + 0.5) * layout.W, (1 - (tmp.y * 0.5 + 0.5)) * layout.H];
    }

    function render() {
      lightTexture.needsUpdate = true;
      frontMaterial.uniforms.uViewProj.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);

      renderer.setRenderTarget(target);
      renderer.setClearColor(0, 1);
      renderer.clear();
      renderer.render(lightGroup, quadCamera);
      renderer.render(backGroup, camera);

      renderer.setRenderTarget(null);
      renderer.clear();
      renderer.render(sceneGroup, quadCamera);
      renderer.clearDepth();
      renderer.render(frontGroup, camera);
    }

    function dispose() {
      if (prism) prism.geometry.dispose();
      [lightMaterial, sceneMaterial, backMaterial, frontMaterial].forEach((m) => m.dispose());
      quad.dispose();
      lightTexture.dispose();
      target.dispose();
      renderer.dispose();
    }

    return { resize, place, aim, project, render, dispose };
  }

  /* ── WebGL2 var mı? ──────────────────────────────────────────────────── */
  function hasWebGL2() {
    try { return !!document.createElement('canvas').getContext('webgl2'); }
    catch { return false; }
  }

  const BG = [10 / 255, 8 / 255, 18 / 255];       // #0a0812
  const force2D = new URLSearchParams(location.search).has('prism2d');
  const webgl = hasWebGL2() && THREE && !force2D;

  const light = document.createElement('canvas');
  const lightCtx = light.getContext('2d');
  const ctx2D = canvas2D.getContext('2d');

  let scene = null;
  if (webgl) {
    try {
      scene = createScene(canvas2D, canvasGL, BG);
      canvasGL.style.display = 'block';
      canvas2D.style.display = 'none';
    } catch (err) {
      console.warn('[prism] WebGL sahnesi kurulamadı, 2B yedeğe düşülüyor:', err);
      scene = null;
    }
  }
  if (!scene) {
    host.classList.add('no-webgl');
    canvasGL.style.display = 'none';
    canvas2D.style.display = 'block';
  }

  /* ── düzen ───────────────────────────────────────────────────────────── */
  const layout = { W: 1, H: 1, dpr: 1, cx: 0, cy: 0, S: 100, mobile: false, ldpr: 1 };

  function measure() {
    const rect = host.getBoundingClientRect();
    const W = Math.max(1, rect.width);
    const H = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const mobile = W < 820;

    let S, cx, cy;
    if (!mobile) {
      S = Math.min(W * 0.36, H * 0.62);
      cx = W * 0.68;
      cy = H * 0.52;
    } else {
      const brandBottom = brand ? (brand.getBoundingClientRect().bottom - rect.top) : 0;
      S = Math.min(W * 0.72, H * 0.4, 400);
      cx = W / 2;
      cy = Math.max(brandBottom + 26 + S * 0.62, (brandBottom + 26 + H) / 2);
    }

    const ldpr = (mobile ? Math.min(dpr, 1.5) : dpr) * 0.5;

    Object.assign(layout, { W, H, dpr, cx, cy, S, mobile, ldpr });

    light.width = Math.round(W * ldpr);
    light.height = Math.round(H * ldpr);
    canvas2D.width = Math.round(W * ldpr);
    canvas2D.height = Math.round(H * ldpr);

    scene?.resize(layout);
  }

  /* ── fare / dokunma takibi ───────────────────────────────────────────── */
  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  const aimState = { x: 0, y: 0, tx: 0, ty: 0 };
  let lastMove = -Infinity;
  let drift = { x: 0, y: 0, tilt: 0, pitch: 0, next: 0 };
  const driftNow = { x: 0, y: 0, bob: 0 };

  function trackPointer(clientX, clientY) {
    const rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ix = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const iy = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    pointer.tx = ix;
    pointer.ty = iy;
    if (!layout.mobile) { aimState.tx = ix * 2 - 1; aimState.ty = iy * 2 - 1; }
    lastMove = performance.now();
  }

  window.addEventListener('pointermove', (e) => { if (e.isPrimary) trackPointer(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('pointerdown', (e) => trackPointer(e.clientX, e.clientY), { passive: true });
  window.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) trackPointer(t.clientX, t.clientY); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { aimState.tx = 0; aimState.ty = 0; });

  /* ── animasyon döngüsü ───────────────────────────────────────────────── */
  const motes = Array.from({ length: 70 }, () => ({
    t: Math.random(),
    off: Math.random() * 2 - 1,
    speed: 0.02 + Math.random() * 0.05,
    phase: Math.random() * Math.PI * 2,
    r: 0.5 + Math.random() * 1.1
  }));

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = true;
  let running = false;
  let raf = 0;
  let last = performance.now();
  let lastDraw = 0;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) start(); else stop();
    }, { rootMargin: '140px' }).observe(host);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') start(); else stop();
  });

  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function start() {
    if (running || !visible || document.visibilityState !== 'visible') return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);

    /* kare hızı sınırı: zayıf cihazlarda gereksiz yük yok */
    if (now - lastDraw < 1000 / FRAME_CAP) return;
    lastDraw = now;

    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;

    /* imleç yokken (veya mobilde) prizma kendi kendine dolaşsın */
    const idle = !reduced && (layout.mobile || now - lastMove > 4000);
    if (idle) {
      if (now >= drift.next) {
        drift.x = (Math.random() * 2 - 1) * layout.S * 0.07;
        drift.y = (Math.random() * 2 - 1) * layout.S * 0.08;
        drift.tilt = (Math.random() * 2 - 1) * 0.8;
        drift.pitch = (Math.random() * 2 - 1) * 0.6;
        drift.next = now + 2600 + Math.random() * 2600;
      }
      if (!layout.mobile) { aimState.tx = drift.tilt; aimState.ty = drift.pitch; }
    } else {
      drift.next = 0; drift.x = 0; drift.y = 0;
    }

    const ease = 1 - 0.98 ** (dt * 60);
    driftNow.x += (drift.x - driftNow.x) * ease;
    driftNow.y += (drift.y - driftNow.y) * ease;
    driftNow.bob += (+!!idle - driftNow.bob) * ease;

    const smooth = 1 - 0.88 ** (dt * 60);
    const aimEase = 1 - (1 - (idle ? 0.02 : 0.08)) ** (dt * 60);
    pointer.x += (pointer.tx - pointer.x) * smooth;
    pointer.y += (pointer.ty - pointer.y) * smooth;
    aimState.x += (aimState.tx - aimState.x) * aimEase;
    aimState.y += (aimState.ty - aimState.y) * aimEase;

    const cx = layout.cx + driftNow.x;
    const cy = layout.cy + driftNow.y + Math.sin(now / 1000 * 1.15) * layout.S * 0.014 * driftNow.bob;

    scene?.place(cx, cy);
    scene?.aim(aimState.x, aimState.y);

    const tri = makeTriangle(cx, cy, layout.S);
    const beamLength = 1.5 * Math.hypot(layout.W, layout.H);
    const beam = beamSetup(tri, pointer.x, pointer.y, beamLength);

    const waves = [];
    for (let i = 0; i < WAVES; i++) {
      waves.push(traceRay(tri, beam.src, beam.dir, iorAt(wavelengthAt(i)), beamLength));
    }

    for (const m of motes) {
      m.t -= m.speed * dt * 0.25;
      if (m.t < 0) { m.t += 1; m.off = Math.random() * 2 - 1; }
    }

    const scale = layout.ldpr;
    const map = scene
      ? (p) => { const s = scene.project(p[0], p[1]); return [s[0] * scale, s[1] * scale]; }
      : (p) => [p[0] * scale, p[1] * scale];

    lightCtx.clearRect(0, 0, light.width, light.height);
    drawLight(lightCtx, {
      waves, tri, src: beam.src, entry: beam.entry, motes,
      time: now / 1000, scale, mobile: layout.mobile, map
    });

    drawBloom(ctx2D, light, scale);

    if (scene) {
      scene.render();
    } else {
      /* WebGL yoksa: 2B katman + üçgen konturu */
      ctx2D.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx2D.lineWidth = 1 * scale;
      ctx2D.beginPath();
      for (let i = 0; i < 3; i++) {
        const [a] = edgeOf(tri, i);
        const p = map(a);
        if (i === 0) ctx2D.moveTo(p[0], p[1]); else ctx2D.lineTo(p[0], p[1]);
      }
      ctx2D.closePath();
      ctx2D.stroke();
    }

    /* marka: logonun 3B eğimi */
    if (logo) {
      logo.style.setProperty('--rx', (-(pointer.y - 0.5) * 20).toFixed(2) + 'deg');
      logo.style.setProperty('--ry', ((pointer.x - 0.5) * 24).toFixed(2) + 'deg');
    }
  }

  /* ── başlat ──────────────────────────────────────────────────────────── */
  measure();
  window.addEventListener('resize', () => { measure(); }, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(() => measure()).observe(host);
  if (document.fonts?.ready) document.fonts.ready.then(() => measure()).catch(() => {});

  start();
}
