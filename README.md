<p align="center">
  <a href="https://rigscope.pages.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/wordmark-dark.png" />
    <img src=".github/readme/wordmark.png" alt="Rigscope" width="340" />
  </picture>
  </a>
</p>

<p align="center"><em>See the frames before you build the rig.</em></p>

<p align="center">
  <a href="https://rigscope.pages.dev"><img src="https://img.shields.io/badge/live-rigscope.pages.dev-24292f?style=flat" alt="live: rigscope.pages.dev" /></a>
  &nbsp;
  <a href="https://pages.cloudflare.com"><img src="https://img.shields.io/badge/hosted%20on-Cloudflare%20Pages-f38020?style=flat" alt="hosted on: Cloudflare Pages" /></a>
  &nbsp;
  <a href="https://github.com/devmaster404/rigscope/actions/workflows/deploy.yml"><img src="https://github.com/devmaster404/rigscope/actions/workflows/deploy.yml/badge.svg" alt="Deploy" /></a>
  &nbsp;
  <img src="https://img.shields.io/badge/88-GPUs-24292f?style=flat" alt="88: GPUs" />
  &nbsp;
  <img src="https://img.shields.io/badge/927-memory%20kits-24292f?style=flat" alt="927: memory kits" />
</p>

<p align="center">
  <a href="https://rigscope.pages.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/hero-dark.jpg" />
    <img src=".github/readme/hero.jpg" alt="Rigscope homepage" width="100%" />
  </picture>
  </a>
</p>

**Rigscope** lets you pick any graphics card and memory kit and watch the frame rate, stutter and resolution in real time, side by side. 88 GPUs and 927 memory kits from 19 brands, all run through one small, readable model.

<table>
  <tr>
    <td width="50%"><img src=".github/readme/desktop-1.jpg" alt="Rigscope on desktop" /></td>
    <td width="50%"><img src=".github/readme/desktop-2.jpg" alt="Rigscope on desktop, further down" /></td>
  </tr>
</table>
<p align="center">
  <img src=".github/readme/phone-1.jpg" alt="Rigscope on a phone" width="24%" />
  &nbsp;&nbsp;
  <img src=".github/readme/phone-2.jpg" alt="Rigscope on a phone, further down" width="24%" />
</p>

## Try it

**[rigscope.pages.dev](https://rigscope.pages.dev)**, free, in any browser.

<details>
<summary>Run it locally</summary>

```bash
npx serve .
```

</details>

## How it works

1. **GPU and CPU frame times.** Each GPU has a raster and a ray-tracing score; each workload has a GPU and CPU cost. The slower side sets the pace: `frameTime = (gpuMs⁴ + cpuMs⁴)^¼`.
2. **Memory matters.** CPU frame time depends on the processor’s gaming score and on your RAM’s bandwidth and true latency.
3. **One engine everywhere.** Every page uses the same engine as the simulator.
4. **Estimates, not benchmarks.** The full write-up, with a live calibration table, is on the simulator page.

## The pieces

| Path | What it is |
| --- | --- |
| `sim-engine.js`, `engine.js` | The frame-time model. |
| `catalog.js` | Every GPU and memory kit. |
| `simulator.html` | The side-by-side simulator. |
| `gpus.html`, `memory.html`, `compare.html`, `build.html`, `finder.html`, `tiers.html` | Browse, compare, plan and rank. |
| `sim-test.mjs` | Model checks. |

## Deploys

Every push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml), which builds the site (`copies the web files into _site/`) and publishes it to the `rigscope` Cloudflare Pages project with Wrangler. The site lives at [rigscope.pages.dev](https://rigscope.pages.dev).

## Common Questions

**Are these real benchmarks?**  
No. They are model estimates for comparison, calibrated against published results.

<sub>Made by RTX Studios. More: [Days Until](https://github.com/devmaster404/days-until) · [App Dock](https://github.com/devmaster404/app-dock) · [BeatMyUI](https://github.com/devmaster404/beatmyui) · [By The Second](https://github.com/devmaster404/bythesecond) · [Higher or Lower](https://github.com/devmaster404/higherorlower) · [Inflation Time Machine](https://github.com/devmaster404/inflationtime) · [Laptop Finder](https://github.com/devmaster404/laptopfinder) · [PC Build Planner](https://github.com/devmaster404/pcbuildplanner) · [Salary Compare](https://github.com/devmaster404/salarycompare) · [The Cage](https://github.com/devmaster404/thecage) · [Who Knows](https://github.com/devmaster404/whoknows-app).</sub>
