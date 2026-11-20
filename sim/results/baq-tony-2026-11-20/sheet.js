// Contact sheets: frames every STEP s from A to B, COLS columns, saved as JPEG. usage: node sheet.js <frames dir> <out dir> <step> <from> <to> <cols> <thumbW>
const { chromium } = require('playwright-core'), fs = require('fs'), path = require('path');
const [DIR, OUT, STEP, A, B, COLS = '6', W = '300'] = process.argv.slice(2);
const pad = n => String(n).padStart(4, '0');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--disable-gpu', '--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: COLS * (+W + 4), height: 400 } });
  const ts = []; for (let t = +A; t <= +B; t += +STEP) if (fs.existsSync(path.join(DIR, `t${pad(t)}.jpg`))) ts.push(t);
  const url = f => 'file:///' + path.join(DIR, f).split(String.fromCharCode(92)).join('/');
  const html = `<body style="margin:0;background:#222;font:bold 14px sans-serif;color:#ff0"><div style="display:grid;grid-template-columns:repeat(${COLS},${W}px);gap:4px">` +
    ts.map(t => `<div style="position:relative"><img src="${url(`t${pad(t)}.jpg`)}" style="width:${W}px;display:block"><span style="position:absolute;left:2px;top:2px;background:#000">${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}</span></div>`).join('') + '</div></body>';
  const h = path.join(OUT, '_sheet.html'); fs.writeFileSync(h, html);
  await p.goto('file:///' + h.split(String.fromCharCode(92)).join('/')); await p.waitForLoadState('load');
  const f = path.join(OUT, `sheet-${pad(+A)}-${pad(+B)}.jpg`);
  await p.screenshot({ path: f, type: 'jpeg', quality: 70, fullPage: true }); fs.unlinkSync(h);
  console.log(f, ts.length); await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
