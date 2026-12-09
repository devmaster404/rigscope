/* Rigscope engine: cyberpunk flythrough source, frame-pacing pipeline, telemetry. Pure canvas 2D, no dependencies. */
'use strict';
const SW = 1280, SH = 720;

/* ---------- Source A: procedural cyberpunk flythrough (drawn at 1280x720) ---------- */
const hash = (a, b = 0) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const NEON = [[255, 46, 151], [0, 229, 255], [255, 140, 40], [150, 90, 255], [60, 255, 170]];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

class Scene {
  constructor() {
    this.cv = document.createElement('canvas'); this.cv.width = SW; this.cv.height = SH; this.ctx = this.cv.getContext('2d');
    this.b1 = document.createElement('canvas'); this.b1.width = 160; this.b1.height = 90;
    this.b2 = document.createElement('canvas'); this.b2.width = 64; this.b2.height = 36;
    this.cars = Array.from({ length: 46 }, (_, i) => ({ x: (hash(i, 1) - .5) * 26, y: 2.5 + hash(i, 2) * 12, z: hash(i, 3) * 120, v: 14 + hash(i, 4) * 26 * (hash(i, 7) > .5 ? 1 : -.6), c: hash(i, 5) > .5 ? 1 : 0, big: hash(i, 6) }));
    this.rain = Array.from({ length: 170 }, (_, i) => ({ x: hash(i, 11) * SW, y: hash(i, 12) * SH, s: .6 + hash(i, 13) }));
    this.dust = Array.from({ length: 70 }, (_, i) => ({ x: hash(i, 21) * SW, y: hash(i, 22) * SH, s: hash(i, 23), c: i % 5 }));
    this.fog = [60, 10, 90];
  }
  proj(x, y, z, cx, cy, hy) { const k = 640 / z; return [SW / 2 + (x - cx) * k, hy + (cy - y) * k]; }
  draw(t) {
    const c = this.ctx, hy = SH * .47, cx = Math.sin(t * .35) * 1.1, cy = 2.1 + (Math.sin(t * .13) + 1) * 1.3 + Math.sin(t * .9) * .1, travel = t * 22;
    c.save();
    // sky
    let g = c.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, '#07041a'); g.addColorStop(.55, '#2a0a55'); g.addColorStop(.85, '#b3126f'); g.addColorStop(1, '#ff8a3c');
    c.fillStyle = g; c.fillRect(0, 0, SW, hy + 2);
    for (let i = 0; i < 90; i++) { const a = .25 + hash(i, 31) * .6 * (.6 + .4 * Math.sin(t * 2 + i)); c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(hash(i, 32) * SW, hash(i, 33) * hy * .6, 1.4, 1.4); }
    // retro sun with slits
    const sx = SW * .5 + cx * -18, sr = 105; g = c.createLinearGradient(0, hy - sr * 1.7, 0, hy); g.addColorStop(0, '#ffe45e'); g.addColorStop(.5, '#ff5fa2'); g.addColorStop(1, '#ff2e97');
    c.fillStyle = g; c.beginPath(); c.arc(sx, hy - 20, sr, Math.PI, 0); c.fill();
    c.fillStyle = '#2a0a55'; for (let i = 0; i < 6; i++) c.fillRect(sx - sr, hy - 20 - sr + 28 + i * 16 + ((t * 8) % 16) * 0, sr * 2, 2 + i * 1.3);
    // distant skyline (2 parallax layers)
    for (let L = 0; L < 2; L++) { const col = L ? [28, 8, 60] : [48, 12, 88], sc = L ? 60 : 90; c.fillStyle = rgb(col);
      for (let i = -2; i < 34; i++) { const w = 26 + hash(i, 41 + L) * 36, h = 28 + hash(i, 43 + L) * (L ? 70 : 110), x = i * 42 - ((cx * sc + travel * .2 * (L + 1)) % 42) + (L ? 14 : 0);
        c.fillRect(x, hy - h, w, h + 2); if (hash(i, 45 + L) > .7) { c.fillStyle = rgb(NEON[(i + 5) % 5], .8); c.fillRect(x + w * .4, hy - h - 7, 2, 7); c.fillStyle = rgb(col); } } }
    // ground base
    g = c.createLinearGradient(0, hy, 0, SH); g.addColorStop(0, '#2a0a45'); g.addColorStop(.25, '#10051f'); g.addColorStop(1, '#07030f'); c.fillStyle = g; c.fillRect(0, hy, SW, SH - hy);
    // buildings, far -> near, both sides
    const N = 26, SP = 9, span = N * SP;
    for (let k = N - 1; k >= 0; k--) for (let side = -1; side <= 1; side += 2) {
      const seed = Math.floor((travel + k * SP) / span) * 997 + k * 13 + (side > 0 ? 7 : 0), z = ((k * SP - travel) % span + span) % span + 2.2,
        w = 5 + hash(seed, 1) * 7, h = 9 + hash(seed, 2) * 32 * (.45 + z / 300), d = 6 + hash(seed, 3) * 3, gx = 5.2 + hash(seed, 4) * 3, col = NEON[(hash(seed, 5) * 5) | 0], f = Math.min(1, z / 150);
      const xi = side * gx, xo = side * (gx + w), zn = z, zf = z + d;
      const base = mix([22, 14, 44], this.fog, f), edge = mix(col, this.fog, f * .9);
      const [a0x, a0y] = this.proj(xi, 0, zn, cx, cy, hy), [a1x, a1y] = this.proj(xi, h, zn, cx, cy, hy), [b0x, b0y] = this.proj(xo, 0, zn, cx, cy, hy), [b1x, b1y] = this.proj(xo, h, zn, cx, cy, hy);
      const [c0x, c0y] = this.proj(xi, 0, zf, cx, cy, hy), [c1x, c1y] = this.proj(xi, h, zf, cx, cy, hy);
      // inner (road-facing) face
      c.fillStyle = rgb(mix(base, col, .08)); c.beginPath(); c.moveTo(a0x, a0y); c.lineTo(a1x, a1y); c.lineTo(c1x, c1y); c.lineTo(c0x, c0y); c.closePath(); c.fill();
      // front face
      c.fillStyle = rgb(base); c.fillRect(Math.min(a0x, b0x), Math.min(a1y, b1y), Math.abs(b0x - a0x), Math.abs(a0y - a1y));
      // windows on inner face + front face (near buildings only)
      if (z < 90) {
        const rows = Math.min(16, (h / 2.4) | 0), cols = 4; c.fillStyle = rgb(mix(col, [255, 240, 200], .35), 1 - f);
        for (let r = 1; r < rows; r++) for (let q = 0; q < cols; q++) { if (hash(seed + r, q + 50) < .45 + .1 * Math.sin(t * .5 + r)) continue;
          const y0 = r * 2.4, y1 = y0 + 1.2, za = zn + (q + .2) * d / cols, zb = za + d / cols * .55;
          const p0 = this.proj(xi, y0, za, cx, cy, hy), p1 = this.proj(xi, y1, za, cx, cy, hy), p2 = this.proj(xi, y1, zb, cx, cy, hy), p3 = this.proj(xi, y0, zb, cx, cy, hy);
          c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.lineTo(p3[0], p3[1]); c.fill(); }
        const fw = Math.abs(b0x - a0x), fx = Math.min(a0x, b0x), fh = Math.abs(a0y - a1y), fy = Math.min(a1y, b1y);
        for (let r = 1; r < rows; r++) for (let q = 0; q < 6; q++) { if (hash(seed + r * 3, q + 90) < .55) continue; c.fillRect(fx + fw * (q + .2) / 6, fy + fh * (1 - (r * 2.4) / h) - 1, fw / 6 * .5, Math.max(1, fh / h * 1.1)); }
      }
      // neon edge + sign strip
      c.strokeStyle = rgb(edge, .95); c.lineWidth = Math.max(1, 90 / z); c.beginPath(); c.moveTo(a0x, a0y); c.lineTo(a1x, a1y); c.stroke();
      if (hash(seed, 6) > .45) { const sy = h * (.25 + hash(seed, 7) * .5), p0 = this.proj(xi, sy, zn + 1, cx, cy, hy), p1 = this.proj(xi, sy + 4.5, zn + 1, cx, cy, hy); c.strokeStyle = rgb(col, .25 * (1 - f)); c.lineWidth = Math.max(3, 260 / z); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); c.strokeStyle = rgb([255, 255, 255], .9 * (1 - f)); c.lineWidth = Math.max(1, 70 / z); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); }
      // rooftop beacon
      if (z < 110 && hash(seed, 8) > .5) { c.fillStyle = `rgba(255,60,60,${.4 + .6 * Math.abs(Math.sin(t * 3 + seed))})`; c.beginPath(); c.arc((a1x + b1x) / 2, Math.min(a1y, b1y) - 4, Math.max(1.5, 90 / z), 0, 6.3); c.fill(); }
    }
    // road
    const r0 = this.proj(-4.6, 0, 2.2, cx, cy, hy), r1 = this.proj(4.6, 0, 2.2, cx, cy, hy), r2 = this.proj(-4.6, 0, 400, cx, cy, hy), r3 = this.proj(4.6, 0, 400, cx, cy, hy);
    g = c.createLinearGradient(0, hy, 0, SH); g.addColorStop(0, '#2a0a45'); g.addColorStop(.12, '#0d0618'); g.addColorStop(1, '#05020a');
    c.fillStyle = g; c.beginPath(); c.moveTo(r2[0], r2[1]); c.lineTo(r3[0], r3[1]); c.lineTo(r1[0] + 2200, SH + 4); c.lineTo(r0[0] - 2200, SH + 4); c.closePath(); c.fill();
    // wet reflection: mirror the upper scene into the road
    c.save(); c.beginPath(); c.moveTo(r2[0], r2[1]); c.lineTo(r3[0], r3[1]); c.lineTo(r1[0] + 2200, SH); c.lineTo(r0[0] - 2200, SH); c.closePath(); c.clip();
    c.globalAlpha = .34; c.translate(0, hy * 2); c.scale(1, -1); c.drawImage(this.cv, 0, 0, SW, hy, 0, 0, SW, hy); c.restore();
    // dashed lane lines + neon road edges
    for (let lane = -1; lane <= 1; lane += 2) for (let k = 0; k < 60; k++) { const z0 = ((k * 6 - travel) % 360 + 360) % 360 + 2.2, p0 = this.proj(lane * 1.55, 0, z0, cx, cy, hy), p1 = this.proj(lane * 1.55, 0, z0 + 2.6, cx, cy, hy); c.strokeStyle = rgb(mix([255, 120, 190], this.fog, Math.min(1, z0 / 240)), .9); c.lineWidth = Math.max(.6, 120 / z0); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); }
    for (const [x, col] of [[-4.6, NEON[1]], [4.6, NEON[0]]]) { const p0 = this.proj(x, 0, 2.2, cx, cy, hy), p1 = this.proj(x, 0, 400, cx, cy, hy); c.strokeStyle = rgb(col, .85); c.lineWidth = 3; c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); }
    // ground traffic tail lights
    for (let i = 0; i < 12; i++) { const z = ((i * 31 - travel * (.55 + hash(i, 61) * .3)) % 300 + 300) % 300 + 8, x = (hash(i, 62) > .5 ? 1 : -1) * (1.5 + hash(i, 63) * 1.4), p = this.proj(x, .5, z, cx, cy, hy), s = Math.max(1.5, 200 / z); c.fillStyle = 'rgba(255,40,70,.95)'; c.fillRect(p[0] - s * 1.6, p[1], s, s * .6); c.fillRect(p[0] + s * .6, p[1], s, s * .6); c.fillStyle = 'rgba(255,40,70,.18)'; c.fillRect(p[0] - s * 3, p[1] - s * .8, s * 6, s * 2.2); }
    // flying cars (light streaks)
    c.globalCompositeOperation = 'lighter';
    for (const v of this.cars) { const zz = ((v.z + v.v * t - travel * .0) % 130 + 130) % 130 + 3, p = this.proj(v.x, v.y, zz, cx, cy, hy), p2 = this.proj(v.x, v.y, zz + 3.2 + v.big * 4, cx, cy, hy), s = Math.max(1, 90 / zz); if (p[1] < 0) continue;
      const col = v.c ? [255, 70, 90] : [150, 230, 255]; c.strokeStyle = rgb(col, .8 * Math.min(1, 2 - zz / 65)); c.lineWidth = s * 1.3; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p2[0], p2[1]); c.stroke(); c.fillStyle = rgb(col, .22); c.beginPath(); c.arc(p[0], p[1], s * 5, 0, 6.3); c.fill(); }
    // floating neon dust
    for (const d of this.dust) { const x = (d.x + Math.sin(t * .5 + d.s * 9) * 30 - cx * 26 + SW * 4) % SW, y = (d.y - t * (6 + d.s * 14) + SH * 8) % SH; c.fillStyle = rgb(NEON[d.c], .7); c.beginPath(); c.arc(x, y, 1 + d.s * 1.8, 0, 6.3); c.fill(); }
    c.globalCompositeOperation = 'source-over';
    // rain
    c.strokeStyle = 'rgba(190,220,255,.28)'; c.lineWidth = 1; c.beginPath();
    for (const r of this.rain) { const y = (r.y + t * 900 * r.s) % (SH + 40) - 20, x = (r.x - y * .18 + SW * 2) % SW; c.moveTo(x, y); c.lineTo(x - 3.5, y + 18 * r.s); } c.stroke();
    // bloom (two blurred downsamples added back)
    this.b1.getContext('2d').drawImage(this.cv, 0, 0, 160, 90); this.b2.getContext('2d').drawImage(this.b1, 0, 0, 64, 36);
    c.globalCompositeOperation = 'lighter'; c.imageSmoothingEnabled = true; c.globalAlpha = .38; c.drawImage(this.b1, 0, 0, SW, SH); c.globalAlpha = .5; c.drawImage(this.b2, 0, 0, SW, SH); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    // fog haze at horizon + vignette
    g = c.createLinearGradient(0, hy - 60, 0, hy + 90); g.addColorStop(0, 'rgba(255,90,160,0)'); g.addColorStop(.5, 'rgba(255,90,160,.16)'); g.addColorStop(1, 'rgba(255,90,160,0)'); c.fillStyle = g; c.fillRect(0, hy - 60, SW, 150);
    g = c.createRadialGradient(SW / 2, SH / 2, SH * .45, SW / 2, SH / 2, SW * .72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(0, 0, SW, SH);
    c.restore();
  }
}

/* ---------- Frame-pacing pipeline: one per build ---------- */
const RING = 4096;
class Pipe {
  constructor(cv) { this.cv = cv; this.ctx = cv.getContext('2d'); this.buf = document.createElement('canvas'); this.tmp = document.createElement('canvas'); this.ft = new Float32Array(RING); this.ts = new Float64Array(RING); this.reset(); this.est = null; this.resH = 1080; this.gauss = this.gauss.bind(this); }
  reset() { this.n = 0; this.next = 0; this.pop = 0; this.stutters = 0; this.lastStutter = -1e9; this.frames = 0; }
  gauss() { let u = 0; for (let i = 0; i < 4; i++) u += Math.random(); return (u - 2) * 1.73; }   // ~N(0,1)
  config(est, resH) { this.est = est; this.resH = resH; }
  /* Advance the simulated clock to `now` (ms). Returns true if a new frame must be presented. */
  step(now) {
    const e = this.est; if (!e) return false;
    if (now - this.next > 400) this.next = now;                   // resumed after pause: don't replay a backlog
    let any = false, guard = 0;
    while (now >= this.next && guard++ < 96) {
      const [ft, st] = frameSample(e);
      if (st) { this.pop = 1; this.stutters++; this.lastStutter = now; }
      const total = ft + st, i = this.n % RING; this.ft[i] = total; this.ts[i] = this.next; this.n++; this.frames++;
      this.next += total; any = true;
    }
    return any;
  }
  /* Present: internal-resolution buffer -> texture detail loss -> display canvas */
  render(src) {
    const e = this.est, cv = this.cv, W = cv.width, H = cv.height; if (!W) return;
    const frac = Math.pow(this.resH / 2160, .55), bw = Math.max(16, Math.round(W * frac)), bh = Math.max(9, Math.round(H * frac));
    const pix = this.resH < 1080;                                  // low-res: hard pixels; otherwise soft bilinear upscale
    const b = this.buf; if (b.width !== bw || b.height !== bh) { b.width = bw; b.height = bh; }
    const bc = b.getContext('2d'); bc.imageSmoothingEnabled = true; bc.drawImage(src, 0, 0, bw, bh);
    this.pop *= .9; const blur = Math.min(1, e.blur + this.pop * .5 * Math.max(.3, e.pressure));
    if (blur > .03) { const s = 1 - .82 * blur, tw = Math.max(8, Math.round(bw * s)), th = Math.max(5, Math.round(bh * s)), t = this.tmp; if (t.width !== tw || t.height !== th) { t.width = tw; t.height = th; }
      const tc = t.getContext('2d'); tc.imageSmoothingEnabled = true; tc.drawImage(b, 0, 0, tw, th); bc.imageSmoothingEnabled = true; bc.drawImage(t, 0, 0, bw, bh); }
    const c = this.ctx; c.imageSmoothingEnabled = !pix; c.drawImage(b, 0, 0, W, H);
  }
  /* Telemetry from the simulated frame log (windows in sim milliseconds) */
  stats(now) {
    const n = Math.min(this.n, RING); if (n < 4) return { fps: 0, low1: 0, low01: 0, ft: 0 };
    let cnt = 0, first = now, last = 0, w5 = [], w15 = [];
    for (let k = 1; k <= n; k++) { const i = (this.n - k) % RING, age = now - this.ts[i]; if (age > 15000) break; if (age < 1000) { cnt++; first = Math.min(first, this.ts[i]); } if (age < 5000) w5.push(this.ft[i]); w15.push(this.ft[i]); }
    const q = (a, p) => { a.sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(a.length * p))]; };
    let fps;
    if (cnt >= 6) fps = cnt / Math.max(.25, (now - first) / 1000);
    else { const m = Math.min(n, 7), t0 = this.ts[(this.n - m) % RING], t1 = this.ts[(this.n - 1) % RING]; fps = m > 1 && t1 > t0 ? (m - 1) / ((t1 - t0) / 1000) : 1000 / this.ft[(this.n - 1) % RING]; }   // slow builds: use the last few frames
    return { fps: Math.min(fps, 1000 / .5), low1: 1000 / q(w5, .99), low01: 1000 / q(w15, .999), ft: this.ft[(this.n - 1) % RING] };
  }
  graph(cv, now) {
    const c = cv.getContext('2d'), W = cv.width, H = cv.height, WIN = 4000; c.clearRect(0, 0, W, H);
    const cols = new Float32Array(W), n = Math.min(this.n, RING); let mx = 0;
    for (let k = 1; k <= n; k++) { const i = (this.n - k) % RING, age = now - this.ts[i]; if (age > WIN) break; const x = Math.min(W - 1, Math.max(0, Math.floor((1 - age / WIN) * W))); if (this.ft[i] > cols[x]) cols[x] = this.ft[i]; if (this.ft[i] > mx) mx = this.ft[i]; }
    const ymax = Math.max(24, Math.min(260, mx * 1.15)), y = v => H - 2 - (Math.min(v, ymax) / ymax) * (H - 4);
    c.strokeStyle = 'rgba(255,255,255,.15)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, y(16.7)); c.lineTo(W, y(16.7)); c.stroke();
    let prev = 0; for (let x = 0; x < W; x++) { const v = cols[x] || prev; prev = v || prev; if (!v) continue; c.strokeStyle = v > 40 ? '#ff3b5c' : v > 22 ? '#ffc247' : '#4dffb4'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + .5, H); c.lineTo(x + .5, y(v)); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '9px ui-monospace,monospace'; c.fillText(Math.round(ymax) + 'ms', 3, 10);
  }
}
