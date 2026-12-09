/* Simulator page controller: state <-> URL, two pipelines, HUD, split slider, sources, kits, benchmark, screenshot, shortcuts. */
'use strict';
(function () {
  const $ = id => document.getElementById(id), stage = $('stage'), q = new URLSearchParams(location.search);
  const st = {
    a: { gpu: q.get('a') || 'nvidia-gtx-1050-ti', cap: +q.get('ac') || 4, type: q.get('at') || 'ddr3-1600', kit: q.get('ak') || '' },
    b: { gpu: q.get('b') || 'nvidia-rtx-5090', cap: +q.get('bc') || 64, type: q.get('bt') || 'ddr5-6000', kit: q.get('bk') || '' },
    preset: PRESETS[q.get('p')] ? q.get('p') : 'ultra', res: +q.get('r') || 0, source: 'scene', mode: q.get('m') === 'split' ? 'split' : 'solo', hud: true, playing: true, pct: 50, speed: 1
  };
  for (const k of ['a', 'b']) { st[k].gpu = (gpuById(st[k].gpu) || gpuById('nvidia-rtx-5090')).id; if (!RAM_CAPS.includes(st[k].cap)) st[k].cap = 16; if (!memById(st[k].kit)) st[k].kit = ''; if (!RAM_TYPES.some(t => t.id === st[k].type)) st[k].type = 'ddr4-3200'; if (st[k].kit) st[k].cap = memById(st[k].kit).total; }

  const scene = new Scene(), srcCv = document.createElement('canvas'); srcCv.width = SW; srcCv.height = SH; const sctx = srcCv.getContext('2d');
  const vid = document.createElement('video'); vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = 'auto';
  const pipes = { a: new Pipe($('cvA')), b: new Pipe($('cvB')) };
  let simNow = 0, sceneT = 0, last = performance.now(), hudAt = 0, uploadUrl = '', force = true;
  const sync = (id, on) => document.querySelectorAll('#' + id + ' button').forEach(x => x.setAttribute('aria-pressed', on(x)));

  /* ---- controls ---- */
  const items = gpuItems(), cb = {}, kb = {};
  const kitItems = [{ id: '', label: 'None, use the selectors', meta: '', group: 'Custom', search: 'none custom' }].concat(MEMS.map(m => ({ id: m.id, label: m.name, meta: m.total + 'GB', group: m.type, search: m.name.toLowerCase() + ' ' + m.use.toLowerCase() })));
  for (const k of ['a', 'b']) {
    const K = k.toUpperCase();
    cb[k] = combo($('gpu' + K), { items, value: st[k].gpu, label: 'GPU for build ' + K, onPick: i => { st[k].gpu = i.id; update(); } });
    kb[k] = combo($('kit' + K), { items: kitItems, value: st[k].kit, label: 'Memory kit for build ' + K, onPick: i => { st[k].kit = i.id; if (i.id) { const m = memById(i.id); st[k].cap = m.total; if (RAM_CAPS.includes(m.total)) $('cap' + K).value = m.total; const t = RAM_TYPES.find(x => x.type === m.type && x.mt === m.mt); if (t) { st[k].type = t.id; $('typ' + K).value = t.id; } } update(); } });
    fillSelect($('cap' + K), RAM_CAPS.map(c => [c, c + ' GB']), st[k].cap); fillSelect($('typ' + K), RAM_TYPES.map(t => [t.id, t.label]), st[k].type);
    $('cap' + K).onchange = e => { st[k].cap = +e.target.value; st[k].kit = ''; kb[k].set(''); update(); };
    $('typ' + K).onchange = e => { st[k].type = e.target.value; st[k].kit = ''; kb[k].set(''); update(); };
  }
  fillSelect($('preset'), Object.values(PRESETS).map(p => [p.id, p.label]), st.preset);
  fillSelect($('res'), [[0, 'Preset default']].concat(RES.map(r => [r.h, r.label])), st.res);
  $('preset').onchange = e => { st.preset = e.target.value; update(); };
  $('res').onchange = e => { st.res = +e.target.value; update(); };
  const seg = (id, key, after) => { const el = $(id); el.onclick = e => { const b = e.target.closest('button'); if (!b) return; st[key] = key === 'speed' ? +b.dataset.v : b.dataset.v; sync(id, x => x === b); (after || update)(); }; sync(id, x => x.dataset.v === String(st[key])); };
  seg('segSource', 'source', setSource); seg('segMode', 'mode', update); seg('segSpeed', 'speed', () => {});
  const toggleHud = () => { st.hud = !st.hud; $('hudBtn').setAttribute('aria-pressed', st.hud); };
  const togglePlay = () => { st.playing = !st.playing; $('playBtn').textContent = st.playing ? 'Pause' : 'Play'; $('playBtn').setAttribute('aria-pressed', !st.playing); if (st.source !== 'scene') st.playing ? vid.play().catch(() => {}) : vid.pause(); };
  const setMode = m => { st.mode = m; sync('segMode', x => x.dataset.v === m); update(); };
  const fs = () => (stage.requestFullscreen || stage.webkitRequestFullscreen || (() => {})).call(stage);
  $('hudBtn').onclick = toggleHud; $('playBtn').onclick = togglePlay; $('fsBtn').onclick = fs;
  $('file').onchange = e => { const f = e.target.files[0]; if (!f) return; if (uploadUrl) URL.revokeObjectURL(uploadUrl); uploadUrl = URL.createObjectURL(f); $('upName').textContent = ' · Clip: ' + f.name; $('upName').hidden = false; st.source = 'upload'; sync('segSource', x => x.dataset.v === 'upload'); setSource(); };
  $('upBtn').onclick = () => $('file').click();
  $('copyBtn').onclick = async e => { try { await navigator.clipboard.writeText(location.href); e.currentTarget.textContent = 'Link copied'; setTimeout(() => (e.currentTarget.textContent = 'Copy link'), 1600); } catch (x) {} };
  const swap = () => { [st.a, st.b] = [st.b, st.a]; for (const k of ['a', 'b']) { const K = k.toUpperCase(); cb[k].set(st[k].gpu); kb[k].set(st[k].kit); $('cap' + K).value = st[k].cap; $('typ' + K).value = st[k].type; } update(); UI.toast('Swapped A and B'); };
  $('swapBtn').onclick = swap;
  const PAIRS = [['Pick a matchup…'], ['Entry vs flagship', 'nvidia-gtx-1050-ti', 4, 'ddr3-1600', 'nvidia-rtx-5090', 64, 'ddr5-6000', 'ultra'], ['RAM matters: 8GB vs 32GB', 'nvidia-rtx-3060-12gb', 8, 'ddr4-3200', 'nvidia-rtx-3060-12gb', 32, 'ddr4-3200', 'qhd'],
    ['VRAM matters: 8GB vs 16GB', 'nvidia-rtx-4060', 16, 'ddr5-5600', 'amd-rx-7600-xt', 16, 'ddr5-5600', 'qhd'], ['Old vs new memory', 'nvidia-rtx-4070-super', 16, 'ddr3-1600', 'nvidia-rtx-4070-super', 16, 'ddr5-6000', 'low'],
    ['Flagship duel at 4K', 'nvidia-rtx-4090', 64, 'ddr5-6000', 'nvidia-rtx-5090', 64, 'ddr5-6000', 'uhd'], ['Budget rivals', 'intel-arc-b580', 16, 'ddr5-5600', 'nvidia-rtx-4060', 16, 'ddr5-5600', 'ultra'], ['Mid-range rivals', 'amd-rx-9070-xt', 32, 'ddr5-6000', 'nvidia-rtx-5070-ti', 32, 'ddr5-6000', 'qhd']];
  $('pairs').innerHTML = PAIRS.map((p, i) => `<option value="${i}">${p[0]}</option>`).join('');
  $('pairs').onchange = e => { const p = PAIRS[+e.target.value]; if (!p[1]) return; st.a = { gpu: p[1], cap: p[2], type: p[3], kit: '' }; st.b = { gpu: p[4], cap: p[5], type: p[6], kit: '' }; st.preset = p[7]; $('preset').value = p[7]; for (const k of ['a', 'b']) { const K = k.toUpperCase(); cb[k].set(st[k].gpu); kb[k].set(''); $('cap' + K).value = st[k].cap; $('typ' + K).value = st[k].type; } setMode('split'); };
  $('shotBtn').onclick = () => {
    const A = $('cvA'), c = document.createElement('canvas'); c.width = A.width; c.height = A.height; const x = c.getContext('2d'); x.drawImage(A, 0, 0);
    if (st.mode === 'split') { const sx = Math.round(c.width * st.pct / 100); x.drawImage($('cvB'), sx, 0, c.width - sx, c.height, sx, 0, c.width - sx, c.height); x.fillStyle = '#fff'; x.fillRect(sx - 1, 0, 2, c.height); }
    x.fillStyle = 'rgba(10,11,14,.7)'; x.fillRect(0, c.height - 34, c.width, 34); x.fillStyle = '#fff'; x.font = '600 15px ui-monospace,monospace';
    const d = k => `${est[k].g.short} · ${est[k].cap}GB ${est[k].rt.label} · ${Math.round(est[k].e.fps)} FPS`; x.fillText('Rigscope  ' + (st.mode === 'split' ? 'A: ' + d('a') + '   B: ' + d('b') : d('a')) + '  · ' + PRESETS[st.preset].label, 12, c.height - 12);
    const a = document.createElement('a'); a.download = 'rigscope-frame.png'; a.href = c.toDataURL('image/png'); a.click(); UI.toast('Frame saved');
  };

  /* ---- benchmark: simulate 30s per build instantly using the same frame model ---- */
  function bench() {
    const keys = st.mode === 'split' ? ['a', 'b'] : ['a']; let dlg = $('bench');
    if (!dlg) { dlg = document.createElement('div'); dlg.id = 'bench'; dlg.className = 'modal'; dlg.innerHTML = '<div class="modal-bg" data-bclose></div><div class="modal-card bench-card" role="dialog" aria-modal="true" aria-label="Benchmark results" tabindex="-1"></div>'; document.body.appendChild(dlg); dlg.addEventListener('click', e => { if (e.target.closest('[data-bclose]')) { dlg.classList.remove('open'); document.documentElement.classList.remove('lock'); } }); }
    const res = keys.map(k => ({ k, r: simulateRun(est[k].e, 30) }));
    dlg.querySelector('.modal-card').innerHTML = `<div class="m-body"><button class="m-close icon-btn" type="button" data-bclose aria-label="Close">✕</button><p class="caps">30-second benchmark · ${PRESETS[st.preset].label}</p><h2 class="h1">${res.length > 1 ? (res[0].r.avg >= res[1].r.avg ? 'Build A' : 'Build B') + ' wins' : 'Results'}</h2>
      <div class="run-grid">${res.map(({ k, r }) => `<div class="panel"><b>${k.toUpperCase()} · ${esc(est[k].g.short)} · ${est[k].cap}GB ${est[k].rt.label}</b><div class="tiles" style="grid-template-columns:repeat(2,1fr)"><div class="tile"><span class="caps">Average</span><b class="serif">${Math.round(r.avg)}</b><small class="muted">FPS</small></div><div class="tile"><span class="caps">Score</span><b class="serif">${Math.round((r.avg * .6 + r.low1 * .4) * 10)}</b><small class="muted">Rigscope pts</small></div></div>
        <div class="mbar" style="grid-template-columns:90px 1fr"><span>1% low</span><b>${Math.round(r.low1)} FPS</b></div><div class="mbar" style="grid-template-columns:90px 1fr"><span>0.1% low</span><b>${Math.round(r.low01)} FPS</b></div><div class="mbar" style="grid-template-columns:90px 1fr"><span>Worst frame</span><b>${Math.round(r.max)} ms</b></div><div class="mbar" style="grid-template-columns:90px 1fr"><span>Stutters</span><b>${r.stutters}</b></div><canvas data-run="${k}" width="320" height="80"></canvas><small class="muted">FPS over 30 seconds</small></div>`).join('')}</div>
      <p class="small muted">Instant simulated run using the same frame model as the live view. Scores weigh average FPS 60% and 1% lows 40%.</p></div>`;
    dlg.classList.add('open'); document.documentElement.classList.add('lock');
    for (const { k, r } of res) { const cv = dlg.querySelector(`[data-run=${k}]`), c = cv.getContext('2d'), buckets = []; let t = 0, n = 0, b0 = 0; for (const f of r.ft) { t += f; n++; if (t - b0 >= 1000) { buckets.push(n / ((t - b0) / 1000)); b0 = t; n = 0; } }
      const mx = Math.max(...buckets, 10); c.strokeStyle = '#4dffb4'; c.lineWidth = 2; c.beginPath(); buckets.forEach((v, i) => { const x = i / Math.max(1, buckets.length - 1) * 316 + 2, y = 76 - v / mx * 70; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); }
    dlg.querySelector('.m-close').focus();
  }
  $('benchBtn').onclick = bench;

  function setSource() {
    if (st.source === 'scene') { vid.pause(); } else {
      if (st.source === 'upload' && !uploadUrl) { $('file').click(); st.source = 'scene'; sync('segSource', x => x.dataset.v === 'scene'); return; }
      const url = st.source === 'upload' ? uploadUrl : 'media/oled.mp4'; if (vid.dataset.u !== url) { vid.dataset.u = url; vid.src = url; vid.load(); } if (st.playing) vid.play().catch(() => {});
    }
    update();
  }

  /* ---- slider ---- */
  const slider = $('slider'); let drag = false;
  const setPct = p => { st.pct = Math.max(4, Math.min(96, p)); slider.style.left = st.pct + '%'; $('cvB').style.clipPath = `inset(0 0 0 ${st.pct}%)`; slider.setAttribute('aria-valuenow', Math.round(st.pct)); };
  const fromEvent = e => { const r = stage.getBoundingClientRect(); setPct((e.clientX - r.left) / r.width * 100); };
  slider.onpointerdown = e => { drag = true; slider.setPointerCapture(e.pointerId); fromEvent(e); };
  slider.onpointermove = e => { if (drag) fromEvent(e); }; slider.onpointerup = slider.onpointercancel = () => { drag = false; };
  slider.onkeydown = e => { if (e.key === 'ArrowLeft') setPct(st.pct - 3); if (e.key === 'ArrowRight') setPct(st.pct + 3); };

  /* ---- sizing ---- */
  const size = () => { const w = Math.round(stage.clientWidth * Math.min(devicePixelRatio || 1, 1.25)), h = Math.round(w * 9 / 16); for (const c of [$('cvA'), $('cvB')]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } force = true; };
  new ResizeObserver(size).observe(stage);

  /* ---- state -> model -> UI ---- */
  const est = {};
  function update() {
    const p = PRESETS[st.preset], resH = st.res || p.h;
    stage.classList.toggle('split', st.mode === 'split'); document.body.classList.toggle('solo', st.mode === 'solo');
    for (const k of ['a', 'b']) {
      const kit = st[k].kit ? memById(st[k].kit) : null, g = gpuById(st[k].gpu), rt = kit ? { f: kit.f, label: kit.type + '-' + kit.mt } : ramType(st[k].type), cap = kit ? kit.total : st[k].cap, e = estimate(g, cap, rt, p, resH); est[k] = { g, rt, e, cap };
      pipes[k].config(e, resH); pipes[k].reset(); pipes[k].next = simNow;
      $('diag' + k.toUpperCase()).innerHTML = diagnose(g, cap, rt, p, resH, e).map(([l, h]) => `<p class="${l}">${h}</p>`).join('');
      $('hud' + k.toUpperCase()).querySelector('.gname').textContent = g.name + ' · ' + cap + 'GB ' + rt.label;
      $('info' + k.toUpperCase()).innerHTML = `<button class="btn btn--ghost btn--sm" type="button" data-open="gpu:${g.id}">GPU details</button>${kit ? `<button class="btn btn--ghost btn--sm" type="button" data-open="mem:${kit.id}">Memory kit details</button>` : ''}`;
    }
    $('resNote').textContent = `Internal resolution ${RES.find(r => r.h === resH).label}${st.res ? ' (override)' : ''} · ${p.label} wants ~${p.vram}GB VRAM and ~${p.ram}GB RAM`;
    force = true;
    const u = new URLSearchParams({ a: st.a.gpu, ac: st.a.cap, at: st.a.type, b: st.b.gpu, bc: st.b.cap, bt: st.b.type, p: st.preset, m: st.mode }); if (st.res) u.set('r', st.res); if (st.a.kit) u.set('ak', st.a.kit); if (st.b.kit) u.set('bk', st.b.kit);
    try { history.replaceState(null, '', '?' + u); } catch (e) {}
  }

  /* ---- HUD ---- */
  const hudHTML = '<div class="gname"></div><div class="fps"><span>0</span><small>FPS</small></div><div class="row"><span>1% low</span><b>0</b></div><div class="row opt"><span>0.1% low</span><b>0</b></div><canvas width="220" height="54"></canvas><div class="row"><span>Frametime</span><b>0 ms</b></div><div class="row"><span>GPU</span><b>0%</b></div><div class="row opt"><span>VRAM</span><b>0 GB</b></div><div class="row opt"><span>RAM</span><b>0 GB</b></div>';
  $('hudA').innerHTML = $('hudB').innerHTML = hudHTML;
  function hud(k, now) {
    const el = $('hud' + k.toUpperCase()), p = pipes[k], s = p.stats(now), g = est[k].g, e = est[k].e, rows = el.querySelectorAll('.row b'), recent = now - p.lastStutter < 700, cap = est[k].cap;
    const shown = s.fps * (1 + (Math.random() - .5) * .04);
    el.querySelector('.fps span').textContent = Math.round(shown); el.querySelector('.fps span').style.color = shown < 30 ? '#ff6b86' : shown < 55 ? '#ffc247' : '#4dffb4';
    rows[0].textContent = Math.round(s.low1); rows[1].textContent = Math.round(s.low01); rows[2].textContent = s.ft.toFixed(1) + ' ms';
    rows[3].textContent = Math.round(Math.max(5, Math.min(100, e.util * (recent ? .55 : 1) + (Math.random() - .5) * 3))) + '%';
    rows[4].textContent = (e.vramUse + (Math.random() - .5) * .08).toFixed(1) + ' / ' + g.vram + ' GB'; rows[5].textContent = (e.ramUse + (Math.random() - .5) * .08).toFixed(1) + ' / ' + cap + ' GB';
    p.graph(el.querySelector('canvas'), now);
  }

  /* ---- main loop ---- */
  function frame(ts) {
    const dt = Math.min(100, ts - last) * st.speed; last = ts; if (st.playing) { simNow += dt; sceneT += dt / 1000; }
    const keys = st.mode === 'split' ? ['a', 'b'] : ['a'], tick = {}; let any = force;
    if (st.playing) for (const k of keys) { tick[k] = pipes[k].step(simNow); any = any || tick[k]; }
    if (any) {
      let src = scene.cv; if (st.source === 'scene') scene.draw(sceneT); else { if (vid.readyState >= 2) sctx.drawImage(vid, 0, 0, SW, SH); src = srcCv; }
      for (const k of keys) if (tick[k] || force) pipes[k].render(src);
      force = false;
    }
    if (ts - hudAt > 90) { hudAt = ts; if (st.playing) for (const k of keys) hud(k, simNow); $('hudA').classList.toggle('hid', !st.hud); $('hudB').classList.toggle('hid', !st.hud);
      $('flash').classList.toggle('on', st.playing && keys.some(k => simNow - pipes[k].lastStutter < 220)); }
    requestAnimationFrame(frame);
  }

  /* ---- keyboard shortcuts ---- */
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (document.querySelector('.modal.open')) return;
    const k = e.key.toLowerCase(), P = Object.keys(PRESETS);
    if (k === ' ' && !/BUTTON|A/.test(e.target.tagName)) { e.preventDefault(); togglePlay(); } else if (k === 'h') toggleHud(); else if (k === 'v') setMode(st.mode === 'split' ? 'solo' : 'split'); else if (k === 'f') fs(); else if (k === 's') swap(); else if (k === 'b') bench(); else if (k === 'p') $('shotBtn').click();
    else if (/^[1-4]$/.test(k)) { st.preset = P[+k - 1]; $('preset').value = st.preset; update(); }
  });
  setPct(50); size(); update(); sync('segMode', x => x.dataset.v === st.mode); requestAnimationFrame(frame);
  window.__rs = { st, pipes, est, get simNow() { return simNow; } };
})();
