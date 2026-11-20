// Read Tony's screen recording one frame per second in the installed Chrome (no ffmpeg). Read-only on the mp4.
const { chromium } = require('playwright-core'), fs = require('fs'), path = require('path');
const [SRC, OUT, STEP = '1', START = '0'] = process.argv.slice(2);
const pad = n => String(n).padStart(4, '0');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--disable-gpu', '--renderer-process-limit=1', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const SRCURL = 'file:///' + SRC.split(String.fromCharCode(92)).join('/');
  const html = path.join(OUT, '..', 'viewer.html');
  fs.writeFileSync(html, `<body style="margin:0;background:#000"><video id=v muted preload=auto style="width:960px;height:540px;object-fit:contain" src="${SRCURL}"></video></body>`);
  await p.goto('file:///' + html.split(String.fromCharCode(92)).join('/'));
  const dur = await p.evaluate(() => new Promise((res, rej) => { const v = document.getElementById('v');
    if (v.readyState >= 1) return res([v.duration, v.videoWidth, v.videoHeight]);
    v.onloadedmetadata = () => res([v.duration, v.videoWidth, v.videoHeight]); v.onerror = () => rej(new Error('video error ' + (v.error && v.error.code))); setTimeout(() => rej(new Error('metadata timeout')), 30000); }));
  console.log('duration s', dur[0].toFixed(1), 'size', dur[1] + 'x' + dur[2]);
  const idx = path.join(OUT, 'frames.txt'); if (+START === 0) fs.writeFileSync(idx, `source ${SRC}\nduration_s ${dur[0].toFixed(2)} size ${dur[1]}x${dur[2]} step_s ${STEP}\n`);
  let n = 0;
  for (let t = +START; t < dur[0]; t += +STEP) {
    await p.evaluate(t => new Promise(res => { const v = document.getElementById('v'); v.onseeked = () => res(); v.currentTime = t; setTimeout(res, 5000); }), t);
    const f = path.join(OUT, `t${pad(Math.round(t))}.jpg`);
    await p.screenshot({ path: f, type: 'jpeg', quality: 55 });
    fs.appendFileSync(idx, `t${pad(Math.round(t))}.jpg ${t.toFixed(1)}\n`); n++;
    if (n % 60 === 0) console.log('frames', n, 't', t);
  }
  console.log('done frames', n);
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
