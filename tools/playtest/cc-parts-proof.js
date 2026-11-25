// Claude Code evidence script (Letter 028 A): every pick shows, and stays.
// 1. "+" gates carry part names (picture of the road ahead). 2. Three picks put three parts on, and they stay.
// 3. x2 turns the nitro on. 4. "/2" takes the last part off (picture in flight). 5. A new level starts bare.
// usage: node tools/playtest/cc-parts-proof.js <picture-folder>
const fs = require('fs'), path = require('path');
const { launch, phonePage, openReal } = require('./lib');
const EXPOSE = [['  window.GH = { pause: pauseGame,', '  window.__ag = applyGate; window.__gfl = gatesForLevel; window.__gates = function(){ return gates; }; window.GH = { pause: pauseGame,']];
const out = process.argv[2] || 'parts-proof'; fs.mkdirSync(out, { recursive: true });
const fails = []; const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (!ok) fails.push(msg); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await launch({ headless: true });
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const p = await phonePage(b, w, h, 1); await openReal(p, '', EXPOSE);
    await p.evaluate(() => window.__gh.setLevel(3)); await sleep(150);
    check((await p.evaluate(() => window.__gh.ownedParts)).length === 0, `${w}x${h}: level starts with no parts`);
    await sleep(2300);
    await p.screenshot({ path: path.join(out, `gates-ahead-${w}x${h}.png`) });
    console.log('  taken by driving in 2.5 s: ' + (await p.evaluate(() => window.__gh.ownedParts)));
    const picks = [['addBig', 'wing', 'WING'], ['addMid', 'bull', 'BULL BAR'], ['add', 'stripes', 'STRIPES']];
    for (const [k, part, nm] of picks) {
      await p.evaluate(a => { const d = Object.assign({}, window.__gfl(3)[a.k], { part: a.part, partName: a.nm, name: a.nm + '!' }); window.__ag(d); }, { k, part, nm });
      await sleep(400);
    }
    const owned = await p.evaluate(() => window.__gh.ownedParts), vis = await p.evaluate(() => window.__gh.visibleParts);
    check(['wing', 'bull', 'stripes'].every(x => owned.includes(x)), `${w}x${h}: three picks owned: ${owned}`);
    check(['wing', 'bull', 'stripes'].every(x => vis.includes(x)), `${w}x${h}: all three visible: ${vis}`);
    await p.screenshot({ path: path.join(out, `three-parts-${w}x${h}.png`) });
    await sleep(1500);
    check((await p.evaluate(() => window.__gh.visibleParts)).includes('wing'), `${w}x${h}: parts still on 1.5 s later`);
    await p.evaluate(() => window.__ag(window.__gfl(3).mul2)); await sleep(300);
    check(await p.evaluate(() => window.__gh.nitroOn), `${w}x${h}: x2 turns the nitro on`);
    const before = await p.evaluate(() => window.__gh.ownedParts);
    await p.evaluate(() => window.__ag(window.__gfl(3).half)); await sleep(250);
    await p.screenshot({ path: path.join(out, `red-gate-part-flies-${w}x${h}.png`) });
    const after = await p.evaluate(() => window.__gh.ownedParts);
    const gone = before[before.length - 1];
    check(after.length === before.length - 1 && !after.includes(gone) && !(await p.evaluate(() => window.__gh.visibleParts)).includes(gone), `${w}x${h}: red gate took off ${gone}: ${before} -> ${after}`);
    await p.evaluate(() => window.__gh.setLevel(4)); await sleep(150);
    check((await p.evaluate(() => window.__gh.ownedParts)).length === 0 && !(await p.evaluate(() => window.__gh.nitroOn)), `${w}x${h}: next level starts bare, nitro off`);
    check(p.errors.length === 0, `${w}x${h}: no page errors ${p.errors.slice(0, 2)}`);
    await p.close();
  }
  // a real drive: no part twice, every sign ahead offers a part not on the car, paint once parts run out
  {
    const p = await phonePage(b, 390, 844, 1); await openReal(p, '', EXPOSE);
    await p.evaluate(() => window.__gh.setLevel(12)); await sleep(150);
    const all = ['stripes','skirts','spots','twin','bull','roofBar','snorkel','scoop','arches','pipes','wing','cage','plough','winch','alloys'];
    await p.evaluate(a => a.forEach(k => { const d = Object.assign({}, window.__gfl(12).add, { part: k, partName: k, name: k }); window.__ag(d); }), all);
    await sleep(3000);
    const r = await p.evaluate(() => ({ owned: window.__gh.ownedParts, ahead: window.__gates().filter(g => !g.used && g.def.part).map(g => g.def.part) }));
    check(new Set(r.owned).size === r.owned.length, 'no part owned twice: ' + r.owned.length);
    check(r.ahead.length > 0 && r.ahead.every(k => !r.owned.includes(k)), 'signs ahead offer only parts not on the car: ' + r.ahead);
    const lines = await p.evaluate(() => { const m = {}; window.__gates().filter(g => !g.used && g.def.part).forEach(g => { (m[g.lineId] = m[g.lineId] || []).push(g.def.part); }); return Object.values(m); });
    check(lines.every(l => new Set(l).size === l.length), 'no line offers the same thing twice: ' + JSON.stringify(lines));
    check(r.ahead.some(k => k.indexOf('paint') === 0), 'with all 15 parts on, the gates offer paint');
    await p.screenshot({ path: path.join(out, 'all-parts-paint-ahead-390x844.png') });
    check(p.errors.length === 0, 'drive: no page errors ' + p.errors.slice(0, 2));
    await p.close();
  }
  await b.close();
  console.log(fails.length ? `${fails.length} FAIL` : 'all passed'); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
