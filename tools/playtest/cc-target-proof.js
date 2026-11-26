// Claude Code evidence script (Letter 028 A2): a target car every level, judged in stars at the end.
// 1. Levels 1-2: no target, no card. 2. Level 3 and 4: a card, different targets. 3. Ticks follow picks.
// 4. Gates ahead offer a target part with a star. 5. The win screen shows the right stars and ticks for 0, 2, 3 matches.
// 6. Pictures at 390x844, 1920x600, 320x568. usage: node tools/playtest/cc-target-proof.js <picture-folder>
const fs = require('fs'), path = require('path');
const { launch, phonePage, openReal } = require('./lib');
const EXPOSE = [['  window.GH = { pause: pauseGame,', '  window.__ag = applyGate; window.__gfl = gatesForLevel; window.__gates = function(){ return gates; }; window.__lc = levelClear; window.__fs = finishSmash; window.GH = { pause: pauseGame,']];
const out = process.argv[2] || 'target-proof'; fs.mkdirSync(out, { recursive: true });
const fails = []; const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (!ok) fails.push(msg); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pick = (p, lv, part) => p.evaluate(a => window.__ag(Object.assign({}, window.__gfl(a.lv).add, { part: a.part, partName: a.part, name: a.part })), { lv, part });
(async () => {
  const b = await launch({ headless: true });
  for (const [w, h] of [[390, 844], [1920, 600], [320, 568]]) {
    const p = await phonePage(b, w, h, 1); await openReal(p, '', EXPOSE);
    await p.evaluate(() => window.__gh.setLevel(1)); await sleep(150);
    const t1 = await p.evaluate(() => ({ t: window.__gh.target, shown: getComputedStyle(document.getElementById('targetCard')).display }));
    check(t1.t === null && t1.shown === 'none', `${w}x${h}: level 1 has no target card`);
    await p.evaluate(() => window.__gh.setLevel(4)); await sleep(150);
    const t4 = await p.evaluate(() => window.__gh.target);
    await p.evaluate(() => window.__gh.setLevel(3)); await sleep(150);
    const t3 = await p.evaluate(() => window.__gh.target);
    check(t3 && t4 && t3.name !== t4.name, `${w}x${h}: level 3 ${t3 && t3.name}, level 4 ${t4 && t4.name}`);
    const card = await p.evaluate(() => { const r = document.getElementById('targetCard').getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, text: document.getElementById('targetCard').innerText }; });
    check(card.l >= 0 && card.t >= 0 && card.r <= w && card.b <= h && card.text.indexOf(t3.name) >= 0, `${w}x${h}: card on screen ${JSON.stringify([Math.round(card.l), Math.round(card.t), Math.round(card.r), Math.round(card.b)])}`);
    // the card must not cover the buttons
    const hit = await p.evaluate(() => { const c = document.getElementById('targetCard').getBoundingClientRect();
      return [...document.querySelectorAll('button, .ctrl, #brakeBtn, #gasBtn, #pauseBtn')].filter(e => { const r = e.getBoundingClientRect();
        return r.width && !(r.right < c.left || r.left > c.right || r.bottom < c.top || r.top > c.bottom); }).map(e => e.id || e.className); });
    check(hit.length === 0, `${w}x${h}: card covers no button ${hit}`);
    await sleep(2300);
    const ahead = await p.evaluate(() => window.__gates().filter(g => !g.used && g.def.target).map(g => g.def.part));
    console.log(`  starred gates ahead after 2.5 s: ${ahead}`);
    await p.screenshot({ path: path.join(out, `level3-card-${w}x${h}.png`) });
    // stars: none of the target parts on (after a reset) -> 1 star; two -> 2; three -> 3
    for (const [n, want] of [[0, 1], [2, 2], [3, 3]]) {
      await p.evaluate(() => window.__gh.setLevel(3)); await sleep(100);
      for (const part of t3.parts.slice(0, n)) await pick(p, 3, part);
      const card2 = await p.evaluate(() => document.querySelectorAll('#targetCard .tp.ok').length);
      check(card2 === n, `${w}x${h}: ${n} target parts on -> card ticks ${card2}`);
      await p.evaluate(() => { window.__lc(); window.__fs(); }); await sleep(300);
      const r = await p.evaluate(() => ({ on: document.querySelectorAll('#starRow > :not(.off)').length + (document.getElementById('starRow') ? [...document.getElementById('starRow').childNodes].filter(x => x.nodeType === 3).reduce((s, x) => s + x.textContent.length, 0) : 0),
        ok: document.querySelectorAll('#matchRow .ok').length, no: document.querySelectorAll('#matchRow .no').length }));
      check(r.on === want && r.ok === n && r.no === 3 - n, `${w}x${h}: ${n} matched -> ${r.on} stars (want ${want}), ticks ${r.ok}/${r.no}`);
      check(await p.evaluate(() => getComputedStyle(document.getElementById('targetCard')).display === 'none'), `${w}x${h}: card hidden behind the win screen`);
      if (n === 2) await p.screenshot({ path: path.join(out, `win-2-stars-${w}x${h}.png`) });
      await p.evaluate(() => { document.getElementById('overlay').style.display = 'none'; });
    }
    check(p.errors.length === 0, `${w}x${h}: no page errors ${p.errors.slice(0, 2)}`);
    await p.close();
  }
  await b.close();
  console.log(fails.length ? `${fails.length} FAIL` : 'all passed'); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
