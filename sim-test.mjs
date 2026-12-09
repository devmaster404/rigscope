// Tests the engine inside simulator.html (extracted between the ENGINE markers).  node sim-test.mjs
import fs from 'node:fs'
import assert from 'node:assert/strict'
const html = fs.readFileSync(new URL('./simulator.html', import.meta.url), 'utf8')
const code = html.slice(html.indexOf('/*ENGINE-START*/'), html.indexOf('/*ENGINE-END*/'))
const E = new Function(code + '; return { GPUS, RAMS, CPUS, WORK, RES, UPS, BG, CAPS, KITS, simulate, gpuById, ramById, cpuById }')()
const { GPUS, RAMS, CPUS, WORK, RES, UPS, BG, CAPS, KITS, simulate } = E
const W = (job, o = {}) => ({ job, res: '1080p', ups: 'native', fg: 1, bg: [], ...o })
const C = (o = {}) => ({ gpu: 'nvidia-rtx-5050', cpu: 'mid', cap: 32, ram: 'ddr5-6000-36', ch: 2, ...o })
let n = 0; const t = (name, f) => { f(); n++; console.log('ok  ' + name) }

t('database sizes and fields', () => {
  assert.ok(GPUS.length >= 50, GPUS.length); assert.equal(new Set(GPUS.map(g => g.id)).size, GPUS.length)
  for (const g of GPUS) for (const k of ['vram', 'bus', 'bw', 'raster', 'rtScore', 'tdp']) assert.ok(Number.isFinite(g[k]), g.name + ' ' + k)
  assert.equal(RAMS.length, 17); assert.deepEqual(CAPS, [4, 8, 12, 16, 24, 32, 48, 64, 96, 128])
  for (const k of KITS) assert.ok(E.ramById(k.ram), k.name)
})
t('RTX 5050 calibration anchors (mid and high CPU tiers, 32GB DDR5-6000)', () => {
  const anchors = [['fn-perf', 265, 380], ['cs2-low', 265, 380], ['rl', 350, 420], ['cp-raster', 95, 125], ['cp-rt', 35, 48]]
  for (const cpu of ['mid', 'high']) for (const ram of ['ddr5-6000-36', 'ddr5-6000-30']) for (const [j, lo, hi] of anchors) {
    const r = simulate(C({ cpu, ram }), W(j)), tol = cpu === 'high' ? 1.05 : 1
    console.log(`    ${cpu.padEnd(4)} ${ram} ${j.padEnd(9)} ${r.avg.toFixed(0).padStart(4)} fps  1%=${r.low1.toFixed(0)}  0.1%=${r.low01.toFixed(0)}  ${r.bottleneck}`)
    assert.ok(r.avg >= lo && r.avg <= hi * tol, `${cpu} ${ram} ${j}: ${r.avg.toFixed(1)} not in ${lo}-${hi}`)
  }
  const pt = simulate(C(), W('cp-pt')).avg; assert.ok(pt > 15 && pt < 25, 'path tracing ' + pt)
})
t('every combination is finite and sane', () => {
  let count = 0
  for (const g of GPUS) for (const cpu of CPUS) for (const j of WORK) for (const res of Object.keys(RES)) for (const ups of Object.keys(UPS)) for (const fg of [1, 2, 4]) for (const [cap, ram, ch] of [[4, 'ddr3-1600-11', 1], [16, 'ddr4-3200-16', 2], [32, 'ddr5-6000-30', 2], [128, 'ddr5-8000-38', 4]]) {
    const r = simulate({ gpu: g.id, cpu: cpu.id, cap, ram, ch }, W(j.id, { res, ups, fg, bg: cap === 4 ? ['chrome'] : [] })); count++
    if (r.unsupported) continue
    for (const k of ['avg', 'base', 'low1', 'low01', 'gpuUtil', 'cpuUtil', 'ramUsed', 'gpuW', 'sysW']) assert.ok(Number.isFinite(r[k]) && r[k] >= 0, `${g.name} ${j.id} ${k}=${r[k]}`)
    assert.ok(r.low1 <= r.avg * 1.0001 && r.low01 <= r.low1 * 1.0001, `${g.name} ${j.id} lows above average`)
    assert.ok(r.avg < 1500, `${g.name} ${j.id} ${r.avg}`)
  }
  console.log(`    ${count} combinations`)
})
t('ordering: faster GPUs are faster where GPU-bound (4K Cyberpunk raster, flagship CPU)', () => {
  const fps = id => simulate(C({ gpu: id, cpu: 'flag', ram: 'ddr5-6000-30' }), W('cp-raster', { res: '4k' })).avg
  const chain = ['nvidia-rtx-5090', 'nvidia-rtx-4090', 'nvidia-rtx-5080', 'nvidia-rtx-5070-ti', 'nvidia-rtx-5070', 'nvidia-rtx-4070', 'nvidia-rtx-5060', 'nvidia-rtx-5050', 'nvidia-rtx-3060-12gb', 'nvidia-gtx-1060-6gb']
  for (let i = 1; i < chain.length; i++) assert.ok(fps(chain[i - 1]) > fps(chain[i]), chain[i - 1] + ' vs ' + chain[i])
  assert.ok(fps('amd-rx-9070-xt') > fps('amd-rx-7800-xt')); assert.ok(fps('intel-arc-b580') > fps('intel-arc-a580'))
})
t('ray tracing hits AMD and Pascal harder than NVIDIA', () => {
  const rel = id => simulate(C({ gpu: id, cpu: 'flag' }), W('cp-rt', { res: '1440p' })).avg / simulate(C({ gpu: id, cpu: 'flag' }), W('cp-raster', { res: '1440p' })).avg
  assert.ok(rel('amd-rx-7900-xtx') < rel('nvidia-rtx-4080')); assert.ok(rel('nvidia-gtx-1080-ti') < rel('amd-rx-7900-xtx'))
  assert.ok(simulate(C({ gpu: 'amd-rx-580-8gb' }), W('cp-rt')).unsupported)
  assert.ok(!simulate(C({ gpu: 'amd-rx-580-8gb' }), W('fn-epic')).unsupported)   // software Lumen fallback
})
t('RAM: speed, latency, channels and capacity behave', () => {
  const fps = (o, j = 'cs2-low', w = {}) => simulate(C({ gpu: 'nvidia-rtx-5090', cpu: 'mid', ...o }), W(j, w))
  assert.ok(fps({ ram: 'ddr5-6000-30' }).avg > fps({ ram: 'ddr5-6000-36' }).avg)
  assert.ok(fps({ ram: 'ddr5-6000-36' }).avg > fps({ ram: 'ddr4-3200-16' }).avg)
  assert.ok(fps({ ram: 'ddr4-3200-16' }).avg > fps({ ram: 'ddr3-1600-11' }).avg)
  const loss = 1 - fps({ ch: 1 }).avg / fps({ ch: 2 }).avg; assert.ok(loss > .15 && loss < .25, 'single channel loss ' + loss)
  assert.ok(fps({ ch: 4, ram: 'ddr5-8000-38' }).mem.capped)
  const r8 = fps({ cap: 8 }, 'cp-raster'), r16 = fps({ cap: 16 }, 'cp-raster'), r32 = fps({ cap: 32 }, 'cp-raster')
  assert.ok(r8.swap && !r16.swap && r8.avg < r16.avg && r8.low01 < r16.low01 * .5)
  assert.ok(r32.avg >= r16.avg - 1e-9)
  const tabs = fps({ cap: 16 }, 'cp-raster', { bg: ['chrome', 'render'] }); assert.ok(tabs.swap && tabs.notes.some(x => x.lvl === 'red'))
  // more RAM never makes it slower
  for (const j of WORK) { let prev = 0; for (const cap of CAPS) { const a = simulate(C({ cap }), W(j.id)).avg; assert.ok(a >= prev - 1e-9, j.id + ' ' + cap); prev = a } }
})
t('VRAM overflow penalises 8GB cards', () => {
  const v8 = simulate(C({ gpu: 'nvidia-rtx-5060-ti-8gb', cpu: 'flag' }), W('cp-pt', { res: '1440p', fg: 2 })), v16 = simulate(C({ gpu: 'nvidia-rtx-5060-ti-16gb', cpu: 'flag' }), W('cp-pt', { res: '1440p', fg: 2 }))
  assert.ok(v8.vramOver && !v16.vramOver && v8.avg < v16.avg * .9 && v8.low01 < v16.low01 * .7)
})
t('upscaling and frame generation', () => {
  const nat = simulate(C(), W('cp-rt')), q = simulate(C(), W('cp-rt', { ups: 'quality' })), p = simulate(C(), W('cp-rt', { ups: 'performance' }))
  assert.ok(p.avg > q.avg && q.avg > nat.avg); assert.match(q.upscaler, /^DLSS/)
  assert.match(simulate(C({ gpu: 'amd-rx-9070-xt' }), W('cp-rt', { ups: 'quality' })).upscaler, /^FSR 4/)
  assert.match(simulate(C({ gpu: 'intel-arc-b580' }), W('cp-rt', { ups: 'quality' })).upscaler, /^XeSS/)
  const g16 = C({ gpu: 'nvidia-rtx-5070-ti' })
  const f1 = simulate(g16, W('cp-rt', { ups: 'quality' })), f2 = simulate(g16, W('cp-rt', { ups: 'quality', fg: 2 })), f4 = simulate(g16, W('cp-rt', { ups: 'quality', fg: 4 }))
  assert.ok(f4.avg > f2.avg && f2.avg > f1.avg && f2.base < f1.base && f2.latency > f1.latency && f4.fgN === 4)
  assert.equal(simulate(C({ gpu: 'nvidia-rtx-4090' }), W('cp-rt', { fg: 4 })).fgN, 2)     // MFG is RTX 50 only
  assert.equal(simulate(C({ gpu: 'nvidia-rtx-3080-10gb' }), W('cp-rt', { fg: 2 })).fgN, 1)
  assert.equal(simulate(C(), W('cs2-low', { fg: 2, ups: 'quality' })).fgN, 1)
})
t('CPU vs GPU bottleneck detection', () => {
  assert.equal(simulate(C({ gpu: 'nvidia-rtx-5090', cpu: 'budget' }), W('cs2-low')).bottleneck, 'CPU')
  assert.equal(simulate(C({ gpu: 'nvidia-rtx-3060-12gb', cpu: 'flag' }), W('cp-raster', { res: '1440p' })).bottleneck, 'GPU')
})
t('CPU database and CPU factor', () => {
  const ids = new Set(CPUS.map(c => c.id)); assert.equal(CPUS.length, 215)
  assert.ok(E.cpuById('core-ultra-5-250k-plus') && E.cpuById('ryzen-7-9850x3d').f > E.cpuById('ryzen-7-9800x3d').f)
  for (const [k, base] of [['core-i5-14600kf', 'core-i5-14600k'], ['core-ultra-7-265kf', 'core-ultra-7-265k'], ['core-i5-12400', 'core-i5-12400f']]) assert.equal(E.cpuById(k).f, E.cpuById(base).f, k); assert.equal(ids.size, CPUS.length)
  for (const c of CPUS) assert.ok(c.threads >= c.cores && c.threads <= c.cores * 2 && c.ddr.every(d => [3, 4, 5].includes(d)), c.name)
  for (const a of ['budget', 'mid', 'high', 'flag']) assert.ok(E.cpuById(a), a)
  for (const c of CPUS) for (const k of ['cores', 'threads', 'boost', 'l3', 'f', 'mt', 'w']) assert.ok(Number.isFinite(c[k]) && c[k] > 0, c.name + ' ' + k)
  const cs = id => simulate(C({ gpu: 'nvidia-rtx-5090', cpu: id }), W('cs2-low'))
  // with a 5090 at 1080p the CPU decides: X3D > non-X3D > old
  assert.ok(cs('ryzen-7-9800x3d').avg > cs('ryzen-7-7800x3d').avg && cs('ryzen-7-7800x3d').avg > cs('ryzen-5-7600x').avg && cs('ryzen-5-7600x').avg > cs('ryzen-5-3600').avg && cs('ryzen-5-3600').avg > cs('core-i7-4790k').avg)
  // a GPU-bound case barely changes with the CPU
  const gb = id => simulate(C({ gpu: 'nvidia-rtx-3060-12gb', cpu: id }), W('cp-rt', { res: '1440p' })).avg
  assert.ok(gb('ryzen-5-7600x') / gb('ryzen-7-9800x3d') > .95)
  // CPU limit and GPU limit are reported, and the slower one sets the pace
  const r = cs('ryzen-5-3600'); assert.ok(r.cpuFps < r.gpuFps && r.avg <= r.cpuFps && r.bottleneck === 'CPU' && r.notes.some(n => /CPU-bound/.test(n.t)))
  // background apps cost a 6-thread-less 4-core chip more than a 16-core
  const hit = id => simulate(C({ gpu: 'nvidia-rtx-5090', cpu: id }), W('cs2-low', { bg: ['obs'] })).avg / cs(id).avg
  assert.ok(hit('core-i7-4790k') < hit('ryzen-9-9950x'))
  assert.ok(cs('core-i7-4790k').notes.some(n => /4-core/.test(n.t)))
  // DDR mismatch is flagged
  assert.ok(simulate(C({ cpu: 'core-i7-4790k' }), W('cs2-low')).notes.some(n => /can't use DDR5/.test(n.t)))
  // CPU render fallback uses the multi-core score
  const fb = id => simulate(C({ gpu: 'amd-rx-580-8gb', cpu: id }), W('blender')).speed
  assert.ok(fb('ryzen-9-9950x') > fb('ryzen-7-9800x3d') * 1.5)
})
t('creator workloads', () => {
  const b = simulate(C(), W('blender')); assert.ok(Math.abs(b.speed - 1) < 1e-9 && b.api === 'OptiX')
  assert.ok(simulate(C({ gpu: 'nvidia-rtx-5090' }), W('blender')).speed > 3)
  assert.equal(simulate(C({ gpu: 'amd-rx-580-8gb' }), W('blender')).api, 'CPU fallback')
  const v = simulate(C(), W('video', { res: '4k' })); assert.ok(v.avg === 60)
  assert.ok(simulate(C({ gpu: 'intel-uhd-graphics-770', cap: 16 }), W('video', { res: '4k' })).avg < 60)
})
t('sim-engine.js is the same engine as simulator.html', () => {
  const gen = fs.readFileSync(new URL('./sim-engine.js', import.meta.url), 'utf8')
  assert.ok(gen.includes(code.slice(16).trim()), 'sim-engine.js is stale: run  node build-engine.mjs')
  const SIM = new Function(gen + '; return SIM')()
  assert.equal(Math.round(SIM.simulate(C(), W('cp-raster')).avg), Math.round(simulate(C(), W('cp-raster')).avg))
  // custom resolution object and GPU object (used by the older pages)
  const g = SIM.enrich({ vendor: 'NVIDIA', name: 'GTX 970', arch: 'Maxwell', vram: 4, bus: 256, bw: 224, raster: 28, tdp: 145, igpu: false })
  const r = SIM.simulate({ ...C(), gpu: g }, W('cp-raster', { res: { w: 1280, h: 720 } })); assert.ok(r.avg > 0 && isFinite(r.avg))
  assert.ok(SIM.simulate({ ...C(), gpu: g }, W('cp-rt')).unsupported)
})
console.log(`${n} test groups passed`)
