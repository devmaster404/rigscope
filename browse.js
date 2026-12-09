/* Generic catalog browser used by Browse GPUs and Browse Memory: search, chips, filters, sort, cards/table, favorites, pagination. */
'use strict';
function mountBrowse(c) {
  const root = document.getElementById('browse'), kind = c.kind, vals = {}, pageSize = 48;
  let view = store.get('view-' + kind, 'cards'), shown = pageSize, favOnly = false, sortId = c.sorts[0].id, q = '';
  const ctrl = c.controls, sels = ctrl.filter(x => x.type === 'select'), chips = ctrl.filter(x => x.type === 'chips'), checks = ctrl.filter(x => x.type === 'check');
  root.innerHTML = `
  <div class="toolbar"><div class="field grow"><label for="bq">Search</label><input class="input" id="bq" type="search" placeholder="${c.placeholder}" autocomplete="off"></div>
    <div class="field"><label for="bs">Sort by</label><select class="select" id="bs">${c.sorts.map(s => `<option value="${s.id}">${s.label}</option>`).join('')}</select></div>
    ${c.ctx.map(x => `<div class="field"><label for="x_${x.id}">${x.label}</label><select class="select" id="x_${x.id}">${x.opts.map(o => `<option value="${o[0]}"${String(o[0]) === String(x.def) ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></div>`).join('')}
    <div class="seg viewtog" id="viewTog" role="group" aria-label="View"><button type="button" data-v="cards">Cards</button><button type="button" data-v="table">Table</button></div></div>
  ${chips.map(x => `<div class="facets" data-chips="${x.id}" role="group" aria-label="${x.label}">${[['', 'All']].concat(x.opts).map(o => `<button class="chip chip-btn" type="button" data-v="${o[0]}" aria-pressed="${o[0] === ''}">${o[1]}</button>`).join('')}</div>`).join('')}
  <details class="morefilters" open><summary class="small muted" style="min-height:36px">Filters</summary><div class="toolbar">${sels.map(x => `<div class="field"><label for="f_${x.id}">${x.label}</label><select class="select" id="f_${x.id}"><option value="">Any</option>${x.opts.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>`).join('')}
    <div class="field"><span class="lab">Show only</span><div class="facets" style="margin:0">${checks.map(x => `<button class="chip chip-btn" type="button" data-check="${x.id}" aria-pressed="false">${x.label}</button>`).join('')}<button class="chip chip-btn" type="button" data-check="__fav" aria-pressed="false">♥ Favorites</button><button class="chip chip-btn" type="button" id="reset">Reset</button></div></div></div></details>
  <div class="rec" id="rec"></div><p class="small muted" id="count" style="margin-bottom:var(--s3)"></p><div id="out"></div><div class="more" id="more"></div>`;
  const $ = id => document.getElementById(id), ctxv = () => Object.fromEntries(c.ctx.map(x => [x.id, $('x_' + x.id).value]));
  let list = [];
  const draw = () => {
    const cx = c.prep(ctxv()), toks = q.toLowerCase().split(/\s+/).filter(Boolean), fav = new Set(favs.ids(kind));
    list = c.items.filter(it => (!toks.length || toks.every(t => c.text(it).includes(t))) && sels.every(x => !vals[x.id] || x.test(it, vals[x.id])) && chips.every(x => !vals[x.id] || x.test(it, vals[x.id])) && checks.every(x => !vals[x.id] || x.test(it)) && (!favOnly || fav.has(it.id)));
    const sv = c.sorts.find(s => s.id === sortId); list = list.map(it => [it, c.est(it, cx)]).sort((a, b) => sv.cmp(a[0], b[0], a[1], b[1])).map(x => x[0]);
    window.__openList = () => list.map(x => x.id);
    $('count').textContent = `${list.length} of ${c.items.length} ${c.noun}`;
    const rec = recent.list(kind).slice(0, 6); $('rec').innerHTML = rec.length ? `<span class="caps">Recently viewed</span><div class="sim-row">${rec.map(id => `<button class="chip chip-btn" type="button" data-open="${kind}:${id}">${esc(itemOf(kind, id).short || itemOf(kind, id).name)}</button>`).join('')}</div>` : '';
    const slice = list.slice(0, shown);
    if (!list.length) $('out').innerHTML = '<div class="empty">Nothing matches those filters. Try resetting them.</div>';
    else if (view === 'cards') $('out').innerHTML = `<div class="pgrid">${slice.map(it => UI.card(kind, it, list, { stat: c.stat(it, c.est(it, cx), cx) })).join('')}</div>`;
    else $('out').innerHTML = `<div class="tbl-wrap"><table><thead><tr>${c.cols.map(x => `<th class="${x.n ? 'n' : ''}">${x.h}</th>`).join('')}<th></th></tr></thead><tbody>${slice.map(it => { const e = c.est(it, cx); return `<tr data-open="${kind}:${it.id}" tabindex="0" style="cursor:pointer">${c.cols.map(x => `<td class="${x.n ? 'n' : ''}">${x.f(it, e, cx)}</td>`).join('')}<td class="tools"><button class="mini" type="button" data-fav="${kind}:${it.id}" aria-pressed="${favs.has(kind, it.id)}" aria-label="Favorite">♥</button><button class="mini" type="button" data-cmp="${kind}:${it.id}" aria-pressed="${cmp.has(kind, it.id)}" aria-label="Compare">⇄</button></td></tr>`; }).join('')}</tbody></table></div>`;
    $('more').innerHTML = list.length > shown ? `<button class="btn btn--ghost" type="button" id="moreBtn">Show ${Math.min(pageSize, list.length - shown)} more (${list.length - shown} left)</button>` : '';
    $('viewTog').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view));
  };
  const redo = () => { shown = pageSize; draw(); };
  $('bq').oninput = e => { q = e.target.value; redo(); }; $('bs').onchange = e => { sortId = e.target.value; redo(); };
  c.ctx.forEach(x => $('x_' + x.id).onchange = () => draw());
  sels.forEach(x => $('f_' + x.id).onchange = e => { vals[x.id] = e.target.value; redo(); });
  root.addEventListener('click', e => {
    const ch = e.target.closest('[data-chips] .chip-btn'); if (ch) { const id = ch.parentNode.dataset.chips; vals[id] = ch.dataset.v; ch.parentNode.querySelectorAll('.chip-btn').forEach(b => b.setAttribute('aria-pressed', b === ch)); return redo(); }
    const ck = e.target.closest('[data-check]'); if (ck) { const id = ck.dataset.check, on = ck.getAttribute('aria-pressed') !== 'true'; ck.setAttribute('aria-pressed', on); if (id === '__fav') favOnly = on; else vals[id] = on; return redo(); }
    if (e.target.closest('#reset')) { for (const k in vals) delete vals[k]; favOnly = false; q = ''; $('bq').value = ''; root.querySelectorAll('select[id^=f_]').forEach(s => s.value = ''); root.querySelectorAll('[data-check]').forEach(b => b.setAttribute('aria-pressed', 'false')); root.querySelectorAll('[data-chips]').forEach(g => g.querySelectorAll('.chip-btn').forEach((b, i) => b.setAttribute('aria-pressed', i === 0))); return redo(); }
    if (e.target.closest('#moreBtn')) { shown += pageSize; return draw(); }
    const v = e.target.closest('#viewTog button'); if (v) { view = v.dataset.v; store.set('view-' + kind, view); draw(); }
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('tr[data-open]')) e.target.click(); });
  document.addEventListener('click', e => { if (e.target.closest('[data-fav]')) setTimeout(() => { if (favOnly) draw(); }, 0); });
  draw();
}
