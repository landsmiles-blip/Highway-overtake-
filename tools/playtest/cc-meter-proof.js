// Claude Code evidence script (Letter 022 R1 / Letter 023 step 2): the bar says its percent.
// At all 7 frames, level 4, mass is set to 50, 90, 97 and 99 % of the need and then to the need itself.
// Checks, each set before the run:
//   1. the text equals floor(mass/need*100)%, capped at 99%, and 100% only once mass >= need
//   2. the text changes within 2 s of the mass changing (Letter 023: "reads in under 2 s")
//   3. the text fits inside the bar (no overflow) and its font is at least 9 CSS px
//   4. the bar does not overlap the brake, gas or pause buttons, and stays on screen
//   5. no page errors
// Pictures: meter-<w>x<h>-<pct>.png, taken in play (the pause screen covers the HUD), for a person to look at.
// usage: node tools/playtest/cc-meter-proof.js <picture-folder>
const fs = require('fs'), path = require('path');
const { launch, phonePage, openReal } = require('./lib');
const FRAMES = [[390, 844], [844, 390], [320, 568], [820, 1180], [1440, 900], [600, 600], [1920, 600]];
const out = process.argv[2] || 'meter-proof'; fs.mkdirSync(out, { recursive: true });
const fails = []; const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (!ok) fails.push(msg); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SHARES = [0.5, 0.9, 0.97, 'need-1', 1];

(async () => {
  const b = await launch({ headless: true });
  for (const [w, h] of FRAMES) {
    const p = await phonePage(b, w, h, 1); await openReal(p);
    await p.evaluate(() => window.__gh.setLevel(4)); await sleep(800);
    for (const s of SHARES) {
      const need = await p.evaluate(() => window.__gh.need);
      const target = s === 'need-1' ? need - 1 : Math.round(need * s);
      const t0 = Date.now();
      await p.evaluate(m => window.__gh.setMass(m), target);
      // wait for the text to show this mass; gates or bumps in the meantime can move it, so the
      // expected text is computed from the game's own mass at the moment it is read
      let txt = '', expect = '', ms = null;
      while (Date.now() - t0 < 2000) {
        const r = await p.evaluate(() => {
          const g = window.__gh, m = g.mass, n = g.need;
          return { txt: document.getElementById('powerPct').textContent, expect: (m >= n ? 100 : Math.min(99, Math.floor(m / n * 100))) + '%' };
        });
        txt = r.txt; expect = r.expect;
        if (txt === expect) { ms = Date.now() - t0; break; }
        await sleep(50);
      }
      const lay = await p.evaluate(() => {
        const R = id => document.getElementById(id).getBoundingClientRect();
        const bar = R('powerBar'), pct = document.getElementById('powerPct');
        const over = (a, c) => !(a.right <= c.left || c.right <= a.left || a.bottom <= c.top || c.bottom <= a.top);
        const hits = ['btnBrake', 'btnGas', 'btnPause'].filter(id => { const e = document.getElementById(id); return e && e.offsetParent && over(bar, R(id)); });
        return { hits, fits: pct.scrollWidth <= pct.clientWidth + 1, font: parseFloat(getComputedStyle(pct).fontSize),
                 onScreen: bar.left >= 0 && bar.top >= 0 && bar.right <= innerWidth && bar.bottom <= innerHeight, text: pct.textContent };
      });
      const label = s === 'need-1' ? 'need-1' : Math.round(s * 100) + '%';
      check(ms !== null, `${w}x${h} ${label}: shows ${txt} (expected ${expect}) after ${ms === null ? '>2000' : ms} ms`);
      check(lay.fits && lay.font >= 9, `${w}x${h} ${label}: text fits the bar, font ${lay.font}px`);
      check(lay.onScreen && lay.hits.length === 0, `${w}x${h} ${label}: bar on screen, overlaps ${lay.hits.join(',') || 'no button'}`);
      await p.screenshot({ path: path.join(out, `meter-${w}x${h}-${label.replace('%', 'pct')}.png`) });
    }
    check(p.errors.length === 0, `${w}x${h}: no page errors`);
    await p.close();
  }
  await b.close();
  console.log(fails.length ? `${fails.length} FAILED` : 'all passed');
  process.exitCode = fails.length ? 1 : 0;
})().catch(e => { console.error(e); process.exit(1); });
