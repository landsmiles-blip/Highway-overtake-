// Claude Code, Letter 022 §2 / Letter 023 step 1: does missing the x2 door make a level nearly unwinnable?
// Two forced arms of the average bot on the same seeds:
//   A "x2on"  : always sees that x2 is worth double (insight 1)
//   B "x2off" : never sees it (insight 0), so it takes the best + door, like a player who misses x2
//   C "x2miss": misses the first x2 line (insight 0), then plays as the average bot (insight 0.85): the player
//              the catch-up line (Letter 024 option A) is for. `caught` = a second doubling on a later x2 line.
// Everything else is the average profile (misreads, reaction, steering), so a misread can still
// land on x2 in arm B; each run records whether x2 was really taken.
// Runs that crash before the x2 line are dropped (x2 cannot have decided them).
// Rule set in advance (Letter 022): a level is TOO BINARY if win rate without x2 < 15% while with x2 > 85%.
// usage: node tools/playtest/cc-x2-arms.js <out.json> [runs=200] [levels=3,4,5,6,7,8,9,10]
const fs = require('fs');
const path = require('path');
const { launch, phonePage, openFast } = require('./lib');

function runBatch({ level, arm, runs }) {
  const DT = 1 / 60, MAX_STEPS = 60 * 120;
  const g = window.__gh, ff = window.__ff, rows = [];
  const P = window.__botProfiles;
  P.x2on = Object.assign({}, P.average, { x2: 1 });
  P.x2off = Object.assign({}, P.average, { x2: 0 });
  P.x2miss = Object.assign({}, P.average, { x2: 0 });
  const bot = window.__botMake(arm);
  ff.reseed(level * 1000 + 17);            // same seed in both arms
  for (let r = 0; r < runs; r++) {
    if (arm === 'x2miss') P.x2miss.x2 = 0;
    bot.reset(); g.setLevel(level);
    let caught = false, offered = false, steps = 0, lastMass = g.mass, zEnd = 0, x2z = null, reached = false, took = false, massAtLine = null;
    const bz = g.barricadeZ;
    while (g.state === 'playing' && steps < MAX_STEPS) {
      ff.step(DT); bot.tick(DT); steps++;
      // The game deletes a whole line the moment one door is taken (consumeGateLine), so `used` is never
      // seen. The x2 line is "reached" when it leaves gateInfo; it was taken if mass doubled on that step.
      const hasX2 = g.gateInfo.some(q => q.l === 'x2');
      if (x2z === null && hasX2) x2z = 1;
      if (x2z !== null && !reached && !hasX2) {
        reached = true; massAtLine = lastMass;
        const ratio = g.mass / Math.max(1, lastMass);
        took = ratio > 1.98 && ratio < 2.02;
        if (arm === 'x2miss') P.x2miss.x2 = P.average.x2;
      } else if (reached && hasX2 && !offered) offered = true;
      if (offered === true && !hasX2) { const q = g.mass / Math.max(1, lastMass); caught = q > 1.98 && q < 2.02; offered = 'gone'; }
      lastMass = g.mass; zEnd = g.playerZ;
    }
    const need = g.need, nearWall = bz !== null && Math.abs(zEnd - bz) < 12;
    rows.push({ win: nearWall && lastMass >= need, crash: !nearWall, reached, took, offered: !!offered, caught, mass: lastMass, need, massAtLine });
    for (let i = 0; i < 3; i++) ff.step(DT);
  }
  return rows;
}

(async () => {
  const [out, runsS, levelsS, armsS] = process.argv.slice(2);
  const ARMS = (armsS || 'x2on,x2off').split(',');
  const runs = Number(runsS || 200);
  const levels = (levelsS || '3,4,5,6,7,8,9,10').split(',').map(Number);
  const results = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : [];
  const have = new Set(results.map(r => r.arm + ':' + r.level));
  const jobs = [];
  for (const level of levels) for (const arm of ARMS) if (!have.has(arm + ':' + level)) jobs.push({ level, arm, runs });
  const browser = await launch({ headless: true });
  const page = await phonePage(browser); await openFast(page, 1000);
  const t0 = Date.now(); const failed = [];
  for (const job of jobs) {
    page.errors.length = 0;
    await page.reload(); await page.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'bot.js'), 'utf8') });
    await page.waitForFunction(() => !!window.__gh && !!window.__ff);
    const rows = await page.evaluate(runBatch, job);
    const kept = rows.filter(x => x.reached);
    const rate = (a, f) => a.length ? +(a.filter(f).length / a.length).toFixed(3) : null;
    const tookRows = kept.filter(x => x.took), missRows = kept.filter(x => !x.took);
    const s = {
      level: job.level, arm: job.arm, runs: rows.length, need: rows[0].need,
      crashBeforeLine: rows.filter(x => !x.reached).length, kept: kept.length,
      tookX2: tookRows.length, win: rate(kept, x => x.win), wallFail: rate(kept, x => !x.win && !x.crash), crashAfter: rate(kept, x => x.crash),
      winIfTook: rate(tookRows, x => x.win), winIfMissed: rate(missRows, x => x.win), nMissed: missRows.length,
      medianMassOverNeed: kept.length ? +kept.map(x => x.mass / x.need).sort((a, b) => a - b)[kept.length >> 1].toFixed(2) : null,
      offered: kept.filter(x => x.offered).length, caught: kept.filter(x => x.caught).length,
      errors: page.errors.length
    };
    if (page.errors.length) { s.errorText = page.errors[0].slice(0, 300); failed.push(job.arm + ' level ' + job.level); }
    results.push(s);
    console.log(JSON.stringify(s) + `  [${((Date.now() - t0) / 1000).toFixed(0)}s]`);
    fs.writeFileSync(out, JSON.stringify(results, null, 0));
  }
  await browser.close();
  // verdict per level, by the rule set in advance
  console.log('\nlevel  win with x2 (arm A)  win without x2 (arm B)  verdict');
  for (const level of levels) {
    const a = results.find(r => r.level === level && r.arm === 'x2on'), b = results.find(r => r.level === level && r.arm === 'x2off');
    if (!a || !b) continue;
    const binary = b.winIfMissed !== null && b.winIfMissed < 0.15 && a.winIfTook > 0.85;
    console.log(String(level).padStart(5), String(a.winIfTook).padStart(12), String(b.winIfMissed).padStart(20) + ` (n=${b.nMissed})`, binary ? '  TOO BINARY' : '  reward, not a gate');
  }
  if (failed.length) { console.error('FAILED: page errors in ' + failed.join(', ')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exit(1); });
