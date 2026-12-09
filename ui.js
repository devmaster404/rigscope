/* Rigscope UI kit: generated component art, detail popup, favorites, compare tray, recents, Ctrl+K search. Needs app.js + catalog.js. */
'use strict';
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('rs-' + k)); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('rs-' + k, JSON.stringify(v)); } catch (e) {} } };
const itemOf = (kind, id) => kind === 'gpu' ? gpuById(id) : memById(id);
const nameOf = (kind, id) => itemOf(kind, id)?.name || id;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Generated illustrations (vector, not photos) ---------- */
let artN = 0;
function gpuArt(g) {
  const u = 'g' + (artN++), v = { NVIDIA: ['#76b900', '#23272b', '#34393f'], AMD: ['#ed1c24', '#1f1f24', '#32323a'], Intel: ['#2b8cff', '#14284a', '#223e6e'] }[g.vendor];
  const fans = g.score < 110 ? 1 : g.score < 480 ? 2 : 3, long = g.tier === 'S' || g.tier === 'A' && g.tdp >= 250, hgt = long ? 124 : 104, len = Math.min(330, 150 + fans * 62 + (g.tdp > 250 ? 20 : 0)), x0 = 46, y0 = 58, r = hgt / 2 - 12, step = (len - 34) / fans;
  let fan = '';
  for (let i = 0; i < fans; i++) {
    const cx = x0 + 22 + step * (i + .5), cy = y0 + hgt / 2; let bl = '';
    for (let b = 0; b < 9; b++) bl += `<path d="M0 -${r * .2} C ${r * .55} -${r * .45} ${r * .78} -${r * .15} ${r * .86} ${r * .1} C ${r * .5} ${r * .05} ${r * .25} -${r * .02} 0 -${r * .2}Z" transform="rotate(${b * 40})" fill="#0e1012" opacity=".92"/>`;
    fan += `<g transform="translate(${cx} ${cy})"><circle r="${r + 4}" fill="#0a0b0c"/><circle r="${r}" fill="#15171a" stroke="${v[0]}" stroke-opacity=".55" stroke-width="1.5"/><g class="spin" style="animation-duration:${3 + i * .7}s">${bl}</g><circle r="${r * .2}" fill="${v[2]}"/><circle r="${r * .08}" fill="${v[0]}"/></g>`;
  }
  const ports = [0, 1, 2, 3].map(i => `<rect x="14" y="${y0 + 14 + i * 22}" width="22" height="13" rx="2" fill="#0b0c0d" stroke="#555a61"/>`).join('');
  const pins = Array.from({ length: 30 }, (_, i) => `<rect x="${x0 + 52 + i * 5}" y="${y0 + hgt + 8}" width="3" height="11" fill="#d6b04a"/>`).join('');
  return `<svg viewBox="0 0 420 250" role="img" aria-label="Illustration of ${esc(g.name)}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v[2]}"/><stop offset="1" stop-color="${v[1]}"/></linearGradient><linearGradient id="${u}a" x1="0" x2="1"><stop offset="0" stop-color="${v[0]}" stop-opacity="0"/><stop offset=".5" stop-color="${v[0]}"/><stop offset="1" stop-color="${v[0]}" stop-opacity="0"/></linearGradient></defs>
  <ellipse cx="${x0 + len / 2}" cy="${y0 + hgt + 36}" rx="${len / 2 + 10}" ry="9" fill="#000" opacity=".25"/>
  <rect x="10" y="${y0 + 4}" width="30" height="${hgt - 8}" rx="3" fill="#8b9098"/>${ports}
  <rect x="${x0}" y="${y0 + 8}" width="${len}" height="${hgt}" rx="12" fill="#0c0d0f"/><rect x="${x0}" y="${y0}" width="${len}" height="${hgt}" rx="12" fill="url(#${u}s)" stroke="#000" stroke-opacity=".5"/>
  <rect x="${x0 + 14}" y="${y0 + hgt - 7}" width="${len - 28}" height="2.5" fill="url(#${u}a)"/>${fan}
  <rect x="${x0 + len - 46}" y="${y0 - 8}" width="40" height="10" rx="3" fill="#0e0f11" stroke="#444"/>
  ${pins}<text x="${x0 + len / 2}" y="${y0 + hgt + 44}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="currentColor" opacity=".7">${esc(g.short)} · ${g.vram}GB ${g.memType}</text></svg>`;
}
function ramArt(m) {
  const u = 'm' + (artN++), c = BRAND_COL[m.brand] || ['#888', '#1a1a1a'];
  if (m.form === 'Soldered') return `<svg viewBox="0 0 420 200" role="img" aria-label="Illustration of ${esc(m.name)}" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="20" width="300" height="160" rx="10" fill="#0d3b2c"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${80 + (i % 20) * 13}" cy="${i < 20 ? 34 : 168}" r="2" fill="#d6b04a"/>`).join('')}<rect x="130" y="52" width="160" height="96" rx="6" fill="#16181b" stroke="#555"/><text x="210" y="96" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="700" fill="#e8e8e8">${m.brand.toUpperCase()}</text><text x="210" y="116" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#aab">LPDDR5X-${m.mt}</text><text x="210" y="134" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#aab">${m.total}GB</text></svg>`;
  const so = m.form === 'SO-DIMM', W = so ? 250 : 340, H = so ? 80 : m.heat ? 112 : 84, count = Math.min(m.mods, 2), x0 = so ? 80 : 40, y0 = 30 + (count > 1 ? 22 : 8), rdimm = m.form === 'RDIMM';
  const stick = (dx, dy, op) => {
    const px = x0 + dx, py = y0 + dy, notch = so ? W * .36 : W * .42, pins = Array.from({ length: so ? 34 : 50 }, (_, i) => { const x = px + 8 + i * ((W - 16) / (so ? 34 : 50)); return Math.abs(x - (px + notch)) < 5 ? '' : `<rect x="${x}" y="${py + H + 1}" width="3.4" height="9" fill="#d6b04a"/>`; }).join('');
    let body;
    if (m.heat) {
      const fins = Array.from({ length: 5 }, (_, i) => `<rect x="${px + 14}" y="${py + 8 + i * 5}" width="${W - 28}" height="1.6" fill="#000" opacity=".28"/>`).join('');
      body = `<rect x="${px}" y="${py}" width="${W}" height="${H}" rx="4" fill="#0b3d2e"/><rect x="${px}" y="${py}" width="${W}" height="${H - 12}" rx="5" fill="url(#${u}h)" stroke="#000" stroke-opacity=".5"/>${fins}<rect x="${px}" y="${py}" width="${W}" height="6" rx="3" fill="${c[0]}"/>
        <text x="${px + 18}" y="${py + H / 2 + 6}" font-family="Space Grotesk,sans-serif" font-size="${so ? 14 : 17}" font-weight="700" fill="#fff">${esc(m.brand.toUpperCase())}</text><text x="${px + 18}" y="${py + H / 2 + 24}" font-family="ui-monospace,monospace" font-size="11" fill="${c[0]}">${m.type}-${m.mt}${m.cl ? ' CL' + m.cl : ''}</text>${m.rgb ? `<rect x="${px + 8}" y="${py - 7}" width="${W - 16}" height="7" rx="3.5" fill="url(#${u}r)" class="rgbbar"/>` : ''}`;
    } else {
      const n = rdimm ? 9 : (m.per >= 16 ? 8 : 4) + (m.ecc ? 1 : 0), cw = (W - 70) / Math.max(n, 5) - 4;
      body = `<rect x="${px}" y="${py}" width="${W}" height="${H}" rx="4" fill="${m.brand === 'Micron' || m.brand === 'Crucial' ? '#151922' : '#0b3d2e'}" stroke="#000" stroke-opacity=".4"/>${Array.from({ length: n }, (_, i) => `<rect x="${px + 14 + i * (cw + 4)}" y="${py + 10}" width="${cw}" height="${H * .36}" rx="2" fill="#17191c" stroke="#555" stroke-width=".6"/>`).join('')}<rect x="${px + W - 92}" y="${py + H * .52}" width="80" height="${H * .34}" rx="3" fill="#e9e9ea"/><text x="${px + W - 52}" y="${py + H * .52 + 13}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8" fill="#222" font-weight="700">${esc(m.brand.toUpperCase().slice(0, 12))}</text><text x="${px + W - 52}" y="${py + H * .52 + 24}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7.5" fill="#444">${m.type}-${m.mt}</text><rect x="${px}" y="${py}" width="6" height="${H}" fill="${c[0]}" opacity=".85"/>`;
    }
    return `<g opacity="${op}">${body}${pins}</g>`;
  };
  return `<svg viewBox="0 0 420 ${so ? 170 : 190}" role="img" aria-label="Illustration of ${esc(m.name)}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${u}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1]}"/><stop offset="1" stop-color="#050506"/></linearGradient><linearGradient id="${u}r" x1="0" x2="1"><stop offset="0" stop-color="#ff2e97"/><stop offset=".33" stop-color="#ffd23f"/><stop offset=".66" stop-color="#00e5ff"/><stop offset="1" stop-color="#9a5aff"/></linearGradient></defs>
  ${count > 1 ? stick(24, -22, .55) : ''}${stick(0, 0, 1)}<text x="210" y="${so ? 162 : 184}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="currentColor" opacity=".7">${m.mods > 1 ? m.mods + '× ' + m.per + 'GB kit' : m.per + 'GB module'} · ${m.form}</text></svg>`;
}
const artOf = (kind, it) => kind === 'gpu' ? gpuArt(it) : ramArt(it);

/* ---------- Favorites / compare / recents ---------- */
const favs = { has: (k, id) => store.get('fav', {})[k + ':' + id] === 1, toggle(k, id) { const f = store.get('fav', {}); if (f[k + ':' + id]) delete f[k + ':' + id]; else f[k + ':' + id] = 1; store.set('fav', f); UI.sync(); return !!f[k + ':' + id]; }, ids: k => Object.keys(store.get('fav', {})).filter(x => x.startsWith(k + ':')).map(x => x.slice(k.length + 1)) };
const cmp = {
  list: () => store.get('cmp', { kind: 'gpu', ids: [] }),
  has: (k, id) => { const c = cmp.list(); return c.kind === k && c.ids.includes(id); },
  toggle(k, id) { let c = cmp.list(); if (c.kind !== k) c = { kind: k, ids: [] }; if (c.ids.includes(id)) c.ids = c.ids.filter(x => x !== id); else { if (c.ids.length >= 4) { UI.toast('Compare holds up to 4. Remove one first.'); return false; } c.ids.push(id); } store.set('cmp', c); UI.sync(); return c.ids.includes(id); },
  clear() { store.set('cmp', { kind: cmp.list().kind, ids: [] }); UI.sync(); }
};
const recent = { add(k, id) { let r = store.get('rec', []).filter(x => x !== k + ':' + id); r.unshift(k + ':' + id); store.set('rec', r.slice(0, 12)); }, list: k => store.get('rec', []).filter(x => x.startsWith(k + ':')).map(x => x.slice(k.length + 1)).filter(id => itemOf(k, id)) };

/* ---------- Detail popup ---------- */
const POPULAR_GPUS = ['nvidia-gtx-1060-6gb', 'nvidia-rtx-3060-12gb', 'nvidia-rtx-4060', 'amd-rx-7800-xt', 'nvidia-rtx-4070-super', 'nvidia-rtx-4090', 'nvidia-rtx-5090'];
const UI = {
  list: [], cur: null, lastFocus: null,
  toast(t) { let el = document.getElementById('toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); clearTimeout(UI._t); UI._t = setTimeout(() => el.classList.remove('on'), 2200); },
  cfg: () => Object.assign({ preset: 'qhd', cap: 32, type: 'ddr5-6000', gpu: 'nvidia-rtx-4070-super' }, store.get('cfg', {})),
  open(kind, id, list) {
    const it = itemOf(kind, id); if (!it) return; if (list) UI.list = list; UI.cur = { kind, id }; recent.add(kind, id);
    if (!UI.lastFocus) UI.lastFocus = document.activeElement;
    let m = document.getElementById('modal'); if (!m) { m = document.createElement('div'); m.id = 'modal'; m.className = 'modal'; m.innerHTML = '<div class="modal-bg" data-close></div><div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="mTitle" tabindex="-1"></div>'; document.body.appendChild(m); m.addEventListener('click', UI.click); }
    const card = m.querySelector('.modal-card'); card.innerHTML = kind === 'gpu' ? UI.gpuHTML(it) : UI.memHTML(it); card.scrollTop = 0;
    m.classList.add('open'); document.documentElement.classList.add('lock'); card.focus({ preventScroll: true }); card.querySelector('.m-close').focus();
    try { history.replaceState(null, '', '#' + kind + '=' + id); } catch (e) {} UI.wire(card, kind, it); UI.sync();
  },
  close() { const m = document.getElementById('modal'); if (!m) return; m.classList.remove('open'); document.documentElement.classList.remove('lock'); UI.cur = null; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if (UI.lastFocus && UI.lastFocus.focus) UI.lastFocus.focus(); UI.lastFocus = null; },
  step(d) { if (!UI.cur || UI.list.length < 2) return; const i = UI.list.indexOf(UI.cur.id), n = UI.list[(i + d + UI.list.length) % UI.list.length]; UI.open(UI.cur.kind, n); },
  click(e) {
    const t = e.target.closest('[data-close],[data-act]'); if (!t) return; if (t.hasAttribute('data-close')) return UI.close();
    const a = t.dataset.act, c = UI.cur; if (!c) return;
    if (a === 'fav') { const on = favs.toggle(c.kind, c.id); UI.toast(on ? 'Saved to favorites' : 'Removed from favorites'); }
    else if (a === 'cmp') { const on = cmp.toggle(c.kind, c.id); if (on) UI.toast('Added to compare'); }
    else if (a === 'share') { navigator.clipboard?.writeText(location.href).then(() => UI.toast('Link copied')).catch(() => {}); }
    else if (a === 'prev') UI.step(-1); else if (a === 'next') UI.step(1);
    else if (a === 'open') UI.open(t.dataset.kind, t.dataset.id);
  },
  wire(card, kind, it) {
    card.querySelectorAll('[data-cfg]').forEach(s => s.onchange = () => { const c = UI.cfg(); c[s.dataset.cfg] = s.dataset.cfg === 'cap' ? +s.value : s.value; store.set('cfg', c); const y = card.scrollTop; UI.open(kind, it.id); card.scrollTop = y; });
  },
  sync() {   // reflect state in open modal, cards on the page, and the compare tray
    document.querySelectorAll('[data-fav]').forEach(b => { const [k, id] = b.dataset.fav.split(':'); b.setAttribute('aria-pressed', favs.has(k, id)); });
    document.querySelectorAll('[data-cmp]').forEach(b => { const [k, id] = b.dataset.cmp.split(':'); b.setAttribute('aria-pressed', cmp.has(k, id)); });
    const c = UI.cur; if (c) { const f = document.querySelector('#modal [data-act=fav]'), p = document.querySelector('#modal [data-act=cmp]'); if (f) { f.setAttribute('aria-pressed', favs.has(c.kind, c.id)); f.lastChild.textContent = favs.has(c.kind, c.id) ? 'Favorited' : 'Favorite'; } if (p) { p.setAttribute('aria-pressed', cmp.has(c.kind, c.id)); p.lastChild.textContent = cmp.has(c.kind, c.id) ? 'In compare' : 'Compare'; } }
    let tray = document.getElementById('tray'); const L = cmp.list();
    if (!tray) { tray = document.createElement('div'); tray.id = 'tray'; tray.className = 'tray'; document.body.appendChild(tray); tray.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) cmp.toggle(L2().kind, b.dataset.rm); if (e.target.closest('[data-clear]')) cmp.clear(); }); }
    const L2 = cmp.list; tray.classList.toggle('on', L.ids.length > 0 && !/compare\.html/.test(location.pathname));
    tray.innerHTML = `<span class="small muted">Compare ${L.kind === 'gpu' ? 'GPUs' : 'memory'}</span>${L.ids.map(id => `<span class="chip">${esc(itemOf(L.kind, id)?.short || itemOf(L.kind, id)?.name.replace(/ DDR\d.*/, '') || id)}<button type="button" data-rm="${id}" aria-label="Remove">×</button></span>`).join('')}<a class="btn btn--sm" href="compare.html">Compare ${L.ids.length}</a><button class="btn btn--ghost btn--sm" type="button" data-clear>Clear</button>`;
  },
  card(kind, it, list, opt = {}) {
    const k = kind, big = k === 'gpu' ? it.score : it.mt;
    return `<article class="pcard" data-open="${k}:${it.id}"><button class="pcard-hit" type="button" aria-label="Open ${esc(it.name)}"></button><div class="pcard-art">${k === 'gpu' ? gpuArt(it) : ramArt(it)}</div>
      <div class="pcard-body"><div class="pcard-top"><span class="pill tier-${k === 'gpu' ? it.tier : 'm'}">${k === 'gpu' ? 'Tier ' + it.tier : it.type}</span><span class="tools"><button class="mini" type="button" data-fav="${k}:${it.id}" aria-pressed="${favs.has(k, it.id)}" aria-label="Favorite">♥</button><button class="mini" type="button" data-cmp="${k}:${it.id}" aria-pressed="${cmp.has(k, it.id)}" aria-label="Add to compare">⇄</button></span></div>
      <h3 class="pcard-name">${esc(k === 'gpu' ? it.name : it.brand + ' ' + it.line.replace(/ (DDR\d|LPDDR5X).*$/, ''))}</h3>
      <p class="small muted">${k === 'gpu' ? `${it.arch} · ${it.year} · ${it.vram}GB ${it.memType}` : `${it.type}-${it.mt}${it.cl ? ' CL' + it.cl : ''} · ${it.total}GB${it.mods > 1 ? ' (' + it.mods + '×' + it.per + ')' : ''}`}</p>
      <p class="pcard-stat">${opt.stat || ''}</p></div></article>`;
  },
  bar(label, val, max, txt, cls = '') { return `<div class="mbar"><span>${label}</span><span class="bar ${cls}"><i style="width:${Math.max(2, Math.min(100, val / max * 100))}%"></i></span><b class="num">${txt}</b></div>`; },
  head(kind, it, tags, sub) {
    const c = UI.list.length > 1;
    return `<button class="m-close icon-btn" type="button" data-close aria-label="Close">✕</button><div class="m-top"><div class="m-art">${artOf(kind, it)}<small class="muted">Generated illustration, not a photo</small></div><div class="m-id"><p class="caps">${sub}</p><h2 class="h1" id="mTitle">${esc(it.name)}</h2><div class="m-tags">${tags.map(t => `<span class="pill">${t}</span>`).join('')}</div>
    <div class="m-actions"><a class="btn" href="${kind === 'gpu' ? `simulator.html?a=${simId(it.id)}&ac=${UI.cfg().cap}&at=${UI.cfg().type}&p=${UI.cfg().preset}` : `simulator.html?ac=${it.total}&at=${it.type.toLowerCase()}-${it.mt}${it.cl ? '-' + it.cl : ''}&ah=${it.mods >= 2 ? 2 : 1}&a=${simId(UI.cfg().gpu)}&p=${UI.cfg().preset}`}">Open in simulator</a><button class="btn btn--ghost" type="button" data-act="cmp" aria-pressed="false">Compare</button><button class="btn btn--ghost" type="button" data-act="fav" aria-pressed="false"><span aria-hidden="true">♥ </span>Favorite</button><button class="btn btn--ghost" type="button" data-act="share">Copy link</button></div>
    ${c ? '<div class="m-nav"><button class="btn btn--ghost btn--sm" type="button" data-act="prev">← Previous</button><button class="btn btn--ghost btn--sm" type="button" data-act="next">Next →</button><span class="small muted">in this list · use arrow keys</span></div>' : ''}</div></div>`;
  },
  specs(rows) { return `<dl class="specs">${rows.filter(r => r[1] !== undefined && r[1] !== '').map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`; },
  similar(kind, arr) { return `<div class="sim-row">${arr.map(x => `<button class="chip chip-btn" type="button" data-act="open" data-kind="${kind}" data-id="${x.id}">${esc(kind === 'gpu' ? x.name : x.brand + ' ' + x.line.replace(/ (DDR\d|LPDDR5X).*$/, '') + ' ' + x.type + '-' + x.mt + ' ' + x.total + 'GB')}</button>`).join('')}</div>`; },
  gpuHTML(g) {
    const c = UI.cfg(), rt = ramType(c.type), P = Object.values(PRESETS), sel = PRESETS[c.preset], e = estimate(g, c.cap, rt, sel), run = simulateRun(e, 8);
    const rows = P.map(p => { const ee = estimate(g, c.cap, rt, p), r = simulateRun(ee, 6), fit = g.vram >= p.vram ? 'ok' : g.vram >= p.vram * .75 ? 'warn' : 'bad'; return `<div class="mbar"><span>${p.label}</span><span class="bar"><i style="width:${Math.max(2, Math.min(100, r.avg / 3.6))}%"></i></span><b class="num">${Math.round(r.avg)} FPS<small class="muted"> · 1% ${Math.round(r.low1)}</small></b><span class="pill ${fit}">${fit === 'ok' ? 'VRAM ok' : fit === 'warn' ? 'VRAM tight' : 'VRAM overflow'}</span></div>`; }).join('');
    const sim = GPUS.filter(x => x.id !== g.id).sort((a, b) => Math.abs(a.score - g.score) - Math.abs(b.score - g.score)).slice(0, 5);
    const opts = (arr, cur, f) => arr.map(x => `<option value="${f(x)[0]}"${String(f(x)[0]) === String(cur) ? ' selected' : ''}>${f(x)[1]}</option>`).join('');
    return UI.head('gpu', g, [`${g.vram}GB ${g.memType}`, `${g.tdp}W`, g.arch, g.year], `${g.vendor} · Tier ${g.tier}`) + `<div class="m-body">
    <div class="tiles"><div class="tile"><span class="caps">Score</span><b class="serif">${g.score}</b><small class="muted">of 1000</small></div><div class="tile"><span class="caps">${sel.label}</span><b class="serif">${Math.round(run.avg)}</b><small class="muted">FPS · 1% low ${Math.round(run.low1)}</small></div><div class="tile"><span class="caps">Memory bandwidth</span><b class="serif">${g.bw}</b><small class="muted">GB/s</small></div><div class="tile"><span class="caps">Efficiency</span><b class="serif">${g.ppw}</b><small class="muted">score per watt</small></div></div>
    <h3 class="h3">Estimated performance</h3><div class="cfgbar"><label>Paired with <select class="select sm" data-cfg="cap">${opts(RAM_CAPS, c.cap, x => [x, x + ' GB'])}</select></label><select class="select sm" data-cfg="type" aria-label="Memory type">${opts(RAM_TYPES, c.type, x => [x.id, x.label])}</select><label>Highlight <select class="select sm" data-cfg="preset">${opts(P, c.preset, x => [x.id, x.label])}</select></label></div>${rows}
    <h3 class="h3">Specifications</h3>${UI.specs([['Architecture', g.arch], ['Process', g.node], ['Shader cores', g.cores.toLocaleString()], ['Boost clock', g.boost + ' MHz'], ['Memory', `${g.vram}GB ${g.memType}`], ['Memory bus', g.bus + '-bit'], ['Bandwidth', g.bw + ' GB/s'], ['FP32 compute', g.tflops + ' TFLOPS'], ['Board power', g.tdp + ' W'], ['Suggested PSU', '~' + g.psu + ' W'], ['Power connector', g.slotOnly ? 'None, slot powered' : g.tdp > 300 ? '12VHPWR / multiple 8-pin' : '6/8-pin or 12VHPWR'], ['Released', g.year], ['Ray tracing', g.rt], ['Upscaling', g.upscale], ['Best suited to', g.res]])}
    <div class="two-col"><div><h3 class="h3">Strengths</h3><ul class="tick">${g.pros.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h3 class="h3">Considerations</h3><ul class="warn-list">${g.cons.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
    <h3 class="h3">Similar cards</h3>${UI.similar('gpu', sim)}<p class="small muted">Scores are relative estimates. Specs are typical reference values; partner cards vary.</p></div>`;
  },
  memHTML(m) {
    const c = UI.cfg(), g = gpuById(c.gpu) || gpuById('nvidia-rtx-4070-super'), P = Object.values(PRESETS), rt = { f: m.f, label: m.type + '-' + m.mt };
    const opts = (arr, cur, f) => arr.map(x => `<option value="${f(x)[0]}"${String(f(x)[0]) === String(cur) ? ' selected' : ''}>${f(x)[1]}</option>`).join('');
    const rows = P.map(p => { const e = estimate(g, m.total, rt, p), r = simulateRun(e, 6), v = e.pressure < .02 ? ['ok', 'Smooth'] : e.pressure < .35 ? ['warn', 'Tight'] : ['bad', 'Stutters']; return `<div class="mbar"><span>${p.label}</span><span class="bar"><i style="width:${Math.max(2, Math.min(100, r.avg / 3.6))}%"></i></span><b class="num">${Math.round(r.avg)} FPS<small class="muted"> · 1% ${Math.round(r.low1)}</small></b><span class="pill ${v[0]}">${v[1]}</span></div>`; }).join('');
    const sim = MEMS.filter(x => x.id !== m.id && x.type === m.type && x.form === m.form && x.total === m.total).sort((a, b) => Math.abs(a.mt - m.mt) - Math.abs(b.mt - m.mt) || Math.abs(a.cl - m.cl) - Math.abs(b.cl - m.cl)).slice(0, 5);
    const notes = []; if (m.mods === 1 && m.form === 'DIMM' && m.type !== 'DDR2') notes.push('Single module runs single-channel. A matching second module (dual-channel) usually adds a noticeable bandwidth and 1% low gain.'); if (m.mods >= 2) notes.push(`Matched ${m.mods}-module kit for dual-channel operation (${m.bw} GB/s peak).`);
    if (/XMP|EXPO/.test(m.prof)) notes.push(`Enable ${m.prof.replace(' / ', ' or ')} in the BIOS to reach the rated ${m.mt} MT/s; otherwise it runs at the slower JEDEC default.`); if (m.rgb) notes.push('RGB lighting is controlled through the motherboard header or the brand’s software.'); if (m.ecc) notes.push('ECC memory needs a CPU and board that support it, and is not meant for gaming builds.'); if (m.form === 'SO-DIMM') notes.push('SO-DIMM is the laptop and mini-PC size. It will not fit a desktop slot.'); if (m.form === 'Soldered') notes.push('Soldered to the board, so it cannot be upgraded later.'); if (m.h >= 44 && m.form === 'DIMM') notes.push(`${m.h} mm tall: check clearance under large CPU air coolers.`); if (m.type === 'DDR3' || m.type === 'DDR2') notes.push('Legacy standard. Only useful for upgrading older systems.'); if (m.total <= 8 && m.type === 'DDR5') notes.push('8GB or less is too small for current games and will cause streaming stutter.');
    return UI.head('mem', m, [`${m.type}-${m.mt}`, m.cl ? 'CL' + m.cl : 'LPDDR', `${m.total}GB`, m.form, m.rgb ? 'RGB' : 'No RGB'], `${m.brand} · ${m.use}`) + `<div class="m-body">
    <div class="tiles"><div class="tile"><span class="caps">Speed</span><b class="serif">${m.mt}</b><small class="muted">MT/s (${m.mt / 2} MHz)</small></div><div class="tile"><span class="caps">First-word latency</span><b class="serif">${m.lat || 'n/a'}</b><small class="muted">${m.lat ? 'ns' : 'soldered'}</small></div><div class="tile"><span class="caps">Peak bandwidth</span><b class="serif">${m.bw}</b><small class="muted">GB/s ${m.mods >= 2 ? 'dual-channel' : 'single-channel'}</small></div><div class="tile"><span class="caps">Capacity</span><b class="serif">${m.total}</b><small class="muted">GB total</small></div></div>
    <h3 class="h3">Estimated gaming impact</h3><div class="cfgbar"><label>With GPU <select class="select sm" data-cfg="gpu">${opts(GPUS, g.id, x => [x.id, x.name])}</select></label></div>${rows}<p class="small muted">Speed factor ${m.f.toFixed(2)} · ${m.total}GB capacity. See how this is modelled on the <a href="how.html">method page</a>.</p>
    <h3 class="h3">Specifications</h3>${UI.specs([['Brand', m.brand], ['Product line', m.line], ['Type', m.type], ['Form factor', m.form], ['Kit', m.mods > 1 ? `${m.mods} × ${m.per}GB (${m.total}GB)` : `${m.per}GB single module`], ['Data rate', m.mt + ' MT/s'], ['Timings', m.timings], ['Latency', m.lat ? m.lat + ' ns' : 'n/a'], ['Voltage', m.volt + ' V'], ['Memory profile', m.prof], ['Per-module bandwidth', m.bwModule + ' GB/s'], ['RGB lighting', m.rgb ? 'Yes' : 'No'], ['Heat spreader', m.form === 'Soldered' ? 'n/a' : m.heat ? 'Yes' : 'No (bare PCB)'], ['Height', m.h ? m.h + ' mm' : 'n/a'], ['Low profile', m.form === 'DIMM' ? (m.h <= 33 ? 'Yes' : 'No') : 'n/a'], ['ECC', m.ecc ? 'Yes' : 'No'], ['Compatible platforms', m.plat], ['Best for', m.use]])}
    <h3 class="h3">Good to know</h3><ul class="tick">${notes.map(x => `<li>${x}</li>`).join('') || '<li>Straightforward drop-in kit for its platform.</li>'}</ul>
    <h3 class="h3">Similar kits</h3>${UI.similar('mem', sim)}<p class="small muted">Catalog lists typical configurations of real product lines. Check the manufacturer for exact part numbers and motherboard compatibility lists.</p></div>`;
  }
};
/* open on click of any [data-open] card, but not its fav/compare buttons */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fav],[data-cmp]'); if (b) { e.stopPropagation(); const [k, id] = (b.dataset.fav || b.dataset.cmp).split(':'); if (b.dataset.fav) favs.toggle(k, id); else cmp.toggle(k, id); return; }
  const c = e.target.closest('[data-open]'); if (c) { const [k, id] = c.dataset.open.split(':'); UI.lastFocus = c.querySelector('.pcard-hit') || c; UI.open(k, id, window.__openList ? window.__openList(k) : []); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') for (const id of ['help', 'studio']) { const el = document.getElementById(id); if (el && el.classList.contains('open')) { e.preventDefault(); Overlay.close(id); return; } }
  if (e.key === '?' && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); Overlay.help(); return; }
  const open = document.getElementById('modal')?.classList.contains('open');
  if (open) { if (e.key === 'Escape') { e.preventDefault(); UI.close(); } else if (e.key === 'ArrowRight' && !/SELECT|INPUT/.test(e.target.tagName)) UI.step(1); else if (e.key === 'ArrowLeft' && !/SELECT|INPUT/.test(e.target.tagName)) UI.step(-1);
    else if (e.key === 'Tab') { const f = [...document.querySelectorAll('#modal .modal-card :is(button,a,select,[tabindex="0"])')].filter(x => x.offsetParent); if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); Palette.open(); }
});
document.addEventListener('click', e => { if (e.target.closest('#searchBtn')) Palette.open(); });

/* ---------- Ctrl/Cmd+K search ---------- */
const Palette = {
  open() {
    let p = document.getElementById('pal'); if (!p) { p = document.createElement('div'); p.id = 'pal'; p.className = 'modal pal'; p.innerHTML = '<div class="modal-bg" data-pclose></div><div class="modal-card pal-card" role="dialog" aria-modal="true" aria-label="Search"><input class="input" id="palIn" type="text" placeholder="Search GPUs, memory kits, brands, pages…" autocomplete="off" spellcheck="false"><ul id="palList" role="listbox"></ul><p class="small muted">↑↓ to move · Enter to open · Esc to close</p></div>'; document.body.appendChild(p);
      p.addEventListener('click', e => { if (e.target.closest('[data-pclose]')) Palette.close(); const li = e.target.closest('li[data-i]'); if (li) Palette.go(+li.dataset.i); });
      p.querySelector('input').addEventListener('input', Palette.render); p.querySelector('input').addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); Palette.i = Math.min(Palette.res.length - 1, Palette.i + 1); Palette.paint(); } else if (e.key === 'ArrowUp') { e.preventDefault(); Palette.i = Math.max(0, Palette.i - 1); Palette.paint(); } else if (e.key === 'Enter') { e.preventDefault(); Palette.go(Palette.i); } else if (e.key === 'Escape') { e.stopPropagation(); Palette.close(); } }); }
    p.classList.add('open'); document.documentElement.classList.add('lock'); const i = p.querySelector('input'); i.value = ''; Palette.i = 0; Palette.render(); i.focus();
  },
  close() { document.getElementById('pal')?.classList.remove('open'); if (!document.getElementById('modal')?.classList.contains('open')) document.documentElement.classList.remove('lock'); },
  render() {
    const q = document.getElementById('palIn').value.toLowerCase().split(/\s+/).filter(Boolean), r = [];
    const pages = NAV.concat(MORE).map(([h, t]) => ({ t: 'page', label: t, href: h }));
    if (!q.length) { r.push(...pages.slice(0, 6)); for (const id of recent.list('gpu').slice(0, 3)) r.push({ t: 'gpu', id }); for (const id of recent.list('mem').slice(0, 3)) r.push({ t: 'mem', id }); }
    else { r.push(...pages.filter(p => q.every(x => p.label.toLowerCase().includes(x))).slice(0, 3)); for (const g of GPUS) if (q.every(x => (g.name + ' ' + g.vendor + ' ' + g.arch).toLowerCase().includes(x))) { r.push({ t: 'gpu', id: g.id }); if (r.length > 22) break; } let n = 0; for (const m of MEMS) if (q.every(x => (m.name + ' ' + m.use + ' ' + m.prof).toLowerCase().includes(x))) { r.push({ t: 'mem', id: m.id }); if (++n >= 12) break; } }
    Palette.res = r.slice(0, 30); Palette.i = 0; Palette.paint();
  },
  paint() { document.getElementById('palList').innerHTML = Palette.res.map((x, i) => `<li role="option" data-i="${i}" aria-selected="${i === Palette.i}"><span class="pill">${x.t === 'page' ? 'Page' : x.t === 'gpu' ? 'GPU' : 'Memory'}</span>${esc(x.t === 'page' ? x.label : nameOf(x.t, x.id))}</li>`).join('') || '<li class="muted">No matches</li>'; document.querySelector('#palList [aria-selected=true]')?.scrollIntoView({ block: 'nearest' }); },
  go(i) { const x = Palette.res[i]; if (!x) return; Palette.close(); if (x.t === 'page') location.href = x.href; else { UI.lastFocus = null; UI.open(x.t, x.id, []); } }
};
window.addEventListener('DOMContentLoaded', () => { UI.sync(); const m = location.hash.match(/^#(gpu|mem)=(.+)$/); if (m && itemOf(m[1], m[2])) UI.open(m[1], m[2], []); });
window.addEventListener('hashchange', () => { const m = location.hash.match(/^#(gpu|mem)=(.+)$/); if (m && itemOf(m[1], m[2]) && !(UI.cur && UI.cur.id === m[2])) UI.open(m[1], m[2], []); });

/* ---------- RTX Studios popup + shortcuts help ---------- */
const SITES = [
  { n: 'Days Until', d: 'Countdowns to any date, holiday or event, with shareable themes and a calm, readable design.', u: 'https://days-until-3pa.pages.dev', c: '#c2410c', i: 'D' },
  { n: 'Who Knows', d: 'A public place to post questions and share answers. No sign-in needed.', u: 'https://whoknows-app.pages.dev', c: '#121110', i: '?' },
  { n: 'Rigscope', d: 'This site: simulate and compare GPU and RAM builds with real frame pacing.', u: 'index.html', c: '#c2410c', i: 'R', here: true }
];
const AVATAR = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#1b1a19"/><circle cx="60" cy="46" r="20" fill="#bdb6ad"/><path d="M20 112c4-26 22-38 40-38s36 12 40 38z" fill="#bdb6ad"/><rect x="38" y="92" width="44" height="16" rx="8" fill="#c2410c"/><text x="60" y="104" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="11" fill="#fff">RTX</text></svg>');
const Overlay = {
  ensure(id, cls, html) { let m = document.getElementById(id); if (!m) { m = document.createElement('div'); m.id = id; m.className = 'modal'; m.innerHTML = `<div class="modal-bg" data-oclose="${id}"></div><div class="modal-card ${cls}" role="dialog" aria-modal="true" aria-labelledby="${id}T" tabindex="-1">${html}</div>`; document.body.appendChild(m); m.addEventListener('click', e => { if (e.target.closest('[data-oclose]')) Overlay.close(id); }); } return m; },
  open(id) { const m = document.getElementById(id); m.classList.add('open'); document.documentElement.classList.add('lock'); Overlay.prev = document.activeElement; (m.querySelector('.m-close') || m.querySelector('.modal-card')).focus(); },
  close(id) { const m = document.getElementById(id); if (!m) return; m.classList.remove('open'); if (!document.querySelector('.modal.open')) document.documentElement.classList.remove('lock'); if (Overlay.prev && Overlay.prev.focus) Overlay.prev.focus(); },
  studio() {
    Overlay.ensure('studio', 'studio-card', `<button class="m-close icon-btn" type="button" data-oclose="studio" aria-label="Close">✕</button>
      <div class="studio-top"><img class="avatar" src="media/profile.jpg" alt="RTX Studios profile picture" width="112" height="112" onerror="this.onerror=null;this.src=AVATAR"><div><p class="caps">Designer and developer</p><h2 class="h1" id="studioT">RTX Studios</h2></div></div>
      <div class="studio-body"><div><h3 class="h3">About me</h3><p class="muted" style="margin-top:var(--s2)">I design and build small, fast web tools with a calm, editorial look: warm neutrals, sharp type and no clutter. Everything I make works on any screen, needs no sign-in, and is built to be clear at a glance. Rigscope, Days Until and Who Knows share the same design language and the same care for detail.</p></div>
      <div><h3 class="h3" style="margin-bottom:var(--s3)">Other sites I've designed</h3><div class="grid" style="gap:var(--s3)">${SITES.map(x => `<a class="site-link" href="${x.u}"${x.here ? '' : ' target="_blank" rel="noopener noreferrer"'}><span class="site-ico" style="background:${x.c}" aria-hidden="true">${x.i}</span><span><b style="font-weight:500">${x.n}</b>${x.here ? ' <span class="pill">You are here</span>' : ''}<br><span class="small muted">${x.d}</span></span><span class="btn btn--ghost btn--sm">${x.here ? 'Home' : 'Visit'}</span></a>`).join('')}</div></div></div>`);
    Overlay.open('studio');
  },
  help() {
    const K = (k, d) => `<kbd>${k}</kbd><span>${d}</span>`;
    Overlay.ensure('help', 'studio-card', `<button class="m-close icon-btn" type="button" data-oclose="help" aria-label="Close">✕</button><div class="m-body"><h2 class="h1" id="helpT">Keyboard shortcuts</h2>
      <h3 class="h3">Everywhere</h3><div class="keys">${K('Ctrl K', 'Search every GPU, kit and page')}${K('?', 'Show this help')}${K('Esc', 'Close any popup')}</div>
      <h3 class="h3">In a part popup</h3><div class="keys">${K('← →', 'Previous or next part in the list')}</div>
      <h3 class="h3">In the simulator</h3><div class="keys">${K('Space', 'Play or pause')}${K('V', 'Single or split view')}${K('H', 'Show or hide the HUD')}${K('S', 'Swap builds A and B')}${K('1–4', 'Switch graphics preset')}${K('B', 'Run the 30-second benchmark')}${K('P', 'Save the current frame')}${K('F', 'Full screen')}</div></div>`);
    Overlay.open('help');
  }
};
document.addEventListener('click', e => { if (e.target.closest('[data-studio]')) { e.preventDefault(); Overlay.studio(); } });
