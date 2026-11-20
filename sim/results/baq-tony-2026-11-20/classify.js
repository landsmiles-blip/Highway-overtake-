// Mean colour of 4 regions per frame -> CSV. Regions in 960x540 frame coords.
const { chromium } = require('playwright-core'), fs = require('fs'), path = require('path');
const [DIR, OUTCSV] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--disable-gpu', '--allow-file-access-from-files'] });
  const p = await b.newPage();
  const h = path.join(DIR, '..', '_c.html'); fs.writeFileSync(h, '<canvas id=c width=960 height=540></canvas>');
  await p.goto('file:///' + h.split(String.fromCharCode(92)).join('/'));
  const files = fs.readdirSync(DIR).filter(f => /^t\d+\.jpg$/.test(f)).sort();
  const rows = ['t,top_r,top_g,top_b,mid_r,mid_g,mid_b,low_r,low_g,low_b,cen_r,cen_g,cen_b'];
  for (const f of files) {
    const u = 'file:///' + path.join(DIR, f).split(String.fromCharCode(92)).join('/');
    const v = await p.evaluate(u => new Promise((res, rej) => { const i = new Image(); i.onload = () => { const c = document.getElementById('c').getContext('2d'); c.drawImage(i, 0, 0, 960, 540);
      const m = (x, y, w, hh) => { const d = c.getImageData(x, y, w, hh).data; let r = 0, g = 0, bb = 0, n = d.length / 4; for (let k = 0; k < d.length; k += 4) { r += d[k]; g += d[k+1]; bb += d[k+2]; } return [r/n, g/n, bb/n].map(Math.round); };
      res([...m(150, 60, 660, 40), ...m(150, 240, 660, 60), ...m(150, 440, 660, 60), ...m(430, 180, 100, 200)]); }; i.onerror = () => rej(new Error('img ' + u)); i.src = u; }), u);
    rows.push(parseInt(f.slice(1)) + ',' + v.join(','));
  }
  fs.writeFileSync(OUTCSV, rows.join('\n')); fs.unlinkSync(h); console.log('rows', rows.length - 1); await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
