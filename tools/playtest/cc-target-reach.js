// Claude Code falsification probe (A2): can a player who chases the starred gates really build the target car?
// Real game, real time. A steering loop in the page drives into the starred gate of the next line (else the biggest
// "+" gate, never red). Traffic is cleared every 100 ms so a crash cannot end the run: this tests the gates, not driving.
// Records per level: target, distinct target parts offered, stars at the wall, size vs need.
// usage: node tools/playtest/cc-target-reach.js <out.json> [levels, e.g. 3,4,5]
const fs = require('fs');
const { launch, phonePage, openReal } = require('./lib');
const EXPOSE = [['  window.GH = { pause: pauseGame,', '  window.__steer = steerTo; window.__gates = function(){ return gates; }; window.__clearCars = function(){ for (let i = obstacles.length - 1; i >= 0; i--){ releaseVehicle(obstacles[i].kindDef, obstacles[i].group); } obstacles.length = 0; }; window.GH = { pause: pauseGame,']];
const out = process.argv[2] || 'target-reach.json';
const levels = (process.argv[3] || '3,4,5,6,7,8,9,10,11,12,13,23').split(',').map(Number);
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await launch({ headless: true });
  const p = await phonePage(b, 390, 844, 1); await openReal(p, '', EXPOSE);
  const rows = [];
  for (const lv of levels) {
    await p.evaluate(n => {
      window.__gh.setLevel(n);
      window.__offered = {}; window.__lines = {}; window.__when = []; window.__spikeHits = 0;
      clearInterval(window.__drv);
      window.__drv = setInterval(() => {
        window.__clearCars();
        const pz = window.__gh.playerZ, t = window.__gh.target;
        const have = t ? t.parts.filter(k => window.__gh.ownedParts.includes(k)).length : 0;
        if (have > window.__when.length) window.__when.push(Math.round(window.__gh.levelProgress * 100));
        const ahead = window.__gates().filter(g => !g.used && g.z < pz - 1);
        ahead.forEach(g => { window.__lines[g.lineId] = 1; if (g.def.target) window.__offered[g.def.part] = 1; });
        if (!ahead.length) return;
        const zNext = Math.max(...ahead.map(g => g.z));
        const line = ahead.filter(g => g.z === zNext);
        const pickG = line.find(g => g.def.target && t && !window.__gh.ownedParts.includes(g.def.part))
          || line.filter(g => g.def.good).sort((a, c) => (c.def.kind === 'mul') - (a.def.kind === 'mul') || c.def.rank - a.def.rank)[0] || line[0];
        window.__steer(pickG.x);
      }, 100);
    }, lv);
    const t0 = Date.now();
    while (Date.now() - t0 < 70000) {
      await sleep(500);
      if (await p.evaluate(() => window.__gh.state !== 'playing')) break;
    }
    const r = await p.evaluate(() => ({ target: window.__gh.target, owned: window.__gh.ownedParts, stars: window.__gh.stars,
      offered: Object.keys(window.__offered), lines: Object.keys(window.__lines).length, when: window.__when, spikes: window.__spikeHits, mass: window.__gh.mass, need: window.__gh.need, state: window.__gh.state }));
    await p.evaluate(() => clearInterval(window.__drv));
    const row = { level: lv, target: r.target && r.target.name, offered: r.offered.length + '/3', stars: r.stars, gotAtPct: r.when.join('/'), spikeHits: r.spikes,
      sizePct: Math.round(r.mass / r.need * 100), state: r.state, lines: r.lines, secs: Math.round((Date.now() - t0) / 1000) };
    console.log(JSON.stringify(row)); rows.push(row);
    await p.evaluate(() => { const o = document.getElementById('overlay'); if (o) o.style.display = 'none'; });
  }
  fs.writeFileSync(out, JSON.stringify({ rows, errors: p.errors }, null, 1));
  console.log('page errors: ' + p.errors.length);
  await b.close();
})().catch(e => { console.error(e); process.exit(2); });
