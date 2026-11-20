// One play step on the live Gate Highway, in the headless Chrome on port 9333.
// usage: node step.js open | look | run <ms> | left <ms> [run ms] | right <ms> [run ms] | next | state
// The game is paused between steps (GH.pause) so my thinking time does not count; each step saves a numbered picture
// and appends the game state to log.jsonl, with game time measured by the game's own clock.
const { chromium } = require('playwright-core'), fs = require('fs'), path = require('path');
const DIR = __dirname, URL = 'https://landsmiles-blip.github.io/Highway-overtake-/gate-highway-prototype.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9333');
  const ctx = b.contexts()[0] || await b.newContext();
  let p = ctx.pages().find(x => x.url().includes('gate-highway')) || ctx.pages()[0] || await ctx.newPage();
  const [cmd, a1, a2] = process.argv.slice(2);
  await p.setViewportSize({ width: 390, height: 844 });
  const st = () => p.evaluate(() => { const g = window.__gh; const ov = document.getElementById('overlay');
    return { level: g.level, state: g.state, paused: g.paused, mass: Math.round(g.mass), need: g.need, theme: g.theme, progress: Math.round(g.levelProgress * 100),
      overlay: ov && ov.style.display === 'flex' ? ov.innerText.replace(/\s+/g, ' ').slice(0, 120) : '' }; });
  const resume = () => p.evaluate(() => { if (window.__gh.paused) window.GH.resume(); });
  const pause = () => p.evaluate(() => { if (window.__gh.state === 'playing' && !window.__gh.paused) window.GH.pause(); });
  if (cmd === 'open') {
    await p.setViewportSize({ width: 390, height: 844 });
    await p.goto(URL + '?v=' + Date.now()); await p.waitForFunction(() => window.__gh && window.__ghBooted, null, { timeout: 30000 });
    await p.evaluate(() => { window.__t = []; setInterval(() => { const g = window.__gh; window.__t.push([Math.round(performance.now()), g.level, g.state, g.paused]); }, 250); });
    await sleep(800);
  } else if (cmd === 'run') { await resume(); await sleep(+a1 || 1500); }
  else if (['left','right','brake','gas'].includes(cmd)) {
    await resume(); const k = { left: 'ArrowLeft', right: 'ArrowRight', brake: 'ArrowDown', gas: 'ArrowUp' }[cmd];
    await p.keyboard.down(k); await sleep(+a1 || 300); await p.keyboard.up(k); await sleep(+a2 || 700);
  } else if (cmd === 'next') {
    const btn = await p.$('#nextBtn, #retryBtn'); if (btn) await btn.click(); await sleep(800);
  }
  const n = fs.readdirSync(DIR).filter(f => f.endsWith('.png')).length + 1;
  const file = path.join(DIR, String(n).padStart(3, '0') + '.png');
  await p.screenshot({ path: file });
  await pause();
  const s = await st();
  fs.appendFileSync(path.join(DIR, 'log.jsonl'), JSON.stringify({ n, cmd: [cmd, a1, a2].filter(Boolean).join(' '), at: new Date().toISOString(), ...s }) + '\n');
  console.log(file, JSON.stringify(s));
  await b.close();   // disconnects only; the browser keeps running
})().catch(e => { console.error(e.message); process.exit(1); });
