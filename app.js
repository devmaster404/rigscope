/* Rigscope — shared data, performance model, site chrome, searchable combobox. No pricing, no shopping links. */
'use strict';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---- Hardware database: [name, relative score 0-1000 (RTX 5090 = 1000), VRAM GB, release year] ---- */
const RAW = {
  NVIDIA: ['GeForce ', [
    ['GTX 750 Ti 2GB',28,2,2014],['GTX 960 4GB',42,4,2015],['GTX 970',62,4,2014],['GTX 980',75,4,2014],['GTX 980 Ti',102,6,2015],
    ['GTX 1050 Ti',42,4,2016],['GTX 1060 6GB',72,6,2016],['GTX 1070',105,8,2016],['GTX 1070 Ti',122,8,2017],['GTX 1080',135,8,2016],['GTX 1080 Ti',175,11,2017],
    ['GTX 1650',56,4,2019],['GTX 1650 Super',78,4,2019],['GTX 1660',85,6,2019],['GTX 1660 Super',98,6,2019],['GTX 1660 Ti',105,6,2019],
    ['RTX 2060',128,6,2019],['RTX 2060 Super',150,8,2019],['RTX 2070',160,8,2018],['RTX 2070 Super',182,8,2019],['RTX 2080',195,8,2018],['RTX 2080 Super',205,8,2019],['RTX 2080 Ti',245,11,2018],
    ['RTX 3050 6GB',105,6,2024],['RTX 3050 8GB',120,8,2022],['RTX 3060 12GB',165,12,2021],['RTX 3060 Ti',225,8,2020],['RTX 3070',250,8,2020],['RTX 3070 Ti',275,8,2021],
    ['RTX 3080 10GB',335,10,2020],['RTX 3080 Ti',380,12,2021],['RTX 3090',400,24,2020],['RTX 3090 Ti',445,24,2022],
    ['RTX 4060',215,8,2023],['RTX 4060 Ti 8GB',270,8,2023],['RTX 4060 Ti 16GB',275,16,2023],['RTX 4070',340,12,2023],['RTX 4070 Super',395,12,2024],['RTX 4070 Ti',430,12,2023],
    ['RTX 4070 Ti Super',480,16,2024],['RTX 4080',565,16,2022],['RTX 4080 Super',585,16,2024],['RTX 4090',770,24,2022],
    ['RTX 5050',235,8,2025],['RTX 5060',290,8,2025],['RTX 5060 Ti 16GB',350,16,2025],['RTX 5070',440,12,2025],['RTX 5070 Ti',600,16,2025],['RTX 5080',690,16,2025],['RTX 5090',1000,32,2025]]],
  AMD: ['Radeon ', [
    ['RX 570 4GB',70,4,2017],['RX 580 8GB',85,8,2017],['RX 590',95,8,2018],['RX Vega 56',115,8,2017],['RX Vega 64',135,8,2017],
    ['RX 5500 XT 8GB',75,8,2019],['RX 5600 XT',135,6,2020],['RX 5700',165,8,2019],['RX 5700 XT',185,8,2019],
    ['RX 6400',62,4,2022],['RX 6500 XT',78,4,2022],['RX 6600',170,8,2021],['RX 6600 XT',200,8,2021],['RX 6650 XT',210,8,2022],
    ['RX 6700 XT',270,12,2021],['RX 6750 XT',295,12,2022],['RX 6800',330,16,2020],['RX 6800 XT',375,16,2020],['RX 6900 XT',410,16,2020],['RX 6950 XT',455,16,2022],
    ['RX 7600',215,8,2023],['RX 7600 XT',240,16,2024],['RX 7700 XT',335,12,2023],['RX 7800 XT',400,16,2023],['RX 7900 GRE',440,16,2024],['RX 7900 XT',510,20,2022],['RX 7900 XTX',610,24,2022],
    ['RX 9060 XT 8GB',330,8,2025],['RX 9060 XT 16GB',340,16,2025],['RX 9070',520,16,2025],['RX 9070 XT',590,16,2025]]],
  Intel: ['Intel ', [
    ['Arc A380',55,6,2022],['Arc A580',150,8,2023],['Arc A750',175,8,2022],['Arc A770 8GB',190,8,2022],['Arc A770 16GB',195,16,2022],['Arc B570',240,10,2025],['Arc B580',275,12,2024]]]
};
const GPUS = [];
for (const v in RAW) for (const [n, score, vram, year] of RAW[v][1]) GPUS.push({ id: slug(v + ' ' + n), name: RAW[v][0] + n, short: n, vendor: v, score, vram, year });
const gpuById = id => GPUS.find(g => g.id === id) || GPUS.find(g => g.id.endsWith(id));

/* RAM: f = relative memory speed factor (drives CPU/frame-feed cap and frametime jitter) */
const RAM_CAPS = [2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256];
const MEMF = {   // speed factor curves by memory family: [MT/s, factor]
  DDR2: [[667, .50], [800, .55], [1066, .60]], DDR3: [[1066, .62], [1333, .67], [1600, .72], [1866, .77], [2133, .79]],
  DDR4: [[2133, .80], [2400, .84], [2666, .88], [3000, .90], [3200, .92], [3600, .95], [4000, .97], [4400, .98], [4800, .985]],
  DDR5: [[4400, .90], [4800, .93], [5200, .95], [5600, .97], [6000, 1], [6400, 1.02], [6800, 1.03], [7200, 1.04], [8000, 1.05], [8800, 1.06]]
};
function memF(type, mt, cl) {
  const a = MEMF[type === 'LPDDR5X' ? 'DDR5' : type] || MEMF.DDR4; let f = a[0][1];
  if (mt >= a[a.length - 1][0]) f = a[a.length - 1][1]; else for (let i = 1; i < a.length; i++) if (mt <= a[i][0]) { const [x0, y0] = a[i - 1], [x1, y1] = a[i]; f = mt <= x0 ? y0 : y0 + (y1 - y0) * (mt - x0) / (x1 - x0); break; }
  if (cl) { const typ = { DDR2: 15, DDR3: 13, DDR4: 10.5, DDR5: 11 }[type] || 11, lat = cl * 2000 / mt; f *= 1 - Math.max(-.03, Math.min(.03, (lat - typ) * .004)); }
  return f;
}
const RAM_TYPES = [];
for (const [t, speeds] of [['DDR2', [800]], ['DDR3', [1066, 1333, 1600, 1866, 2133]], ['DDR4', [2133, 2400, 2666, 3000, 3200, 3600, 4000, 4400]], ['DDR5', [4800, 5200, 5600, 6000, 6400, 6800, 7200, 8000]]])
  for (const mt of speeds) RAM_TYPES.push({ id: (t + '-' + mt).toLowerCase(), label: t + '-' + mt, f: memF(t, mt), type: t, mt });
const ramType = id => RAM_TYPES.find(t => t.id === id) || RAM_TYPES.find(t => t.id === 'ddr4-3200');

// Each preset is a real workload in the simulator's engine (sim-engine.js), so every page matches simulator.html.
const PRESETS = {
  low:   { id: 'low',   label: '1080p Esports',    job: 'fn-perf',   h: 1080, vram: 3,   ram: 7,  tex: .7 },
  ultra: { id: 'ultra', label: '1080p High',       job: 'cp-raster', h: 1080, vram: 6,   ram: 10, tex: 1 },
  qhd:   { id: 'qhd',   label: '1440p Ray Tracing', job: 'cp-rt',    h: 1440, vram: 7.5, ram: 11, tex: 1 },
  uhd:   { id: 'uhd',   label: '4K Path Tracing',  job: 'cp-pt',     h: 2160, vram: 9,   ram: 12, tex: 1 }
};
const RES = [{ h: 480, label: '480p' }, { h: 720, label: '720p' }, { h: 1080, label: '1080p' }, { h: 1440, label: '1440p' }, { h: 2160, label: '4K' }];

/* ---- Performance model: the simulator's engine (sim-engine.js, generated from simulator.html) ---- */
// Pages without a CPU picker assume a typical CPU for the memory generation: DDR5 = Ryzen 5 7600X, DDR4 = Ryzen 5 5600X, DDR3 and older = Core i7-4790K.
const PLATFORM_CPU = { 5: 'ryzen-5-7600x', 4: 'ryzen-5-5600x', 3: 'core-i7-4790k' };
const RASTER_K = (() => { const r = GPUS.map(g => SIM.gpuById(g.id) ? SIM.gpuById(g.id).raster / g.score : 0).filter(Boolean).sort((a, b) => a - b); return r[r.length >> 1]; })();
function simGpu(g) {   // the simulator's own entry when it has the card, otherwise one built from this catalog's score
  if (g._sim) return g._sim;
  const hit = g.id && SIM.gpuById(g.id); if (hit) return (g._sim = hit);
  const arch = g.arch === 'Turing' && /RTX/.test(g.short || '') ? 'Turing RTX' : SIM.ARCH[g.arch] ? g.arch : 'Blackwell';
  return (g._sim = SIM.enrich({ vendor: g.vendor || 'NVIDIA', name: g.short || g.name || 'GPU', arch, vram: g.vram, bus: g.bus || 256, bw: g.bw || 448, raster: g.score * RASTER_K, tdp: g.tdp || 200, igpu: false }));
}
function simRam(rt) {   // nearest speed and latency in the simulator's RAM table
  const src = (rt.type || '') + ' ' + (rt.label || ''), gen = Math.max(3, Math.min(5, +((/DDR(\d)/.exec(src) || [])[1] || 4)));
  const mt = rt.mt || +((/DDR\dX?-(\d{3,4})/.exec(src) || [])[1] || 3200), lat = rt.cl ? rt.cl * 2000 / mt : 0;
  return SIM.RAMS.filter(r => r.gen === gen).map(r => [r, Math.abs(Math.log(r.mt / mt)) * 10 + (lat ? Math.abs(r.cl * 2000 / r.mt - lat) * .3 : 0)]).sort((a, b) => a[1] - b[1])[0][0];
}
function simId(id) {   // the simulator's id for a card, or its closest card by speed, vendor and VRAM
  const g = gpuById(id); if (!g) return id; if (SIM.gpuById(g.id)) return g.id;
  const s = simGpu(g), d = x => Math.abs(Math.log(x.raster / s.raster)) + (x.vendor === g.vendor ? 0 : .2) + (x.vram === g.vram ? 0 : .05);
  return SIM.GPUS.filter(x => !x.igpu).reduce((b, x) => d(x) < d(b) ? x : b).id;
}
function estimate(g, ramCap, rt, p, resH, cpu) {
  const h = resH || p.h, ram = simRam(rt);
  const r = SIM.simulate({ gpu: simGpu(g), cpu: cpu || PLATFORM_CPU[ram.gen], cap: ramCap, ram: ram.id, ch: ramCap <= 4 ? 1 : 2 }, { job: p.job, res: { w: Math.round(h * 16 / 9), h }, ups: 'native', fg: 1, bg: [] });
  if (r.unsupported) return { fps: 0, low1: 0, low01: 0, gAdj: 0, cap: 0, pressure: 0, vOver: 0, lack: 0, jitter: .05, stutterRate: 0, blur: 0, util: 0, vramUse: 0, ramUse: 0, unsupported: true, notes: r.notes, r };
  const lack = Math.max(0, r.ramUsed - ramCap) / r.ramUsed, vOver = r.vramOver ? (r.vramNeed - r.vramTotal) / r.vramNeed : 0;
  const pressure = Math.min(1, Math.max(0, (r.ramUsed / ramCap - .9) * 3) + vOver * .6);
  return {
    fps: r.avg, low1: r.low1, low01: r.low01, gAdj: r.gpuFps, cap: r.cpuFps, pressure, vOver, lack,
    jitter: Math.min(.6, Math.max(.01, (r.avg / Math.max(1e-6, r.low1) - 1) / 2.33 * (r.swap ? .5 : 1))),   // frametime noise that reproduces the model's 1% low
    stutterRate: r.swap ? .25 + 2.6 * pressure : 0, blur: Math.min(1, pressure * .8 + (1 - p.tex) * .5),
    util: r.gpuUtil, vramUse: r.vramUsed, ramUse: Math.min(ramCap, r.ramUsed), bottleneck: r.bottleneck, cpu: r.cpu, notes: r.notes, r
  };
}
function diagnose(g, ramCap, rt, p, resH, e) {
  if (e.unsupported) return [['bad', `<b>Not supported:</b> ${g.short} has no ray-tracing hardware, so ${p.label} won't run.`]];
  const out = e.notes.filter(n => n.lvl !== 'info' || /CPU-bound/.test(n.t)).filter(n => !/can't use DDR/.test(n.t)).map(n => [n.lvl === 'red' ? 'bad' : n.lvl === 'amber' ? 'warn' : 'ok', n.t]);
  if (e.fps < 30 && !e.r.swap) out.push(['bad', `<b>GPU-limited:</b> ${g.short} lands near ${Math.round(e.fps)} FPS at ${p.label}. Drop the preset or resolution.`]);
  else if (e.fps < 55 && !e.r.swap) out.push(['warn', `<b>Playable, not smooth:</b> about ${Math.round(e.fps)} FPS. Fine for slower games; fast shooters will feel it.`]);
  if (!out.length) out.push(['ok', `<b>Balanced build:</b> ${g.short} runs at ~${Math.round(e.util)}% utilization with ${ramCap}GB ${rt.label}, paired with a ${e.cpu.name}. No streaming stutter at ${p.label}.`]);
  return out;
}

/* Frame sampling shared by the live pipeline and the instant benchmark runner */
const gauss = () => { let u = 0; for (let i = 0; i < 4; i++) u += Math.random(); return (u - 2) * 1.73; };
function frameSample(e) {
  const T = 1000 / e.fps, ft = Math.max(T * .45, T * (1 + gauss() * e.jitter)); let st = 0;
  if (e.stutterRate > 0 && Math.random() < e.stutterRate * T / 1000) st = 80 + Math.random() * (70 + 100 * e.pressure);
  return [ft, st];
}
function simulateRun(e, secs) {
  const a = []; let t = 0, stut = 0;
  while (t < secs * 1000) { const [ft, st] = frameSample(e); a.push(ft + st); if (st) stut++; t += ft + st; }
  const s = Float64Array.from(a).sort(), q = p => s[Math.min(s.length - 1, Math.floor(s.length * p))];
  // the averages and lows come straight from the engine so they match simulator.html; the sampled frames feed the graphs
  return { avg: e.low1 != null ? e.fps : a.length / (t / 1000), low1: e.low1 != null ? e.low1 : 1000 / q(.99), low01: e.low01 != null ? e.low01 : 1000 / q(.999), max: s[s.length - 1], stutters: stut, frames: a.length, ft: a, secs: t / 1000 };
}
const tierOf = s => s >= 550 ? 'S' : s >= 330 ? 'A' : s >= 180 ? 'B' : s >= 90 ? 'C' : 'D';

/* ---- Site chrome ---- */
const NAV = [['index.html', 'Home'], ['simulator.html', 'Simulator'], ['gpus.html', 'Browse GPUs'], ['memory.html', 'Browse Memory'], ['build.html', 'Planner'], ['compare.html', 'Compare'], ['how.html', 'How it works']];
const MORE = [['tiers.html', 'GPU tier list'], ['finder.html', 'GPU finder'], ['favorites.html', 'Favorites'], ['ram.html', 'Memory guide']];
const ICONS = {
  'index.html': '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>', 'simulator.html': '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M10 9l5 2.5-5 2.5zM8 21h8"/>',
  'gpus.html': '<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M15 10h3M15 14h3"/>', 'memory.html': '<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 8v8M11 8v8M15 8v8M6 19v-3M18 19v-3"/>',
  'build.html': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', 'compare.html': '<path d="M8 4v16M16 4v16M3 8h5M16 8h5M3 16h5M16 16h5"/>',
  'how.html': '<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>'
};
function chrome(active) {
  const logo = '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="currentColor"/><path d="M7 21h4l3-9 4 13 3-9h4" fill="none" stroke="var(--bg)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const tabs = NAV.map(([h, t]) => `<a class="tab" href="${h}"${h === active ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const bb = NAV.filter(n => !['how.html', 'compare.html'].includes(n[0])).map(([h, t]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ''}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[h]}</svg>${t.replace('Browse ', '')}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">Skip to content</a><header class="hdr"><div class="wrap hdr-in"><a class="logo" href="index.html" aria-label="Rigscope, home">${logo}Rigscope</a><nav class="tabs" aria-label="Main">${tabs}</nav><div class="hdr-tools"><button class="btn btn--ghost btn--sm kbd-btn" id="searchBtn" type="button" aria-label="Search everything"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span class="hide-sm">Search</span><kbd class="hide-sm">Ctrl K</kbd></button><button class="icon-btn" id="themeBtn" type="button" aria-label="Toggle light and dark theme"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg></button></div></div></header>`);
  const nG = typeof GPUS !== 'undefined' ? GPUS.length : 88, nM = typeof MEMS !== 'undefined' ? MEMS.length : 900, nB = typeof MEM_BRANDS !== 'undefined' ? MEM_BRANDS.length : 19;
  document.body.insertAdjacentHTML('beforeend', `<footer class="ftr"><div class="wrap"><nav class="f-nav" aria-label="Footer">${NAV.concat(MORE).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav><div class="f-row"><span>Rigscope · free · no sign-in or tracking</span><span>Estimates, not benchmarks · illustrations are generated</span><button class="rtx" type="button" data-studio aria-haspopup="dialog">Made by RTX Studios</button></div><p class="f-meta">${nG} GPUs · ${nM} memory kits from ${nB} brands · catalog compiled November 2026 · favorites, builds and settings stay in this browser only · press <kbd>?</kbd> for shortcuts</p></div></footer><nav class="bottom-bar" aria-label="Main (phone)">${bb}</nav>`);
  document.getElementById('themeBtn').onclick = () => {
    const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
    const nx = cur === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = nx; try { localStorage.setItem('rs-theme', nx); } catch (e) {}
  };
}
try { const t = localStorage.getItem('rs-theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}

/* ---- Searchable combobox ---- */
function combo(root, { items, value, onPick, label }) {
  let sel = items.find(i => i.id === value) || (value === null ? null : items[0]), idx = -1, shown = [];
  root.classList.add('combo');
  root.innerHTML = `<input class="input" type="text" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" spellcheck="false" aria-label="${label}" placeholder="Type to search, e.g. 3080 or 7800"><ul class="combo-list" role="listbox" hidden></ul>`;
  const inp = root.querySelector('input'), ul = root.querySelector('ul');
  const close = () => { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.value = sel ? sel.label : ''; };
  const render = q => {
    const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    shown = items.filter(i => toks.every(t => i.search.includes(t))).slice(0, 150);
    let html = '', last = '';
    shown.forEach((i, n) => { if (i.group !== last) { html += `<li class="grp" role="presentation">${i.group}</li>`; last = i.group; } html += `<li role="option" data-n="${n}" aria-selected="${n === idx}">${i.label}<small>${i.meta || ''}</small></li>`; });
    ul.innerHTML = html || '<li class="grp">No match</li>'; ul.hidden = false; inp.setAttribute('aria-expanded', 'true');
  };
  const pick = i => { sel = i; inp.value = i.label; ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); onPick(i); };
  inp.onfocus = () => { inp.select(); idx = -1; render(''); const s = ul.querySelector('[data-n]'); const k = shown.indexOf(sel); const el = ul.querySelector(`[data-n="${k}"]`); if (el) ul.scrollTop = el.offsetTop - 80; };
  inp.oninput = () => { idx = 0; render(inp.value); };
  inp.onkeydown = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (ul.hidden) render(''); idx = Math.max(0, Math.min(shown.length - 1, idx + (e.key === 'ArrowDown' ? 1 : -1))); render(sel && inp.value === sel.label ? '' : inp.value); ul.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter') { e.preventDefault(); if (shown[idx]) pick(shown[idx]); else if (shown[0] && !ul.hidden) pick(shown[0]); }
    else if (e.key === 'Escape') { close(); inp.blur(); }
  };
  ul.onmousedown = e => { const li = e.target.closest('[data-n]'); if (li) { e.preventDefault(); pick(shown[+li.dataset.n]); } };
  inp.onblur = close;
  inp.value = sel ? sel.label : '';
  return { reset() { sel = null; inp.value = ''; }, set(id) { const i = items.find(x => x.id === id); if (i) { sel = i; inp.value = i.label; } }, get: () => sel };
}
const gpuItems = () => GPUS.map(g => ({ id: g.id, label: g.name, meta: g.vram + 'GB', group: g.vendor, search: (g.name + ' ' + g.vendor + ' ' + g.short).toLowerCase() }));
const fillSelect = (el, arr, val) => { el.innerHTML = arr.map(([v, t]) => `<option value="${v}">${t}</option>`).join(''); el.value = val; };
