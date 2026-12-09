/* Rigscope catalog: detailed GPU specs + memory kits generated from real product lines. No pricing. */
'use strict';

/* ---------- GPU specs: name | architecture | shaders | boost MHz | memory | bus bits | TDP W ---------- */
const GPU_SPECS = `GTX 750 Ti 2GB|Maxwell|640|1085|GDDR5|128|60
GTX 960 4GB|Maxwell|1024|1178|GDDR5|128|120
GTX 970|Maxwell|1664|1178|GDDR5|256|145
GTX 980|Maxwell|2048|1216|GDDR5|256|165
GTX 980 Ti|Maxwell|2816|1075|GDDR5|384|250
GTX 1050 Ti|Pascal|768|1392|GDDR5|128|75
GTX 1060 6GB|Pascal|1280|1708|GDDR5|192|120
GTX 1070|Pascal|1920|1683|GDDR5|256|150
GTX 1070 Ti|Pascal|2432|1683|GDDR5|256|180
GTX 1080|Pascal|2560|1733|GDDR5X|256|180
GTX 1080 Ti|Pascal|3584|1582|GDDR5X|352|250
GTX 1650|Turing|896|1665|GDDR5|128|75
GTX 1650 Super|Turing|1280|1725|GDDR6|128|100
GTX 1660|Turing|1408|1785|GDDR5|192|120
GTX 1660 Super|Turing|1408|1785|GDDR6|192|125
GTX 1660 Ti|Turing|1536|1770|GDDR6|192|120
RTX 2060|Turing|1920|1680|GDDR6|192|160
RTX 2060 Super|Turing|2176|1650|GDDR6|256|175
RTX 2070|Turing|2304|1620|GDDR6|256|175
RTX 2070 Super|Turing|2560|1770|GDDR6|256|215
RTX 2080|Turing|2944|1710|GDDR6|256|215
RTX 2080 Super|Turing|3072|1815|GDDR6|256|250
RTX 2080 Ti|Turing|4352|1545|GDDR6|352|250
RTX 3050 6GB|Ampere|2304|1470|GDDR6|96|70
RTX 3050 8GB|Ampere|2560|1777|GDDR6|128|130
RTX 3060 12GB|Ampere|3584|1777|GDDR6|192|170
RTX 3060 Ti|Ampere|4864|1665|GDDR6|256|200
RTX 3070|Ampere|5888|1725|GDDR6|256|220
RTX 3070 Ti|Ampere|6144|1770|GDDR6X|256|290
RTX 3080 10GB|Ampere|8704|1710|GDDR6X|320|320
RTX 3080 Ti|Ampere|10240|1665|GDDR6X|384|350
RTX 3090|Ampere|10496|1695|GDDR6X|384|350
RTX 3090 Ti|Ampere|10752|1860|GDDR6X|384|450
RTX 4060|Ada Lovelace|3072|2460|GDDR6|128|115
RTX 4060 Ti 8GB|Ada Lovelace|4352|2535|GDDR6|128|160
RTX 4060 Ti 16GB|Ada Lovelace|4352|2535|GDDR6|128|165
RTX 4070|Ada Lovelace|5888|2475|GDDR6X|192|200
RTX 4070 Super|Ada Lovelace|7168|2475|GDDR6X|192|220
RTX 4070 Ti|Ada Lovelace|7680|2610|GDDR6X|192|285
RTX 4070 Ti Super|Ada Lovelace|8448|2610|GDDR6X|256|285
RTX 4080|Ada Lovelace|9728|2505|GDDR6X|256|320
RTX 4080 Super|Ada Lovelace|10240|2550|GDDR6X|256|320
RTX 4090|Ada Lovelace|16384|2520|GDDR6X|384|450
RTX 5050|Blackwell|2560|2572|GDDR6|128|130
RTX 5060|Blackwell|3840|2497|GDDR7|128|145
RTX 5060 Ti 16GB|Blackwell|4608|2572|GDDR7|128|180
RTX 5070|Blackwell|6144|2512|GDDR7|192|250
RTX 5070 Ti|Blackwell|8960|2452|GDDR7|256|300
RTX 5080|Blackwell|10752|2617|GDDR7|256|360
RTX 5090|Blackwell|21760|2407|GDDR7|512|575
RX 570 4GB|Polaris|2048|1244|GDDR5|256|150
RX 580 8GB|Polaris|2304|1340|GDDR5|256|185
RX 590|Polaris|2304|1545|GDDR5|256|225
RX Vega 56|Vega|3584|1471|HBM2|2048|210
RX Vega 64|Vega|4096|1546|HBM2|2048|295
RX 5500 XT 8GB|RDNA 1|1408|1845|GDDR6|128|130
RX 5600 XT|RDNA 1|2304|1560|GDDR6|192|150
RX 5700|RDNA 1|2304|1725|GDDR6|256|180
RX 5700 XT|RDNA 1|2560|1905|GDDR6|256|225
RX 6400|RDNA 2|768|2321|GDDR6|64|53
RX 6500 XT|RDNA 2|1024|2815|GDDR6|64|107
RX 6600|RDNA 2|1792|2491|GDDR6|128|132
RX 6600 XT|RDNA 2|2048|2589|GDDR6|128|160
RX 6650 XT|RDNA 2|2048|2635|GDDR6|128|180
RX 6700 XT|RDNA 2|2560|2581|GDDR6|192|230
RX 6750 XT|RDNA 2|2560|2600|GDDR6|192|250
RX 6800|RDNA 2|3840|2105|GDDR6|256|250
RX 6800 XT|RDNA 2|4608|2250|GDDR6|256|300
RX 6900 XT|RDNA 2|5120|2250|GDDR6|256|300
RX 6950 XT|RDNA 2|5120|2310|GDDR6|256|335
RX 7600|RDNA 3|2048|2655|GDDR6|128|165
RX 7600 XT|RDNA 3|2048|2755|GDDR6|128|190
RX 7700 XT|RDNA 3|3456|2544|GDDR6|192|245
RX 7800 XT|RDNA 3|3840|2430|GDDR6|256|263
RX 7900 GRE|RDNA 3|5120|2245|GDDR6|256|260
RX 7900 XT|RDNA 3|5376|2400|GDDR6|320|315
RX 7900 XTX|RDNA 3|6144|2500|GDDR6|384|355
RX 9060 XT 8GB|RDNA 4|2048|3130|GDDR6|128|150
RX 9060 XT 16GB|RDNA 4|2048|3130|GDDR6|128|160
RX 9070|RDNA 4|3584|2520|GDDR6|256|220
RX 9070 XT|RDNA 4|4096|2970|GDDR6|256|304
Arc A380|Alchemist|1024|2450|GDDR6|96|75
Arc A580|Alchemist|3072|2000|GDDR6|256|185
Arc A750|Alchemist|3584|2050|GDDR6|256|225
Arc A770 8GB|Alchemist|4096|2100|GDDR6|256|225
Arc A770 16GB|Alchemist|4096|2100|GDDR6|256|225
Arc B570|Battlemage|2304|2500|GDDR6|160|150
Arc B580|Battlemage|2560|2670|GDDR6|192|190`;
const ARCH = {   // process node, hardware features
  Maxwell: ['28 nm', 'No hardware ray tracing', 'None'], Pascal: ['16 nm', 'No hardware ray tracing', 'None'], Turing: ['12 nm', 'Ray tracing + Tensor cores (RTX cards only)', 'DLSS 2 upscaling'],
  Ampere: ['8 nm', '2nd-gen RT cores, 3rd-gen Tensor cores', 'DLSS 2/3.5 upscaling'], 'Ada Lovelace': ['4 nm', '3rd-gen RT cores, 4th-gen Tensor cores', 'DLSS 3 frame generation'], Blackwell: ['4 nm', '4th-gen RT cores, 5th-gen Tensor cores', 'DLSS 4 multi frame generation'],
  Polaris: ['14 nm', 'No hardware ray tracing', 'FSR upscaling (driver)'], Vega: ['14 nm', 'No hardware ray tracing', 'FSR upscaling (driver)'], 'RDNA 1': ['7 nm', 'No hardware ray tracing', 'FSR upscaling'],
  'RDNA 2': ['7 nm', 'Ray accelerators (1st gen)', 'FSR 2/3 upscaling'], 'RDNA 3': ['5 nm + 6 nm chiplets', 'Ray accelerators (2nd gen), AI accelerators', 'FSR 3 frame generation'], 'RDNA 4': ['4 nm', 'Ray accelerators (3rd gen), AI accelerators', 'FSR 4 upscaling'],
  Alchemist: ['6 nm', 'Ray tracing units, XMX engines', 'XeSS upscaling'], Battlemage: ['5 nm', 'Ray tracing units, XMX engines', 'XeSS 2 frame generation']
};
for (const line of GPU_SPECS.split('\n')) {
  const [n, arch, cores, boost, mem, bus, tdp] = line.split('|'), g = GPUS.find(x => x.short === n); if (!g) { console.warn('no gpu', n); continue; }
  Object.assign(g, { arch, cores: +cores, boost: +boost, memType: mem, bus: +bus, tdp: +tdp, node: ARCH[arch][0], rt: ARCH[arch][1], upscale: ARCH[arch][2] });
  g.bw = Math.round(g.bus * ({ GDDR5: 8, GDDR5X: 11, GDDR6: 16, GDDR6X: 21, GDDR7: 28, HBM2: 1.9 }[mem] || 14) / 8);                // GB/s
  g.tflops = +(2 * g.cores * g.boost / 1e6).toFixed(1); g.ppw = +(g.score / g.tdp).toFixed(2); g.tier = tierOf(g.score);
  g.slotOnly = g.tdp <= 75; g.psu = Math.ceil((g.tdp + 200) / 50) * 50;
  g.res = g.score < 110 ? '1080p Low to Medium' : g.score < 260 ? '1080p High to Ultra' : g.score < 420 ? '1440p High to Ultra' : g.score < 650 ? '1440p Ultra / entry 4K' : '4K Ultra and path tracing';
  g.pros = []; g.cons = [];
  if (g.vram >= 16) g.pros.push(`${g.vram}GB of VRAM leaves room for 4K textures and creative work`); if (g.bus >= 256) g.pros.push(`Wide ${g.bus}-bit memory bus (${g.bw} GB/s)`); if (g.slotOnly) g.pros.push('Runs from the PCIe slot or a very small supply, no big PSU needed');
  if (g.ppw >= 2.2) g.pros.push('Excellent performance per watt'); if (/frame generation/.test(g.upscale)) g.pros.push(g.upscale + ' available'); if (g.tier === 'S') g.pros.push('Top-tier raster and ray-tracing performance');
  if (g.vram <= 4) g.cons.push(`Only ${g.vram}GB of VRAM; modern textures will overflow`); else if (g.vram <= 8 && g.year >= 2022) g.cons.push(`${g.vram}GB of VRAM is tight for 1440p and up in new games`);
  if (g.bus <= 96) g.cons.push(`Narrow ${g.bus}-bit memory bus limits bandwidth`); if (g.tdp >= 350) g.cons.push(`High ${g.tdp}W board power needs a strong PSU and good airflow`);
  if (/No hardware ray tracing/.test(g.rt)) g.cons.push('No hardware ray tracing'); if (g.year <= 2017) g.cons.push('Old architecture; limited driver and feature support going forward');
  if (!g.pros.length) g.pros.push(`Solid ${g.tier}-tier performance for its generation`); if (!g.cons.length) g.cons.push('No major weaknesses for its target resolution');
}

/* ---------- Memory catalog ----------
   brand|line|type|form|rgb|profile|height mm|use|speeds (MT/s-CL)|kits (GB x modules)|flags */
const MEM_LINES = `Corsair|Vengeance DDR5|DDR5|DIMM|0|XMP 3.0 / EXPO|34|Gaming|4800-40,5200-40,5600-36,6000-36,6000-30,6400-32|16x1,32x2,64x2,96x2|
Corsair|Vengeance RGB DDR5|DDR5|DIMM|1|XMP 3.0 / EXPO|44|Gaming|5600-36,6000-30,6000-36,6400-32,7200-34,7600-36|32x2,48x2,64x2,96x2|
Corsair|Dominator Titanium RGB DDR5|DDR5|DIMM|1|XMP 3.0 / EXPO|56|Enthusiast|6000-30,6400-32,7000-34,7200-34,7800-38,8000-38|32x2,48x2,64x2,96x2|
Corsair|Dominator Platinum RGB DDR5|DDR5|DIMM|1|XMP 3.0|56|Enthusiast|5600-36,6000-30,6200-36,6400-32,6600-32|32x2,64x2|
Corsair|Vengeance DDR5 SODIMM|DDR5|SO-DIMM|0|XMP 3.0|30|Laptop|4800-40,5200-38,5600-40|16x1,32x2,64x2|
G.Skill|Trident Z5 RGB|DDR5|DIMM|1|XMP 3.0|44|Enthusiast|5600-36,6000-30,6000-36,6400-32,7200-34,7600-36,8000-38|32x2,48x2,64x2,96x2|
G.Skill|Trident Z5 Neo RGB|DDR5|DIMM|1|EXPO|44|AMD gaming|6000-30,6000-32,6400-30|32x2,64x2,96x2|
G.Skill|Ripjaws S5|DDR5|DIMM|0|XMP 3.0|37|Gaming|5200-40,5600-36,6000-30,6000-36|32x2,48x2,64x2|
G.Skill|Flare X5|DDR5|DIMM|0|EXPO|33|AMD gaming|5600-36,6000-30,6000-36|32x2,64x2|low-profile
G.Skill|Ripjaws DDR5 SODIMM|DDR5|SO-DIMM|0|XMP 3.0|30|Laptop|4800-40,5600-40|16x1,32x2,64x2|
Kingston|FURY Beast DDR5|DDR5|DIMM|0|XMP 3.0 / EXPO|34|Gaming|4800-38,5200-40,5600-36,6000-30,6000-36,6400-32|16x1,32x2,64x2,96x2|
Kingston|FURY Beast RGB DDR5|DDR5|DIMM|1|XMP 3.0 / EXPO|42|Gaming|5600-36,6000-30,6000-36,6400-32|32x2,64x2|
Kingston|FURY Renegade DDR5|DDR5|DIMM|0|XMP 3.0|39|Enthusiast|6000-32,6400-32,7200-38,7600-38,8000-38|32x2,48x2,64x2|
Kingston|FURY Renegade RGB DDR5|DDR5|DIMM|1|XMP 3.0|44|Enthusiast|6000-32,6400-32,7200-38|32x2,64x2|
Kingston|FURY Impact DDR5 SODIMM|DDR5|SO-DIMM|0|XMP 3.0|30|Laptop|4800-38,5600-40|16x1,32x2,64x2|
Kingston|ValueRAM DDR5|DDR5|DIMM|0|JEDEC|31|Budget|4800-40,5600-46|8x1,16x1,32x1,64x2|
Crucial|Pro DDR5|DDR5|DIMM|0|JEDEC / XMP 3.0|31|Everyday|4800-40,5600-46,6000-36|16x1,32x2,48x2,64x2,96x2|
Crucial|DDR5 SODIMM|DDR5|SO-DIMM|0|JEDEC|30|Laptop|4800-40,5600-46|8x1,16x1,32x1,64x2|
TeamGroup|T-Force Delta RGB DDR5|DDR5|DIMM|1|XMP 3.0 / EXPO|44|Gaming|6000-38,6400-40,7200-34,7600-36,8000-38|32x2,48x2,64x2,96x2|
TeamGroup|T-Force Vulcan DDR5|DDR5|DIMM|0|XMP 3.0 / EXPO|39|Gaming|5200-40,5600-40,6000-38,6400-40|32x2,64x2|
TeamGroup|T-Create Expert DDR5|DDR5|DIMM|0|XMP 3.0 / EXPO|34|Creator|6000-30,6000-38,6400-32|32x2,64x2|
TeamGroup|Elite DDR5|DDR5|DIMM|0|JEDEC|31|Budget|4800-40,5600-46|16x1,32x1,64x2|
Patriot|Viper Venom RGB DDR5|DDR5|DIMM|1|XMP 3.0 / EXPO|44|Gaming|6000-30,6400-32,7200-36|32x2,64x2|
Patriot|Viper Elite 5 DDR5|DDR5|DIMM|0|XMP 3.0 / EXPO|36|Gaming|6000-30,6200-40,6400-32|32x2,48x2,64x2|
Patriot|Signature Line DDR5|DDR5|DIMM|0|JEDEC|31|Budget|4800-40,5600-46|8x1,16x1,32x1,64x2|
ADATA XPG|Lancer DDR5|DDR5|DIMM|0|XMP 3.0 / EXPO|34|Gaming|5200-38,5600-36,6000-30,6400-32|32x2,48x2,64x2|
ADATA XPG|Lancer RGB DDR5|DDR5|DIMM|1|XMP 3.0 / EXPO|44|Gaming|6000-30,6400-32,7200-34,7600-36|32x2,48x2,64x2,96x2|
ADATA|Premier DDR5|DDR5|DIMM|0|JEDEC|31|Budget|4800-40,5600-46|16x1,32x1,64x2|
Lexar|Ares RGB DDR5|DDR5|DIMM|1|XMP 3.0 / EXPO|44|Gaming|6000-30,6400-32,6800-34|32x2,64x2|
Samsung|DDR5 UDIMM (OEM)|DDR5|DIMM|0|JEDEC|31|OEM|4800-40,5600-46|8x1,16x1,32x1,64x1|
SK hynix|DDR5 UDIMM (OEM)|DDR5|DIMM|0|JEDEC|31|OEM|4800-40,5600-46|16x1,32x1,64x1|
Micron|DDR5 ECC RDIMM|DDR5|RDIMM|0|JEDEC|31|Server|4800-40,5600-46|16x1,32x1,64x1,128x1,256x1|ecc
Kingston|Server Premier DDR5 ECC|DDR5|RDIMM|0|JEDEC|31|Server|4800-40,5600-46|16x1,32x1,64x1,128x1|ecc
Samsung|LPDDR5X (soldered)|LPDDR5X|Soldered|0|JEDEC|0|Laptop|6400-0,7500-0,8533-0|8x1,16x1,24x1,32x1,64x1|
Micron|LPDDR5X (soldered)|LPDDR5X|Soldered|0|JEDEC|0|Laptop|7500-0,8533-0|16x1,32x1,64x1|
SK hynix|LPDDR5X (soldered)|LPDDR5X|Soldered|0|JEDEC|0|Laptop|7500-0,8533-0|16x1,32x1|
Corsair|Vengeance LPX DDR4|DDR4|DIMM|0|XMP 2.0|31|Gaming|2133-15,2400-16,2666-16,3000-15,3200-16,3600-18|8x1,16x2,32x2,64x2,128x4|low-profile
Corsair|Vengeance RGB Pro DDR4|DDR4|DIMM|1|XMP 2.0|51|Gaming|3000-15,3200-16,3600-18,4000-18|16x2,32x2,64x2|
Corsair|Vengeance RGB RS DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3200-16,3600-18|16x2,32x2|
Corsair|Dominator Platinum RGB DDR4|DDR4|DIMM|1|XMP 2.0|56|Enthusiast|3200-16,3600-18,4000-18,4000-19|32x2,64x2,128x4|
Corsair|Vengeance DDR4 SODIMM|DDR4|SO-DIMM|0|JEDEC / XMP 2.0|30|Laptop|2400-16,2666-18,3200-22|8x1,16x1,32x2,64x2|
G.Skill|Ripjaws V|DDR4|DIMM|0|XMP 2.0|42|Gaming|2400-15,2666-18,3000-16,3200-16,3600-16,3600-18,4000-18|8x1,16x2,32x2,64x2|
G.Skill|Trident Z RGB|DDR4|DIMM|1|XMP 2.0|44|Enthusiast|3200-16,3600-16,4000-18,4400-19|16x2,32x2,64x2|
G.Skill|Trident Z Neo|DDR4|DIMM|1|XMP 2.0|44|AMD gaming|3600-14,3600-16,3800-14,4000-16|16x2,32x2,64x2|
G.Skill|Aegis|DDR4|DIMM|0|XMP 2.0|42|Budget gaming|2666-19,3000-16,3200-16|8x1,16x2,32x2|
G.Skill|Ripjaws DDR4 SODIMM|DDR4|SO-DIMM|0|JEDEC|30|Laptop|2666-19,3200-22|8x1,16x1,32x2|
Kingston|FURY Beast DDR4|DDR4|DIMM|0|XMP 2.0|34|Gaming|2666-16,3200-16,3600-17|8x1,16x2,32x2,64x2|
Kingston|FURY Renegade RGB DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3200-16,3600-16,4000-19|16x2,32x2|
Kingston|ValueRAM DDR4|DDR4|DIMM|0|JEDEC|31|Budget|2400-17,2666-19,3200-22|4x1,8x1,16x1,32x1,64x2|
Kingston|FURY Impact DDR4 SODIMM|DDR4|SO-DIMM|0|XMP 2.0|30|Laptop|2666-16,3200-20|8x1,16x1,32x2|
Crucial|DDR4 Desktop|DDR4|DIMM|0|JEDEC|31|Everyday|2400-17,2666-19,3200-22|4x1,8x1,16x1,32x1,16x2,32x2|
Crucial|Ballistix DDR4|DDR4|DIMM|0|XMP 2.0|39|Gaming|2666-16,3200-16,3600-16,4000-18|16x2,32x2,64x2|
Crucial|DDR4 SODIMM|DDR4|SO-DIMM|0|JEDEC|30|Laptop|2666-19,3200-22|8x1,16x1,32x1,64x2|
TeamGroup|T-Force Delta RGB DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3000-16,3200-16,3600-18|16x2,32x2,64x2|
TeamGroup|T-Force Vulcan Z DDR4|DDR4|DIMM|0|XMP 2.0|35|Gaming|3000-16,3200-16,3600-18|16x2,32x2,64x2|
TeamGroup|Elite DDR4|DDR4|DIMM|0|JEDEC|31|Budget|2400-16,2666-19,3200-22|4x1,8x1,16x1,32x1,16x2,32x2|
Patriot|Viper Steel DDR4|DDR4|DIMM|0|XMP 2.0|44|Gaming|3000-16,3200-16,3600-18,4000-18,4400-19|16x2,32x2,64x2|
Patriot|Viper RGB DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3200-16,3600-18|16x2,32x2|
Patriot|Signature Line DDR4|DDR4|DIMM|0|JEDEC|31|Budget|2400-17,2666-19,3200-22|4x1,8x1,16x1,32x1,16x2|
ADATA XPG|Spectrix D50 RGB DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3200-16,3600-18,4133-19|16x2,32x2,64x2|
ADATA XPG|Gammix D30 DDR4|DDR4|DIMM|0|XMP 2.0|34|Gaming|3000-16,3200-16,3600-18|16x2,32x2|
ADATA|Premier DDR4|DDR4|DIMM|0|JEDEC|31|Budget|2666-19,3200-22|8x1,16x1,32x1,16x2,32x2|
Lexar|Thor DDR4|DDR4|DIMM|0|XMP 2.0|35|Gaming|3200-16,3600-18|16x2,32x2|
Lexar|Hades RGB DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3200-16,3600-18|16x2,32x2|
Mushkin|Redline DDR4|DDR4|DIMM|0|XMP 2.0|39|Enthusiast|3200-16,3600-16,4000-18|16x2,32x2|
Mushkin|Essentials DDR4|DDR4|DIMM|0|JEDEC|31|Budget|2666-19,3200-22|8x1,16x1,32x1|
Thermaltake|Toughram RGB DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3200-16,3600-18,4000-19|16x2,32x2|
PNY|XLR8 Gaming RGB DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3200-16,3600-18|16x2,32x2|
PNY|Performance DDR4|DDR4|DIMM|0|JEDEC|31|Budget|2666-19,3200-22|8x1,16x1,32x1|
Silicon Power|Xpower Turbine DDR4|DDR4|DIMM|0|XMP 2.0|35|Gaming|3200-16,3600-18|16x2,32x2|
Silicon Power|DDR4 Value|DDR4|DIMM|0|JEDEC|31|Budget|2666-19,3200-22|4x1,8x1,16x1,32x1|
Apacer|NOX RGB DDR4|DDR4|DIMM|1|XMP 2.0|44|Gaming|3200-16,3600-18|16x2,32x2|
Transcend|JetRam DDR4|DDR4|DIMM|0|JEDEC|31|Everyday|2666-19,3200-22|8x1,16x1,32x1|
GeIL|EVO X II DDR4|DDR4|DIMM|0|XMP 2.0|34|Gaming|3200-16,3600-18|16x2,32x2|
Samsung|DDR4 UDIMM (OEM)|DDR4|DIMM|0|JEDEC|31|OEM|2666-19,3200-22|4x1,8x1,16x1,32x1,64x1|
SK hynix|DDR4 UDIMM (OEM)|DDR4|DIMM|0|JEDEC|31|OEM|2666-19,3200-22|8x1,16x1,32x1|
Kingston|Server Premier DDR4 ECC|DDR4|RDIMM|0|JEDEC|31|Server|2666-19,3200-22|16x1,32x1,64x1,128x1|ecc
Samsung|DDR4 ECC RDIMM (OEM)|DDR4|RDIMM|0|JEDEC|31|Server|3200-22|16x1,32x1,64x1,128x1|ecc
Corsair|Vengeance DDR3|DDR3|DIMM|0|XMP 1.3|31|Legacy gaming|1333-9,1600-9,1600-10,1866-10,2133-11|4x1,8x1,8x2,16x2,32x4|
Corsair|XMS3 DDR3|DDR3|DIMM|0|XMP 1.3|40|Legacy gaming|1333-9,1600-9,1866-9|4x2,8x2,16x2|
G.Skill|Ripjaws X DDR3|DDR3|DIMM|0|XMP 1.3|40|Legacy gaming|1333-9,1600-9,1866-9,2133-9|4x2,8x2,16x2|
G.Skill|Ripjaws DDR3 SODIMM|DDR3|SO-DIMM|0|JEDEC|30|Laptop|1333-9,1600-9|4x1,8x1,8x2,16x2|
Kingston|HyperX Fury DDR3|DDR3|DIMM|0|XMP 1.3|34|Legacy gaming|1333-9,1600-10,1866-10|4x1,8x1,8x2,16x2|
Kingston|ValueRAM DDR3|DDR3|DIMM|0|JEDEC|31|Budget|1333-9,1600-11|2x1,4x1,8x1,16x1|
Crucial|DDR3 Desktop|DDR3|DIMM|0|JEDEC|31|Everyday|1333-9,1600-11|4x1,8x1,16x2|
TeamGroup|Elite DDR3|DDR3|DIMM|0|JEDEC|31|Budget|1333-9,1600-11|4x1,8x1|
Patriot|Viper 3 DDR3|DDR3|DIMM|0|XMP 1.3|40|Legacy gaming|1600-9,1866-9,2133-11|8x2,16x2|
ADATA XPG|V2 DDR3|DDR3|DIMM|0|XMP 1.3|40|Legacy gaming|1600-9,1866-10|8x2,16x2|
Samsung|DDR3 UDIMM (OEM)|DDR3|DIMM|0|JEDEC|31|OEM|1333-9,1600-11|2x1,4x1,8x1|
Kingston|Server Premier DDR3 ECC|DDR3|RDIMM|0|JEDEC|31|Server|1333-9,1600-11|8x1,16x1,32x1|ecc
Corsair|XMS2 DDR2|DDR2|DIMM|0|EPP|40|Retro|800-5,1066-5|1x1,2x1,2x2,4x2|
Kingston|ValueRAM DDR2|DDR2|DIMM|0|JEDEC|31|Retro|667-5,800-6|1x1,2x1,2x2,4x2|
Crucial|Ballistix DDR2|DDR2|DIMM|0|EPP|35|Retro|800-4,1066-5|2x1,2x2,4x2|`;

const BRAND_COL = { Corsair: ['#f6c500', '#15151a'], 'G.Skill': ['#e2231a', '#16161a'], Kingston: ['#c8102e', '#202226'], Crucial: ['#0072ce', '#15181d'], TeamGroup: ['#e0262e', '#1a1a1e'], Patriot: ['#d32f2f', '#18181c'], 'ADATA XPG': ['#e4002b', '#14161a'], ADATA: ['#e4002b', '#1c1f24'], Lexar: ['#1f6fd6', '#16181d'], Samsung: ['#1428a0', '#141720'], 'SK hynix': ['#ea002c', '#1a1b1f'], Micron: ['#0e66b0', '#16191f'], Mushkin: ['#8a8d92', '#17181b'], Thermaltake: ['#e63a1e', '#17171a'], PNY: ['#0d5fb1', '#17191e'], 'Silicon Power': ['#1c78c0', '#1a1d22'], Apacer: ['#e60012', '#17181c'], Transcend: ['#d71920', '#1b1d22'], GeIL: ['#a1a5ab', '#17181b'] };
const MEMS = [];
(function () {
  const volt = (t, mt, prof) => t === 'DDR2' ? 1.8 : t === 'DDR3' ? (mt >= 1866 ? 1.65 : 1.5) : t === 'LPDDR5X' ? 1.05 : t === 'DDR4' ? (prof === 'JEDEC' ? 1.2 : mt >= 4000 ? 1.4 : mt >= 2800 ? 1.35 : 1.2) : (prof === 'JEDEC' || mt <= 4800 ? 1.1 : mt <= 5600 ? 1.25 : mt <= 6000 ? 1.3 : mt <= 6400 ? 1.35 : mt <= 7200 ? 1.4 : 1.45);
  for (const ln of MEM_LINES.split('\n')) {
    const [brand, line, type, form, rgb, prof, h, use, speeds, kits, flags] = ln.split('|');
    for (const sp of speeds.split(',')) {
      const [mt, cl] = sp.split('-').map(Number);
      for (const kit of kits.split(',')) {
        const [total, mods] = kit.split('x').map(Number), per = total / mods;
        if (type === 'DDR5' && mt >= 7000 && total > 96) continue; if (type === 'DDR4' && mt >= 3800 && total > 64) continue;
        const ecc = /ecc/.test(flags), lat = cl ? +(cl * 2000 / mt).toFixed(2) : 0, v = volt(type, mt, prof);
        const trcd = !cl ? 0 : type === 'DDR5' ? (cl <= 32 ? cl + 8 : cl) : type === 'DDR3' || type === 'DDR2' ? cl : (prof === 'JEDEC' ? cl : cl), tras = !cl ? 0 : type === 'DDR5' ? Math.round(mt / 62.5) : cl * 2 + 2;
        const label = type === 'LPDDR5X' ? `${brand} LPDDR5X-${mt} ${total}GB (soldered)` : `${brand} ${line.replace(/ (DDR[2-5]|LPDDR5X)( SODIMM| ECC| UDIMM \(OEM\)| ECC RDIMM \(OEM\))?$/, '')} ${type}-${mt}${cl ? ' CL' + cl : ''} ${total}GB${mods > 1 ? ' (' + mods + '×' + per + 'GB)' : ''}${form === 'SO-DIMM' ? ' SO-DIMM' : ''}`;
        const rt = { f: memF(type, mt, cl), label: `${type}-${mt}` }, ch = mods >= 2 ? 2 : 1;
        MEMS.push({
          id: slug(`${brand} ${line} ${mt} ${cl} ${total}x${mods}`), name: label, brand, line, type, form, rgb: +rgb, prof, h: +h, use, mt, cl, total, per, mods, ecc, volt: v, lat, trcd, tras,
          timings: cl ? `${cl}-${trcd}-${trcd}-${tras}` : 'n/a (soldered LPDDR)', bwModule: Math.round(mt * 8 / 100) / 10, bw: Math.round(mt * 8 * ch / 100) / 10, f: rt.f, lowProfile: /low-profile/.test(flags) || +h <= 33 && form === 'DIMM',
          heat: /Ripjaws|Vengeance|Trident|Dominator|FURY|Viper|Delta|Vulcan|Lancer|Spectrix|Gammix|Aegis|Flare|Ballistix|Redline|Toughram|Hades|Thor|Ares|NOX|XLR8|Xpower|Steel|Beast|Renegade|XMS|HyperX|Elite 5|V2|EVO|Titanium|Platinum/.test(line) && !/Elite DDR|Elite$/.test(line),
          plat: type === 'DDR5' ? (form === 'SO-DIMM' ? 'Laptops, mini PCs' : form === 'RDIMM' ? 'Servers / workstations (Xeon, EPYC, Threadripper PRO)' : 'Intel LGA1700/1851, AMD AM5') : type === 'DDR4' ? (form === 'SO-DIMM' ? 'Laptops, mini PCs, NUCs' : form === 'RDIMM' ? 'Servers / workstations' : 'AMD AM4, Intel LGA1151/1200/1700 (DDR4 boards)') : type === 'DDR3' ? (form === 'SO-DIMM' ? 'Older laptops' : form === 'RDIMM' ? 'Older servers' : 'AMD AM3+, Intel LGA1150/1155/1366/2011') : type === 'DDR2' ? 'Intel LGA775, AMD AM2/AM2+' : 'Soldered to the board (thin laptops, handhelds)'
        });
      }
    }
  }
})();
const memById = id => MEMS.find(m => m.id === id);
const MEM_BRANDS = [...new Set(MEMS.map(m => m.brand))].sort(), MEM_USES = [...new Set(MEMS.map(m => m.use))].sort();
