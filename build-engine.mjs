// Copies the engine out of simulator.html into sim-engine.js so the other Rigscope pages use the exact same model.
// simulator.html stays self-contained and is the source of truth.  Run after editing the engine:  node build-engine.mjs
import fs from 'node:fs'
const html = fs.readFileSync(new URL('./simulator.html', import.meta.url), 'utf8')
const code = html.slice(html.indexOf('/*ENGINE-START*/') + 16, html.indexOf('/*ENGINE-END*/'))
const out = `// GENERATED from simulator.html by build-engine.mjs. Do not edit by hand.
const SIM = (() => {
'use strict';
${code.trim()}
return { ARCH, GPUS, CPUS, RAMS, WORK, RES, UPS, CAPS, KITS, BG, enrich, simulate, gpuById, cpuById, ramById, jobById, memPerf }
})();
`
fs.writeFileSync(new URL('./sim-engine.js', import.meta.url), out)
console.log('wrote sim-engine.js', out.length, 'bytes')
