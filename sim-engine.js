// GENERATED from simulator.html by build-engine.mjs. Do not edit by hand.
const SIM = (() => {
'use strict';
/* ===== Data ===== */
const ARCH = {
  'Blackwell':    { rt: 1,   up: 'DLSS 4', fg: 4, api: 'OptiX', bl: 1 },
  'Ada Lovelace': { rt: 1,   up: 'DLSS 4', fg: 2, api: 'OptiX', bl: 1 },
  'Ampere':       { rt: .88, up: 'DLSS 4', fg: 0, api: 'OptiX', bl: .88 },
  'Turing':       { rt: .12, up: 'FSR 3.1', fg: 0, api: 'CUDA', bl: .42 },
  'Pascal':       { rt: .12, up: 'FSR 3.1', fg: 0, api: 'CUDA', bl: .4 },
  'RDNA 4':       { rt: .82, up: 'FSR 4', fg: 2, api: 'HIP', bl: .55 },
  'RDNA 3':       { rt: .5,  up: 'FSR 3.1', fg: 2, api: 'HIP', bl: .48 },
  'RDNA 2':       { rt: .38, up: 'FSR 3.1', fg: 0, api: 'HIP', bl: .42 },
  'Polaris':      { rt: 0,   up: 'FSR 3.1', fg: 0, api: null, bl: 0 },
  'Battlemage':   { rt: .9,  up: 'XeSS 2', fg: 2, api: 'oneAPI', bl: .6 },
  'Alchemist':    { rt: .8,  up: 'XeSS 2', fg: 2, api: 'oneAPI', bl: .55 },
  'Xe-LPG':       { rt: .7,  up: 'XeSS', fg: 0, api: 'oneAPI', bl: .5 },
  'Xe-LP':        { rt: 0,   up: 'FSR 3.1', fg: 0, api: null, bl: 0 },
  // used by Rigscope's older GPU catalog (cards not in the table below)
  'Turing RTX':   { rt: .8,  up: 'DLSS 4', fg: 0, api: 'OptiX', bl: .6 },
  'RDNA 1':       { rt: 0,   up: 'FSR 3.1', fg: 0, api: 'HIP', bl: .38 },
  'Vega':         { rt: 0,   up: 'FSR 3.1', fg: 0, api: null, bl: 0 },
  'Maxwell':      { rt: 0,   up: 'FSR 3.1', fg: 0, api: 'CUDA', bl: .3 },
}
// vendor | group | name | arch | VRAM GB (0 = shared) | bus bits | bandwidth GB/s | raster (RTX 5050 = 100) | TDP W | launch MSRP USD
const GPU_ROWS = `NVIDIA|GeForce RTX 50 (Blackwell)|RTX 5090|Blackwell|32|512|1792|462|575|1999
NVIDIA|GeForce RTX 50 (Blackwell)|RTX 5080|Blackwell|16|256|960|305|360|999
NVIDIA|GeForce RTX 50 (Blackwell)|RTX 5070 Ti|Blackwell|16|256|896|269|300|749
NVIDIA|GeForce RTX 50 (Blackwell)|RTX 5070|Blackwell|12|192|672|222|250|549
NVIDIA|GeForce RTX 50 (Blackwell)|RTX 5060 Ti 16GB|Blackwell|16|128|448|153|180|429
NVIDIA|GeForce RTX 50 (Blackwell)|RTX 5060 Ti 8GB|Blackwell|8|128|448|151|180|379
NVIDIA|GeForce RTX 50 (Blackwell)|RTX 5060|Blackwell|8|128|448|131|145|299
NVIDIA|GeForce RTX 50 (Blackwell)|RTX 5050|Blackwell|8|128|320|100|130|249
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4090|Ada Lovelace|24|384|1008|364|450|1599
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4080 Super|Ada Lovelace|16|256|736|291|320|999
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4080|Ada Lovelace|16|256|717|284|320|1199
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4070 Ti Super|Ada Lovelace|16|256|672|247|285|799
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4070 Super|Ada Lovelace|12|192|504|215|220|599
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4070|Ada Lovelace|12|192|504|182|200|599
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4060 Ti 16GB|Ada Lovelace|16|128|288|135|165|499
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4060 Ti 8GB|Ada Lovelace|8|128|288|134|160|399
NVIDIA|GeForce RTX 40 (Ada Lovelace)|RTX 4060|Ada Lovelace|8|128|272|105|115|299
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3090 Ti|Ampere|24|384|1008|225|450|1999
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3090|Ampere|24|384|936|200|350|1499
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3080 Ti|Ampere|12|384|912|193|350|1199
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3080 10GB|Ampere|10|320|760|178|320|699
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3070 Ti|Ampere|8|256|608|145|290|599
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3070|Ampere|8|256|448|135|220|499
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3060 Ti|Ampere|8|256|448|120|200|399
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3060 12GB|Ampere|12|192|360|87|170|329
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3060 8GB|Ampere|8|128|240|76|170|0
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3050 8GB|Ampere|8|128|224|58|130|249
NVIDIA|GeForce RTX 30 (Ampere)|RTX 3050 6GB|Ampere|6|96|168|44|70|169
NVIDIA|GeForce GTX (legacy)|GTX 1660 Super|Turing|6|192|336|55|125|229
NVIDIA|GeForce GTX (legacy)|GTX 1080 Ti|Pascal|11|352|484|91|250|699
NVIDIA|GeForce GTX (legacy)|GTX 1060 6GB|Pascal|6|192|192|38|120|249
AMD|Radeon RX 9000 (RDNA 4)|RX 9070 XT|RDNA 4|16|256|640|265|304|599
AMD|Radeon RX 9000 (RDNA 4)|RX 9070|RDNA 4|16|256|640|240|220|549
AMD|Radeon RX 7000 (RDNA 3)|RX 7900 XTX|RDNA 3|24|384|960|287|355|999
AMD|Radeon RX 7000 (RDNA 3)|RX 7900 XT|RDNA 3|20|320|800|251|315|899
AMD|Radeon RX 7000 (RDNA 3)|RX 7900 GRE|RDNA 3|16|256|576|211|260|549
AMD|Radeon RX 7000 (RDNA 3)|RX 7800 XT|RDNA 3|16|256|624|189|263|499
AMD|Radeon RX 7000 (RDNA 3)|RX 7700 XT|RDNA 3|12|192|432|160|245|449
AMD|Radeon RX 7000 (RDNA 3)|RX 7600 XT|RDNA 3|16|128|288|107|190|329
AMD|Radeon RX 7000 (RDNA 3)|RX 7600|RDNA 3|8|128|288|102|165|269
AMD|Radeon RX 6000 & 500|RX 6800 XT|RDNA 2|16|256|512|182|300|649
AMD|Radeon RX 6000 & 500|RX 6700 XT|RDNA 2|12|192|384|131|230|479
AMD|Radeon RX 6000 & 500|RX 6600|RDNA 2|8|128|224|80|132|329
AMD|Radeon RX 6000 & 500|RX 580 8GB|Polaris|8|256|256|41|185|229
Intel|Intel Arc B-series (Battlemage)|Arc B580|Battlemage|12|192|456|116|190|249
Intel|Intel Arc B-series (Battlemage)|Arc B570|Battlemage|10|160|380|100|150|219
Intel|Intel Arc A-series (Alchemist)|Arc A770 16GB|Alchemist|16|256|560|95|225|349
Intel|Intel Arc A-series (Alchemist)|Arc A750|Alchemist|8|256|512|88|225|289
Intel|Intel Arc A-series (Alchemist)|Arc A580|Alchemist|8|256|512|80|185|179
AMD|Integrated graphics|Radeon 780M (iGPU)|RDNA 3|0|0|0|27|30|0
Intel|Integrated graphics|Arc Graphics, Core Ultra (iGPU)|Xe-LPG|0|0|0|25|28|0
Intel|Integrated graphics|UHD Graphics 770 (iGPU)|Xe-LP|0|0|0|6.5|15|0`
const slug = s => s.toLowerCase().replace(/\(igpu\)/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const GPUS = GPU_ROWS.split('\n').map(l => { const [vendor, group, name, arch, vram, bus, bw, raster, tdp, msrp] = l.split('|'); return { id: slug(vendor + ' ' + name), vendor, group, name, arch, vram: +vram, bus: +bus, bw: +bw, raster: +raster, tdp: +tdp, msrp: +msrp || null, igpu: +vram === 0 } })
function enrich(g) { const A = ARCH[g.arch]; g.rtScore = Math.round(g.raster * A.rt); g.dlss = g.vendor === 'NVIDIA' && A.up === 'DLSS 4' ? (A.fg === 4 ? 'DLSS 4 + Multi Frame Gen' : A.fg ? 'DLSS 4 + Frame Gen' : 'DLSS 4 Super Resolution') : null; g.fsr = A.up === 'FSR 4' ? 'FSR 4' : 'FSR 3.1'; g.xess = g.arch === 'Battlemage' || g.arch === 'Alchemist' ? 'XeSS 2 (XMX)' : g.arch === 'Polaris' ? null : 'XeSS (DP4a)'; return g }
GPUS.forEach(enrich)
const gpuById = id => GPUS.find(g => g.id === id)

// id | gen | MT/s | CL | label
const RAMS = `ddr3-1600-11|3|1600|11|DDR3-1600 CL11
ddr3-2133-11|3|2133|11|DDR3-2133 CL11
ddr4-2133-15|4|2133|15|DDR4-2133 CL15
ddr4-2666-16|4|2666|16|DDR4-2666 CL16
ddr4-3000-16|4|3000|16|DDR4-3000 CL16
ddr4-3200-16|4|3200|16|DDR4-3200 CL16
ddr4-3600-18|4|3600|18|DDR4-3600 CL18
ddr4-3600-14|4|3600|14|DDR4-3600 CL14 (B-die)
ddr4-4000-18|4|4000|18|DDR4-4000 CL18
ddr5-4800-40|5|4800|40|DDR5-4800 CL40
ddr5-5200-40|5|5200|40|DDR5-5200 CL40
ddr5-5600-36|5|5600|36|DDR5-5600 CL36
ddr5-6000-36|5|6000|36|DDR5-6000 CL36
ddr5-6000-30|5|6000|30|DDR5-6000 CL30 (sweet spot)
ddr5-6400-32|5|6400|32|DDR5-6400 CL32
ddr5-7200-34|5|7200|34|DDR5-7200 CL34
ddr5-8000-38|5|8000|38|DDR5-8000 CL38`.split('\n').map(l => { const [id, gen, mt, cl, label] = l.split('|'); return { id, gen: +gen, mt: +mt, cl: +cl, label } })
const ramById = id => RAMS.find(r => r.id === id)
const CAPS = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
const KITS = [
  ['Corsair Vengeance DDR5-6000 CL36 32GB (2x16GB)', 32, 'ddr5-6000-36', 2],
  ['G.Skill Trident Z5 Neo RGB DDR5-6000 CL30 32GB (2x16GB)', 32, 'ddr5-6000-30', 2],
  ['TeamGroup T-Force Delta RGB DDR5-6400 CL32 32GB (2x16GB)', 32, 'ddr5-6400-32', 2],
  ['Kingston Fury Beast DDR5-5600 CL36 32GB (2x16GB)', 32, 'ddr5-5600-36', 2],
  ['G.Skill Trident Z5 RGB DDR5-8000 CL38 48GB (2x24GB)', 48, 'ddr5-8000-38', 2],
  ['Crucial DDR5-4800 CL40 16GB (1x16GB)', 16, 'ddr5-4800-40', 1],
  ['Corsair Vengeance RGB Pro DDR4-3200 CL16 32GB (2x16GB)', 32, 'ddr4-3200-16', 2],
  ['Corsair Vengeance LPX DDR4-3200 CL16 16GB (2x8GB)', 16, 'ddr4-3200-16', 2],
  ['G.Skill Trident Z Neo DDR4-3600 CL14 16GB (2x8GB)', 16, 'ddr4-3600-14', 2],
  ['Kingston Fury Beast DDR4-3200 CL16 8GB (1x8GB)', 8, 'ddr4-3200-16', 1],
].map(([name, cap, ram, ch], i) => ({ id: 'k' + i, name, cap, ram, ch }))

// vendor | family | name | cores | threads | boost GHz | L3 MB | DDR gens | f = gaming score (9800X3D = 1, CPU-limited 1080p) | mt = multi-thread score (9800X3D = 1) | gaming watts | X3D
// f and mt are approximate averages of published reviews, rounded; they are model inputs, not measurements.
const CPU_ROWS = `AMD|Ryzen 9000 (AM5)|Ryzen 7 9850X3D|8|16|5.6|96|5|1.03|1.04|120|1
AMD|Ryzen 9000 (AM5)|Ryzen 7 9800X3D|8|16|5.2|96|5|1|1|120|1
AMD|Ryzen 9000 (AM5)|Ryzen 9 9950X3D|16|32|5.7|128|5|.99|1.75|170|1
AMD|Ryzen 9000 (AM5)|Ryzen 9 9950X3D2|16|32|5.6|192|5|1|1.8|200|1
AMD|Ryzen 9000 (AM5)|Ryzen 9 9900X3D|12|24|5.5|128|5|.95|1.45|140|1
AMD|Ryzen 9000 (AM5)|Ryzen 9 9950X|16|32|5.7|64|5|.81|1.8|200|0
AMD|Ryzen 9000 (AM5)|Ryzen 9 9900X|12|24|5.6|64|5|.79|1.45|150|0
AMD|Ryzen 9000 (AM5)|Ryzen 7 9700X|8|16|5.5|32|5|.80|.9|100|0
AMD|Ryzen 9000 (AM5)|Ryzen 5 9600X|6|12|5.4|32|5|.77|.73|90|0
AMD|Ryzen 9000 (AM5)|Ryzen 5 9600|6|12|5.2|32|5|.75|.7|65|0
AMD|Ryzen 9000 (AM5)|Ryzen 7 9700F|8|16|5.5|32|5|.79|.88|65|0
AMD|Ryzen 9000 (AM5)|Ryzen 5 9500F|6|12|5.0|32|5|.72|.66|65|0
AMD|Ryzen 7000 (AM5)|Ryzen 7 7800X3D|8|16|5.0|96|5|.90|.78|90|1
AMD|Ryzen 7000 (AM5)|Ryzen 9 7950X3D|16|32|5.7|128|5|.88|1.6|140|1
AMD|Ryzen 7000 (AM5)|Ryzen 5 7600X3D|6|12|4.7|96|5|.85|.55|75|1
AMD|Ryzen 7000 (AM5)|Ryzen 9 7900X3D|12|24|5.6|128|5|.84|1.3|120|1
AMD|Ryzen 7000 (AM5)|Ryzen 9 7950X|16|32|5.7|64|5|.79|1.7|180|0
AMD|Ryzen 7000 (AM5)|Ryzen 9 7900X|12|24|5.6|64|5|.77|1.35|150|0
AMD|Ryzen 7000 (AM5)|Ryzen 7 7700X|8|16|5.4|32|5|.76|.85|110|0
AMD|Ryzen 7000 (AM5)|Ryzen 9 7900|12|24|5.4|64|5|.75|1.25|90|0
AMD|Ryzen 7000 (AM5)|Ryzen 7 7700|8|16|5.3|32|5|.74|.82|85|0
AMD|Ryzen 7000 (AM5)|Ryzen 5 7600X|6|12|5.3|32|5|.72|.65|90|0
AMD|Ryzen 7000 (AM5)|Ryzen 5 7600|6|12|5.1|32|5|.70|.6|75|0
AMD|Ryzen 7000 (AM5)|Ryzen 5 7500F|6|12|5.0|32|5|.68|.58|70|0
AMD|Ryzen 7000 (AM5)|Ryzen 5 7400F|6|12|4.7|32|5|.64|.55|65|0
AMD|Ryzen 8000G (AM5)|Ryzen 7 8700G|8|16|5.1|16|5|.62|.72|85|0
AMD|Ryzen 8000G (AM5)|Ryzen 7 8700F|8|16|5.0|16|5|.62|.72|80|0
AMD|Ryzen 8000G (AM5)|Ryzen 5 8600G|6|12|5.0|16|5|.58|.6|70|0
AMD|Ryzen 8000G (AM5)|Ryzen 5 8400F|6|12|4.7|16|5|.55|.55|65|0
AMD|Ryzen 8000G (AM5)|Ryzen 5 8500G|6|12|5.0|16|5|.52|.5|60|0
AMD|Ryzen 5000 (AM4)|Ryzen 7 5800X3D|8|16|4.5|96|4|.70|.64|90|1
AMD|Ryzen 5000 (AM4)|Ryzen 7 5700X3D|8|16|4.1|96|4|.66|.6|80|1
AMD|Ryzen 5000 (AM4)|Ryzen 5 5600X3D|6|12|4.4|96|4|.65|.46|75|1
AMD|Ryzen 5000 (AM4)|Ryzen 5 5500X3D|6|12|4.0|96|4|.60|.42|70|1
AMD|Ryzen 5000 (AM4)|Ryzen 9 5950X|16|32|4.9|64|4|.60|1.2|140|0
AMD|Ryzen 5000 (AM4)|Ryzen 9 5900X|12|24|4.8|64|4|.59|.95|120|0
AMD|Ryzen 5000 (AM4)|Ryzen 9 5900XT|16|32|4.8|64|4|.58|1.15|120|0
AMD|Ryzen 5000 (AM4)|Ryzen 7 5800XT|8|16|4.8|32|4|.58|.67|105|0
AMD|Ryzen 5000 (AM4)|Ryzen 7 5800X|8|16|4.7|32|4|.58|.66|105|0
AMD|Ryzen 5000 (AM4)|Ryzen 7 5700X|8|16|4.6|32|4|.56|.62|75|0
AMD|Ryzen 5000 (AM4)|Ryzen 5 5600X|6|12|4.6|32|4|.55|.48|70|0
AMD|Ryzen 5000 (AM4)|Ryzen 5 5600|6|12|4.4|32|4|.53|.46|65|0
AMD|Ryzen 5000 (AM4)|Ryzen 5 5600XT|6|12|4.7|32|4|.56|.49|65|0
AMD|Ryzen 5000 (AM4)|Ryzen 5 5600T|6|12|4.5|32|4|.54|.47|65|0
AMD|Ryzen 5000 (AM4)|Ryzen 7 5700G|8|16|4.6|16|4|.50|.58|70|0
AMD|Ryzen 5000 (AM4)|Ryzen 7 5700|8|16|4.6|16|4|.50|.58|70|0
AMD|Ryzen 5000 (AM4)|Ryzen 5 5600G|6|12|4.4|16|4|.46|.44|65|0
AMD|Ryzen 5000 (AM4)|Ryzen 5 5600GT|6|12|4.6|16|4|.47|.45|65|0
AMD|Ryzen 5000 (AM4)|Ryzen 5 5500GT|6|12|4.4|16|4|.45|.43|65|0
AMD|Ryzen 5000 (AM4)|Ryzen 5 5500|6|12|4.2|16|4|.45|.42|65|0
AMD|Ryzen 4000 (AM4)|Ryzen 5 4600G|6|12|4.2|8|4|.40|.40|65|0
AMD|Ryzen 4000 (AM4)|Ryzen 5 4500|6|12|4.1|8|4|.38|.38|65|0
AMD|Ryzen 3000 (AM4)|Ryzen 9 3950X|16|32|4.7|64|4|.46|.95|120|0
AMD|Ryzen 3000 (AM4)|Ryzen 9 3900X|12|24|4.6|64|4|.45|.8|110|0
AMD|Ryzen 3000 (AM4)|Ryzen 9 3900XT|12|24|4.7|64|4|.46|.82|105|0
AMD|Ryzen 3000 (AM4)|Ryzen 7 3800XT|8|16|4.7|32|4|.46|.58|105|0
AMD|Ryzen 3000 (AM4)|Ryzen 7 3800X|8|16|4.5|32|4|.45|.57|105|0
AMD|Ryzen 3000 (AM4)|Ryzen 7 3700X|8|16|4.4|32|4|.44|.55|80|0
AMD|Ryzen 3000 (AM4)|Ryzen 5 3600X|6|12|4.4|32|4|.43|.43|75|0
AMD|Ryzen 3000 (AM4)|Ryzen 5 3600XT|6|12|4.5|32|4|.44|.44|95|0
AMD|Ryzen 3000 (AM4)|Ryzen 5 3600|6|12|4.2|32|4|.42|.41|70|0
AMD|Ryzen 3000 (AM4)|Ryzen 3 3300X|4|8|4.3|16|4|.38|.3|55|0
AMD|Ryzen 3000 (AM4)|Ryzen 3 3100|4|8|3.9|16|4|.32|.26|50|0
AMD|Ryzen 3000 (AM4)|Ryzen 5 3400G|4|8|4.2|4|4|.30|.25|60|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 7 2700X|8|16|4.3|16|4|.36|.48|90|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 7 2700|8|16|4.1|16|4|.34|.45|65|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 5 2600X|6|12|4.2|16|4|.34|.38|95|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 5 2600|6|12|3.9|16|4|.32|.36|65|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 7 1800X|8|16|4.0|16|4|.30|.42|85|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 5 1600|6|12|3.6|16|4|.27|.31|65|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 5 1600 AF|6|12|3.6|16|4|.31|.35|65|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 5 1600X|6|12|4.0|16|4|.28|.33|95|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 7 1700|8|16|3.7|16|4|.28|.38|65|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 5 2400G|4|8|3.9|4|4|.27|.22|65|0
AMD|Ryzen 2000 / 1000 (AM4)|Ryzen 3 2200G|4|4|3.7|4|4|.24|.17|55|0
AMD|Threadripper 7000 (sTR5)|Threadripper 7980X|64|128|5.1|256|5|.68|4.8|350|0
AMD|Threadripper 7000 (sTR5)|Threadripper 7970X|32|64|5.3|128|5|.72|3|250|0
AMD|Threadripper 7000 (sTR5)|Threadripper 7960X|24|48|5.3|128|5|.72|2.4|220|0
Intel|Core Ultra 200S Plus|Core Ultra 7 270K Plus|24|24|5.5|36|5|.80|1.75|150|0
Intel|Core Ultra 200S Plus|Core Ultra 5 250K Plus|18|18|5.3|30|5|.74|1.25|125|0
Intel|Core Ultra 200S|Core Ultra 9 285K|24|24|5.7|36|5|.78|1.85|150|0
Intel|Core Ultra 200S|Core Ultra 9 285|24|24|5.6|36|5|.76|1.65|110|0
Intel|Core Ultra 200S|Core Ultra 7 265K|20|20|5.5|30|5|.76|1.55|130|0
Intel|Core Ultra 200S|Core Ultra 7 265KF|20|20|5.5|30|5|.76|1.55|130|0
Intel|Core Ultra 200S|Core Ultra 7 265|20|20|5.3|30|5|.73|1.4|100|0
Intel|Core Ultra 200S|Core Ultra 7 265F|20|20|5.3|30|5|.73|1.4|100|0
Intel|Core Ultra 200S|Core Ultra 5 245K|14|14|5.2|24|5|.70|1|100|0
Intel|Core Ultra 200S|Core Ultra 5 245KF|14|14|5.2|24|5|.70|1|100|0
Intel|Core Ultra 200S|Core Ultra 5 245|14|14|5.1|24|5|.68|.95|90|0
Intel|Core Ultra 200S|Core Ultra 5 235|14|14|5.0|24|5|.66|.9|85|0
Intel|Core Ultra 200S|Core Ultra 5 225|10|10|4.9|20|5|.63|.7|75|0
Intel|Core Ultra 200S|Core Ultra 5 225F|10|10|4.9|20|5|.63|.7|75|0
Intel|Core 14th gen|Core i9-14900KS|24|32|6.2|36|45|.84|1.75|190|0
Intel|Core 14th gen|Core i9-14900K|24|32|6.0|36|45|.82|1.7|170|0
Intel|Core 14th gen|Core i9-14900KF|24|32|6.0|36|45|.82|1.7|170|0
Intel|Core 14th gen|Core i7-14700K|20|28|5.6|33|45|.80|1.55|150|0
Intel|Core 14th gen|Core i7-14700KF|20|28|5.6|33|45|.80|1.55|150|0
Intel|Core 14th gen|Core i9-14900|24|32|5.8|36|45|.78|1.5|120|0
Intel|Core 14th gen|Core i9-14900F|24|32|5.8|36|45|.78|1.5|120|0
Intel|Core 14th gen|Core i5-14600K|14|20|5.3|24|45|.76|1.05|120|0
Intel|Core 14th gen|Core i5-14600KF|14|20|5.3|24|45|.76|1.05|120|0
Intel|Core 14th gen|Core i7-14700|20|28|5.4|33|45|.76|1.35|110|0
Intel|Core 14th gen|Core i7-14700F|20|28|5.4|33|45|.76|1.35|110|0
Intel|Core 14th gen|Core i5-14600|14|20|5.2|24|45|.72|.95|100|0
Intel|Core 14th gen|Core i5-14500|14|20|5.0|24|45|.70|.92|90|0
Intel|Core 14th gen|Core i5-14400F|10|16|4.7|20|45|.64|.67|75|0
Intel|Core 14th gen|Core i5-14400|10|16|4.7|20|45|.64|.67|75|0
Intel|Core 14th gen|Core i3-14100F|4|8|4.7|12|45|.52|.35|60|0
Intel|Core 14th gen|Core i3-14100|4|8|4.7|12|45|.52|.35|60|0
Intel|Core 13th gen|Core i9-13900KS|24|32|6.0|36|45|.82|1.7|180|0
Intel|Core 13th gen|Core i9-13900K|24|32|5.8|36|45|.80|1.65|170|0
Intel|Core 13th gen|Core i9-13900KF|24|32|5.8|36|45|.80|1.65|170|0
Intel|Core 13th gen|Core i9-13900|24|32|5.6|36|45|.76|1.45|110|0
Intel|Core 13th gen|Core i7-13700K|16|24|5.4|30|45|.77|1.3|140|0
Intel|Core 13th gen|Core i7-13700KF|16|24|5.4|30|45|.77|1.3|140|0
Intel|Core 13th gen|Core i5-13600K|14|20|5.1|24|45|.74|1|115|0
Intel|Core 13th gen|Core i5-13600KF|14|20|5.1|24|45|.74|1|115|0
Intel|Core 13th gen|Core i7-13700|16|24|5.2|30|45|.73|1.15|100|0
Intel|Core 13th gen|Core i5-13600|14|20|5.0|24|45|.69|.9|90|0
Intel|Core 13th gen|Core i5-13500|14|20|4.8|24|45|.67|.9|90|0
Intel|Core 13th gen|Core i5-13400F|10|16|4.6|20|45|.63|.65|75|0
Intel|Core 13th gen|Core i5-13400|10|16|4.6|20|45|.63|.65|75|0
Intel|Core 13th gen|Core i3-13100F|4|8|4.5|12|45|.50|.33|60|0
Intel|Core 13th gen|Core i3-13100|4|8|4.5|12|45|.50|.33|60|0
Intel|Core 12th gen|Core i9-12900KS|16|24|5.5|30|45|.74|1.22|160|0
Intel|Core 12th gen|Core i9-12900K|16|24|5.2|30|45|.72|1.18|150|0
Intel|Core 12th gen|Core i9-12900KF|16|24|5.2|30|45|.72|1.18|150|0
Intel|Core 12th gen|Core i9-12900|16|24|5.1|30|45|.69|1.05|100|0
Intel|Core 12th gen|Core i7-12700K|12|20|5.0|25|45|.70|1|130|0
Intel|Core 12th gen|Core i7-12700KF|12|20|5.0|25|45|.70|1|130|0
Intel|Core 12th gen|Core i7-12700|12|20|4.9|25|45|.67|.9|95|0
Intel|Core 12th gen|Core i7-12700F|12|20|4.9|25|45|.67|.9|95|0
Intel|Core 12th gen|Core i5-12600K|10|16|4.9|20|45|.66|.76|100|0
Intel|Core 12th gen|Core i5-12600KF|10|16|4.9|20|45|.66|.76|100|0
Intel|Core 12th gen|Core i5-12600|6|12|4.8|18|45|.62|.56|70|0
Intel|Core 12th gen|Core i5-12500|6|12|4.6|18|45|.60|.55|65|0
Intel|Core 12th gen|Core i5-12400F|6|12|4.4|18|45|.58|.53|65|0
Intel|Core 12th gen|Core i5-12400|6|12|4.4|18|45|.58|.53|65|0
Intel|Core 12th gen|Core i3-12100F|4|8|4.3|12|45|.48|.32|55|0
Intel|Core 12th gen|Core i3-12100|4|8|4.3|12|45|.48|.32|55|0
Intel|Core 11th gen|Core i9-11900K|8|16|5.3|16|4|.57|.62|130|0
Intel|Core 11th gen|Core i7-11700K|8|16|5.0|16|4|.55|.6|125|0
Intel|Core 11th gen|Core i7-11700F|8|16|4.9|16|4|.53|.58|90|0
Intel|Core 11th gen|Core i5-11600K|6|12|4.9|12|4|.53|.5|100|0
Intel|Core 11th gen|Core i5-11500|6|12|4.6|12|4|.50|.48|65|0
Intel|Core 11th gen|Core i5-11400F|6|12|4.4|12|4|.50|.48|80|0
Intel|Core 11th gen|Core i5-11400|6|12|4.4|12|4|.50|.48|80|0
Intel|Core 10th gen|Core i9-10900K|10|20|5.3|20|4|.55|.65|125|0
Intel|Core 10th gen|Core i9-10900KF|10|20|5.3|20|4|.55|.65|125|0
Intel|Core 10th gen|Core i9-10900|10|20|5.2|20|4|.53|.6|90|0
Intel|Core 10th gen|Core i9-10850K|10|20|5.2|20|4|.55|.64|125|0
Intel|Core 10th gen|Core i7-10700K|8|16|5.1|16|4|.53|.58|125|0
Intel|Core 10th gen|Core i7-10700|8|16|4.8|16|4|.50|.55|80|0
Intel|Core 10th gen|Core i7-10700F|8|16|4.8|16|4|.50|.55|80|0
Intel|Core 10th gen|Core i5-10600K|6|12|4.8|12|4|.50|.45|95|0
Intel|Core 10th gen|Core i5-10600KF|6|12|4.8|12|4|.50|.45|95|0
Intel|Core 10th gen|Core i5-10500|6|12|4.5|12|4|.47|.44|65|0
Intel|Core 10th gen|Core i5-10400F|6|12|4.3|12|4|.45|.43|65|0
Intel|Core 10th gen|Core i5-10400|6|12|4.3|12|4|.45|.43|65|0
Intel|Core 10th gen|Core i3-10100F|4|8|4.3|6|4|.38|.25|55|0
Intel|Core 10th gen|Core i3-10100|4|8|4.3|6|4|.38|.25|55|0
Intel|Core 8th / 9th gen|Core i9-9900K|8|16|5.0|16|4|.50|.52|120|0
Intel|Core 8th / 9th gen|Core i9-9900KF|8|16|5.0|16|4|.50|.52|120|0
Intel|Core 8th / 9th gen|Core i7-9700K|8|8|4.9|12|4|.48|.42|100|0
Intel|Core 8th / 9th gen|Core i7-9700F|8|8|4.7|12|4|.46|.40|80|0
Intel|Core 8th / 9th gen|Core i7-8700K|6|12|4.7|12|4|.45|.37|95|0
Intel|Core 8th / 9th gen|Core i7-8700|6|12|4.6|12|4|.43|.35|80|0
Intel|Core 8th / 9th gen|Core i5-9600K|6|6|4.6|9|4|.43|.32|85|0
Intel|Core 8th / 9th gen|Core i5-9600KF|6|6|4.6|9|4|.43|.32|85|0
Intel|Core 8th / 9th gen|Core i5-8600K|6|6|4.3|9|4|.41|.3|85|0
Intel|Core 8th / 9th gen|Core i5-9400F|6|6|4.1|9|4|.38|.28|65|0
Intel|Core 8th / 9th gen|Core i5-9400|6|6|4.1|9|4|.38|.28|65|0
Intel|Core 8th / 9th gen|Core i5-8500|6|6|4.1|9|4|.38|.28|65|0
Intel|Core 8th / 9th gen|Core i5-8400|6|6|4.0|9|4|.37|.27|65|0
Intel|Core 8th / 9th gen|Core i3-8100|4|4|3.6|6|4|.28|.17|55|0
Intel|Core 8th / 9th gen|Core i3-9100F|4|4|4.2|6|4|.32|.20|60|0
Intel|Core 8th / 9th gen|Core i3-8350K|4|4|4.0|8|4|.30|.19|75|0
Intel|Core 6th / 7th gen|Core i7-7700K|4|8|4.5|8|4|.36|.24|91|0
Intel|Core 6th / 7th gen|Core i7-7700|4|8|4.2|8|4|.33|.22|65|0
Intel|Core 6th / 7th gen|Core i7-6700K|4|8|4.2|8|4|.33|.22|85|0
Intel|Core 6th / 7th gen|Core i7-6700|4|8|4.0|8|4|.31|.21|65|0
Intel|Core 6th / 7th gen|Core i5-7600K|4|4|4.2|6|4|.32|.18|80|0
Intel|Core 6th / 7th gen|Core i5-7500|4|4|3.8|6|4|.28|.16|65|0
Intel|Core 6th / 7th gen|Core i5-6600K|4|4|3.9|6|4|.29|.16|75|0
Intel|Core 6th / 7th gen|Core i5-6500|4|4|3.6|6|4|.26|.15|65|0
Intel|Core 2nd–4th gen (DDR3)|Core i7-4790K|4|8|4.4|8|3|.30|.2|88|0
Intel|Core 2nd–4th gen (DDR3)|Core i7-5775C|4|8|3.7|6|3|.30|.19|65|0
Intel|Core 2nd–4th gen (DDR3)|Core i7-4770K|4|8|3.9|8|3|.28|.19|84|0
Intel|Core 2nd–4th gen (DDR3)|Core i5-4690K|4|4|3.9|6|3|.26|.14|75|0
Intel|Core 2nd–4th gen (DDR3)|Core i5-4670K|4|4|3.8|6|3|.25|.14|84|0
Intel|Core 2nd–4th gen (DDR3)|Core i5-4460|4|4|3.4|6|3|.21|.12|84|0
Intel|Core 2nd–4th gen (DDR3)|Core i7-3770K|4|8|3.9|8|3|.24|.15|77|0
Intel|Core 2nd–4th gen (DDR3)|Core i5-3570K|4|4|3.8|6|3|.22|.12|70|0
Intel|Core 2nd–4th gen (DDR3)|Core i7-2600K|4|8|3.8|8|3|.20|.13|85|0
Intel|Core 2nd–4th gen (DDR3)|Core i5-2500K|4|4|3.7|6|3|.18|.10|95|0
AMD|Laptop|Ryzen 9 9955HX3D|16|32|5.4|128|5|.90|1.45|85|1
AMD|Laptop|Ryzen 9 7945HX3D|16|32|5.4|128|5|.86|1.4|75|1
AMD|Laptop|Ryzen 9 9955HX|16|32|5.4|64|5|.74|1.45|80|0
Intel|Laptop|Core i9-14900HX|24|32|5.8|36|45|.74|1.35|90|0
Intel|Laptop|Core i9-13980HX|24|32|5.6|36|45|.72|1.3|90|0
Intel|Laptop|Core Ultra 9 275HX|24|24|5.4|36|5|.72|1.4|85|0
Intel|Laptop|Core Ultra 7 255HX|20|20|5.2|30|5|.68|1.2|75|0
Intel|Laptop|Core i7-14650HX|16|24|5.2|30|45|.66|1.05|75|0
AMD|Laptop|Ryzen 9 7945HX|16|32|5.4|64|5|.72|1.4|75|0
AMD|Laptop|Ryzen AI Max+ 395|16|32|5.1|64|5|.70|1.4|80|0
AMD|Laptop|Ryzen AI 9 HX 370|12|24|5.1|24|5|.60|.9|50|0
AMD|Laptop|Ryzen AI 9 HX 375|12|24|5.1|24|5|.60|.9|50|0
AMD|Laptop|Ryzen 9 8945HS|8|16|5.2|16|5|.58|.7|55|0
AMD|Laptop|Ryzen 9 7940HS|8|16|5.2|16|5|.59|.7|55|0
AMD|Laptop|Ryzen 7 8845HS|8|16|5.1|16|5|.58|.7|55|0
AMD|Laptop|Ryzen 7 7840HS|8|16|5.1|16|5|.58|.68|55|0
Intel|Laptop|Core Ultra 9 285H|16|16|5.4|24|5|.58|.85|45|0
Intel|Laptop|Core i7-13700H|14|20|5.0|24|45|.55|.8|45|0
Intel|Laptop|Core Ultra 7 155H|16|22|4.8|24|5|.50|.7|45|0
Intel|Laptop|Core Ultra 7 258V|8|8|4.8|12|5|.45|.45|25|0`
const CPUS = CPU_ROWS.split('\n').map(l => { const [vendor, group, name, cores, threads, boost, l3, ddr, f, mt, w, x3d] = l.split('|'); return { id: slug(name), vendor, group, name, cores: +cores, threads: +threads, boost: +boost, l3: +l3, ddr: [...ddr].map(Number), f: +f, mt: +mt, w: +w, x3d: x3d === '1' } })
const CPU_ALIAS = { budget: 'core-i5-12400f', mid: 'ryzen-5-7600x', high: 'ryzen-7-9700x', flag: 'ryzen-7-9800x3d' }   // old tier ids in saved links
const cpuById = id => CPUS.find(x => x.id === (CPU_ALIAS[id] || id))
const RES = { '1080p': { w: 1920, h: 1080, label: '1080p' }, '1440p': { w: 2560, h: 1440, label: '1440p' }, 'uw': { w: 3440, h: 1440, label: '3440×1440' }, '4k': { w: 3840, h: 2160, label: '4K' } }
const UPS = { native: { s: 1, label: 'Native' }, quality: { s: 2 / 3, label: 'Quality' }, balanced: { s: .58, label: 'Balanced' }, performance: { s: .5, label: 'Performance' } }
const BG = [
  { id: 'chrome', name: 'Discord + 15 Chrome tabs', ram: 4.5, cpu: 1.04, util: 5, gpu: 1, vram: 0 },
  { id: 'obs', name: 'OBS 1080p60 streaming', ram: 2.5, cpu: 1.06, util: 8, gpu: 1.05, vram: .3 },
  { id: 'render', name: 'Blender / Premiere render queue', ram: 8, cpu: 1.3, util: 35, gpu: 1, vram: 0 },
]
// G = GPU-only FPS on an RTX 5050 at 1080p native. C = CPU-limited FPS on the flagship tier with DDR5-6000 CL30 dual-channel.
// e = pixel scaling exponent, rt = ray-tracing weight, vram/ram = GB needed at 1080p, mem = memory sensitivity of the CPU side,
// low/low01 = typical 1% low and 0.1%/1% ratios, ups/fg = supports upscaling / frame generation, load = GPU power load, vis = scene settings
const WORK = [
  { id: 'fn-perf', group: 'Fortnite', name: 'Fortnite · Performance Mode', kind: 'game', G: 470, C: 540, e: .7, rt: 0, vram: 3, ram: 7, mem: .55, low: .58, low01: .6, ups: true, fg: false, load: .7, vis: { p: 160, sh: 0, rf: 0 } },
  { id: 'fn-high', group: 'Fortnite', name: 'Fortnite · DX12 High', kind: 'game', G: 135, C: 330, e: .85, rt: 0, vram: 5, ram: 8, mem: .5, low: .6, low01: .62, ups: true, fg: false, load: .92, vis: { p: 500, sh: 1, rf: 0 } },
  { id: 'fn-epic', group: 'Fortnite', name: 'Fortnite · Epic + Lumen hardware RT', kind: 'game', G: 58, C: 220, e: .88, rt: .45, rtFallback: true, vram: 6.8, ram: 9, mem: .45, low: .62, low01: .62, ups: true, fg: false, load: 1, vis: { p: 900, sh: 2, rf: 1 } },
  { id: 'rl', group: 'Rocket League', name: 'Rocket League · Competitive High', kind: 'game', G: 430, C: 650, e: .72, rt: 0, vram: 2.6, ram: 4, mem: .5, low: .68, low01: .7, ups: false, fg: false, dx11: true, load: .75, vis: { p: 300, sh: 1, rf: 0 } },
  { id: 'cs2-low', group: 'Counter-Strike 2', name: 'Counter-Strike 2 · Competitive Low', kind: 'game', G: 455, C: 600, e: .72, rt: 0, vram: 2.6, ram: 5, mem: .6, low: .55, low01: .62, ups: false, fg: false, dx11: true, load: .72, vis: { p: 120, sh: 0, rf: 0 } },
  { id: 'cs2-high', group: 'Counter-Strike 2', name: 'Counter-Strike 2 · High', kind: 'game', G: 300, C: 560, e: .78, rt: 0, vram: 3.6, ram: 5.5, mem: .6, low: .58, low01: .64, ups: false, fg: false, dx11: true, load: .85, vis: { p: 350, sh: 1, rf: 0 } },
  { id: 'cp-raster', group: 'Cyberpunk 2077', name: 'Cyberpunk 2077 · High (raster)', kind: 'game', G: 108, C: 200, e: .88, rt: 0, vram: 5.6, ram: 10, mem: .4, low: .78, low01: .72, ups: true, fg: true, load: .95, vis: { p: 600, sh: 1, rf: 0 } },
  { id: 'cp-rt', group: 'Cyberpunk 2077', name: 'Cyberpunk 2077 · Ray Tracing Ultra', kind: 'game', G: 44, C: 150, e: .9, rt: .6, vram: 6.6, ram: 11, mem: .4, low: .8, low01: .74, ups: true, fg: true, load: 1, vis: { p: 800, sh: 2, rf: 1 } },
  { id: 'cp-pt', group: 'Cyberpunk 2077', name: 'Cyberpunk 2077 · Path Tracing (Overdrive)', kind: 'game', G: 20, C: 140, e: .92, rt: .9, pt: true, vram: 7.2, ram: 12, mem: .4, low: .8, low01: .75, ups: true, fg: true, load: 1, vis: { p: 1000, sh: 2, rf: 2 } },
  { id: 'blender', group: 'Creator', name: 'Blender 4.x Cycles render', kind: 'render', vram: 4.5, ram: 9, load: 1, vis: { p: 300, sh: 2, rf: 1 } },
  { id: 'video', group: 'Creator', name: '4K timeline playback (Resolve / Premiere)', kind: 'video', ram: 9, load: .6, vis: { p: 200, sh: 1, rf: 0 } },
]
const jobById = id => WORK.find(j => j.id === id)
const P1080 = 1920 * 1080
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

/* ===== Engine ===== */
function memPerf(r, ch) {
  let mt = r.mt, capped = false
  if (ch === 4 && r.gen === 5 && mt > 5600) { mt = 5600; capped = true }
  const xfer = mt * (ch === 1 ? 1 : 2), lat = r.cl * 2000 / mt
  const s = Math.pow(xfer / 12000, .45) * Math.pow(10 / lat, .35) * (ch === 4 && r.gen < 5 ? 1.02 : 1)
  return { s, bw: mt * 8 * (ch === 1 ? 1 : 2) / 1000, lat, mt, capped }
}
function upscalerName(g) { if (g.dlss) return 'DLSS'; if (g.vendor === 'Intel' && g.arch !== 'Xe-LP') return 'XeSS'; return ARCH[g.arch].up === 'FSR 4' ? 'FSR 4' : 'FSR 3.1' }
function fgSupport(g, job) { return job.kind === 'game' && job.fg ? ARCH[g.arch].fg : 0 }   // 0, 2 or 4 (max multiplier)
const vramAdd = px => .55 * (px / P1080 - 1)

function simulate(c, w) {
  // gpu may be an id or a GPU object (enrich()ed); res may be a RES key or { w, h }
  const g = typeof c.gpu === 'object' ? c.gpu : gpuById(c.gpu), A = ARCH[g.arch], cpu = cpuById(c.cpu), ram = ramById(c.ram), job = jobById(w.job), res = typeof w.res === 'object' ? w.res : RES[w.res]
  const notes = [], add = (lvl, t) => notes.push({ lvl, t }), m = memPerf(ram, c.ch), bg = BG.filter(b => (w.bg || []).includes(b.id))
  if (!cpu.ddr.includes(ram.gen)) add('amber', `${cpu.name} can't use DDR${ram.gen} (it supports ${cpu.ddr.map(d => 'DDR' + d).join(' or ')}). Shown as a what-if.`)
  if (m.capped) add('info', 'Most boards can\'t run four DDR5 sticks above 5600 MT/s, so this is modeled at DDR5-5600.')
  if (c.ch === 1) add('amber', 'Single-channel RAM halves memory bandwidth. Expect 15 to 25% lower FPS in CPU-heavy games.')
  // background apps hurt CPUs with fewer threads more (12 threads = baseline)
  const tf = clamp(12 / cpu.threads, .5, 2)
  const bgCpu = bg.reduce((a, b) => a * (1 + (b.cpu - 1) * tf), 1), bgGpu = bg.reduce((a, b) => a * b.gpu, 1), bgRam = bg.reduce((a, b) => a + b.ram, 0), bgUtil = bg.reduce((a, b) => a + b.util * tf, 0), bgVram = bg.reduce((a, b) => a + b.vram, 0)
  const outPx = res.w * res.h
  let perf = g.raster * (g.igpu ? Math.pow(m.bw / 89.6, .7) : 1)
  const gbw = g.igpu ? m.bw : g.bw
  const out = { gpu: g, cpu, ram, mem: m, job, notes, kind: job.kind, upscaler: null, renderScale: 1, fgN: 1, vis: job.vis }

  // shared helpers: system RAM pressure
  const ramPressure = (need) => {
    const used = 3.5 + need + bgRam, p = used / c.cap, f = { avg: 1, l1: 1, l01: 1, used }
    if (p > 1) { const over = used - c.cap; f.avg = Math.max(.25, 1 - over / c.cap * 1.2 - .05); f.l1 = .5; f.l01 = .28; f.swap = true; add('red', `<b>Out of RAM:</b> needs ${used.toFixed(1)} GB but only ${c.cap} GB is installed. Windows pages to disk, causing severe stutter.`) }
    else if (p > .9) { f.l1 = .88; f.l01 = .75; f.tight = true; add('amber', `RAM is ${Math.round(p * 100)}% full (${used.toFixed(1)} of ${c.cap} GB). Expect occasional hitches while assets stream in.`) }
    return f
  }

  if (job.kind === 'render') return renderJob()
  if (job.kind === 'video') return videoJob()

  if (job.dx11 && g.arch === 'Alchemist') { perf *= .8; add('info', 'Arc A-series cards are slower in DX11 games like this one.') }
  else if (job.dx11 && g.arch === 'Battlemage') perf *= .92
  let rtw = job.rt || 0, G = job.G
  const rtF = job.pt ? Math.pow(A.rt, 2.5) : A.rt
  if (rtw && A.rt === 0) {
    if (job.rtFallback) { rtw = 0; G *= .85; add('info', 'No ray-tracing hardware, so Lumen falls back to software mode.') }
    else { out.unsupported = true; add('red', `<b>Not supported:</b> ${g.name} has no ray-tracing hardware, so this preset won't run.`); return out }
  }
  if (rtw && A.rt < .2) add('amber', `${g.name} runs ray tracing in software, which is extremely slow.`)

  // upscaling
  const upsKey = job.ups ? w.ups : 'native', scale = UPS[upsKey].s, rpx = outPx * scale * scale
  if (!job.ups && w.ups !== 'native') add('info', 'This game has no upscaler here, so it runs at native resolution.')
  if (scale < 1) { out.upscaler = `${upscalerName(g)} ${UPS[upsKey].label}`; out.renderScale = scale }

  // frame generation
  const fgMax = fgSupport(g, job); let N = w.fg
  if (N > 1 && !job.fg) { add('info', 'Frame generation isn\'t available in this game.'); N = 1 }
  else if (N > 1 && N > fgMax) { add('info', N > 2 && fgMax === 2 ? '3x and 4x Multi Frame Generation needs an RTX 50-series card. Using 2x instead.' : `${g.name} doesn't support frame generation here.`); N = fgMax >= 2 ? 2 : 1 }
  out.fgN = N

  // GPU and CPU frame times
  const eff = perf * Math.pow(rtF || 1, rtw)
  let gMs = 1000 / G * 100 / eff * Math.pow(rpx / P1080, job.e * (scale < 1 ? .85 : 1))
  gMs *= 1 + .25 * Math.max(0, (448 - gbw) / 448) * Math.max(0, outPx / P1080 - 1) / 3
  if (scale < 1) gMs += .35 * (outPx / P1080) * Math.pow(100 / perf, .7)
  gMs *= bgGpu
  const memF = Math.pow(m.s, job.mem * (cpu.x3d ? .45 : 1))
  const cMs = 1000 / (job.C * cpu.f * memF) * (g.vendor === 'Intel' && !g.igpu ? 1.15 : 1) * bgCpu
  const fMs = Math.pow(gMs ** 4 + cMs ** 4, .25)

  // VRAM
  let vNeed = Math.max(1, job.vram + .5 * vramAdd(outPx) + .5 * vramAdd(rpx) + (N === 2 ? .8 : N > 2 ? 1.1 : 0) + bgVram)
  const vTot = g.igpu ? Math.min(c.cap / 2, 16) : g.vram, usable = g.igpu ? vTot : vTot - .5
  let avgF = 1, l1F = 1, l01F = 1
  const vOver = vNeed - usable
  if (vOver > 0) { const r = vOver / usable; avgF *= Math.max(.45, 1 - r * 1.6); l1F *= Math.max(.35, 1 - r * 3); l01F *= Math.max(.2, 1 - r * 5); add('red', `<b>VRAM overflow:</b> this needs about ${vNeed.toFixed(1)} GB but ${g.name} has ${g.igpu ? vTot.toFixed(1) + ' GB shared' : `${vTot} GB (about ${usable.toFixed(1)} GB usable after Windows and the driver)`}. Textures spill into system RAM and stutter.`) }
  const rp = ramPressure(job.ram + (g.igpu ? Math.min(vNeed, vTot) : 0))
  avgF *= rp.avg; l1F *= rp.l1; l01F *= rp.l01

  // results
  const base = 1000 / fMs * avgF
  let r1 = Math.min(.9, job.low * Math.pow(m.s, .25) * (cpu.x3d ? 1.06 : 1) * (cMs > gMs ? .95 : 1) * (cpu.cores < 6 ? .85 : 1))
  if (cpu.cores < 6) add('amber', `${cpu.name} has ${cpu.cores} cores. Modern games stutter more on 4-core CPUs, so the 1% lows drop.`)
  const low1 = base * r1 * l1F, low01 = low1 * job.low01 * l01F
  const cost = { 1: 0, 2: .10, 3: .14, 4: .17 }[N], baseFg = base * (1 - cost)
  Object.assign(out, {
    base: baseFg, avg: baseFg * N, low1: low1 * (1 - cost) * N * (N > 1 ? .97 : 1), low01: low01 * (1 - cost) * N * (N > 1 ? .9 : 1),
    baseLow1: low1 * (1 - cost), baseLow01: low01 * (1 - cost),
    gMs, cMs, cpuFps: 1000 / cMs, gpuFps: 1000 / gMs, latency: 8 + 2.2 * (1000 / baseFg) + (N > 1 ? .5 * (1000 / baseFg) + 1 + (N > 2 ? 2 : 0) : 0),
    vramUsed: Math.min(vNeed, vTot), vramNeed: vNeed, vramTotal: vTot, ramUsed: rp.used, ramTotal: c.cap,
    swap: !!rp.swap, vramOver: vOver > 0,
  })
  out.gpuUtil = clamp(99 * gMs / fMs * (vOver > 0 ? .85 : 1) * (rp.swap ? .8 : 1), 3, 99)
  out.cpuUtil = clamp(18 + 52 * cMs / fMs + bgUtil, 5, 100)
  out.bottleneck = rp.swap ? 'RAM' : vOver > 0 ? 'VRAM' : cMs > gMs * 1.12 ? 'CPU' : gMs > cMs * 1.12 ? 'GPU' : 'Balanced'
  power(out)
  if (out.bottleneck === 'CPU') add('info', `<b>CPU-bound:</b> ${cpu.name} can prepare about ${Math.round(out.cpuFps)} frames a second here, while ${g.name} could draw about ${Math.round(out.gpuFps)}. A faster CPU or faster RAM raises FPS; a faster GPU won't.`)
  if (N > 1) add('info', `Frame generation: ${Math.round(out.base)} rendered FPS becomes ${Math.round(out.avg)} on screen, but input latency follows the rendered rate.`)
  return out

  function power(o) { o.gpuW = g.tdp * (.3 + .7 * o.gpuUtil / 99) * job.load; o.sysW = o.gpuW + cpu.w * (.35 + .65 * o.cpuUtil / 100) + 50 }

  function renderJob() {
    const api = A.api
    let speed = A.bl ? perf * A.bl / 100 : 0, label = api
    const need = job.vram + .6 * vramAdd(outPx), vTot = g.igpu ? Math.min(c.cap / 2, 16) : g.vram
    if (A.bl && need > (g.igpu ? vTot : vTot - .5)) {
      if (g.vendor === 'NVIDIA') { speed *= .55; add('amber', `Scene needs ~${need.toFixed(1)} GB of VRAM. CUDA/OptiX can keep rendering out of core, but much slower.`) }
      else { speed = 0; add('red', `Scene needs ~${need.toFixed(1)} GB of VRAM but ${g.name} has ${vTot} GB. Cycles falls back to the CPU.`) }
    }
    if (!speed) { speed = .09 * cpu.mt; label = 'CPU fallback'; if (!A.bl) add('amber', `${g.name} isn't supported by Cycles GPU rendering in Blender 4.x, so it renders on the CPU.`) }
    const rp = ramPressure(job.ram + (g.igpu ? Math.min(need, vTot) : 0))
    speed *= rp.avg
    const viewport = clamp(30 * speed * Math.pow(P1080 / outPx, .8), .5, 240)
    Object.assign(out, { api: label, speed, renderSec: 300 / speed * (outPx / P1080), base: viewport, avg: viewport, low1: viewport * .82 * rp.l1, low01: viewport * .7 * rp.l01, baseLow1: viewport * .82 * rp.l1, baseLow01: viewport * .7 * rp.l01, latency: null, vramUsed: Math.min(need, vTot), vramNeed: need, vramTotal: vTot, ramUsed: rp.used, ramTotal: c.cap, swap: !!rp.swap, gpuUtil: label === 'CPU fallback' ? 5 : 99, cpuUtil: label === 'CPU fallback' ? 100 : clamp(14 + bgUtil, 5, 100), bottleneck: rp.swap ? 'RAM' : label === 'CPU fallback' ? 'CPU' : 'GPU' })
    power(out); return out
  }
  function videoJob() {
    const fx = 95 * perf / 100 * Math.pow(4 * P1080 / outPx, .9), cpuFps = 150 * (cpu.f + cpu.mt) / 2 * Math.pow(m.s, .5) / bgCpu
    const vNeed = 4 + 2.5 * outPx / (4 * P1080), vTot = g.igpu ? Math.min(c.cap / 2, 16) : g.vram
    let f = 1, l1 = 1
    if (vNeed > (g.igpu ? vTot : vTot - .5)) { f *= .7; l1 *= .6; add('red', `Timeline needs ~${vNeed.toFixed(1)} GB of VRAM; ${g.name} has ${vTot} GB. Playback drops frames.`) }
    const rp = ramPressure(job.ram + 5 * outPx / (4 * P1080) + (g.igpu ? Math.min(vNeed, vTot) : 0))
    const cap = Math.pow(Math.pow(1000 / fx, 4) + Math.pow(1000 / cpuFps, 4), .25), pb = Math.min(60, 1000 / cap * f * rp.avg)
    Object.assign(out, { base: pb, avg: pb, low1: pb * (pb >= 59.5 ? .97 : .8) * l1 * rp.l1, low01: pb * .75 * l1 * rp.l01, latency: null, vramUsed: Math.min(vNeed, vTot), vramNeed: vNeed, vramTotal: vTot, ramUsed: rp.used, ramTotal: c.cap, swap: !!rp.swap, headroom: Math.min(fx, cpuFps) / 60,
      gpuUtil: clamp(99 * 60 / fx, 5, 99), cpuUtil: clamp(20 + 60 * 60 / cpuFps + bgUtil, 5, 100), bottleneck: rp.swap ? 'RAM' : fx < cpuFps ? 'GPU' : 'CPU' })
    out.baseLow1 = out.low1; out.baseLow01 = out.low01
    power(out); return out
  }
}
return { ARCH, GPUS, CPUS, RAMS, WORK, RES, UPS, CAPS, KITS, BG, enrich, simulate, gpuById, cpuById, ramById, jobById, memPerf }
})();
