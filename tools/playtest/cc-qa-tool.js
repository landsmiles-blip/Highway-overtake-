const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessRespectPreflightResults,BlockInsecurePrivateNetworkRequests'] });
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const logs = []; pg.on('console', m => logs.push(m.type() + ': ' + m.text().slice(0, 200)));
  await pg.goto(process.argv[2], { waitUntil: 'domcontentloaded', timeout: 60000 });
  await pg.waitForTimeout(25000);
  await pg.screenshot({ path: process.argv[3] + '/qa-1440x900.png' });
  const txt = await pg.evaluate(() => document.body.innerText);
  console.log('URL', pg.url()); console.log('--- page text ---'); console.log(txt.slice(0, 4000));
  console.log('--- frames ---'); for (const f of pg.frames()) console.log(f.url().slice(0, 150));
  console.log('--- console (last 25) ---'); console.log(logs.slice(-25).join('\n'));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
