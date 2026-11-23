const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessRespectPreflightResults,BlockInsecurePrivateNetworkRequests'] });
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(process.argv[2], { waitUntil: 'domcontentloaded', timeout: 60000 });
  await pg.waitForTimeout(8000);
  const sel = pg.locator('select:has(option[value="requirementsList"])');
  await sel.selectOption('logs');
  await pg.waitForTimeout(55000);
  const logs = await pg.evaluate(() => document.body.innerText);
  console.log('===== logs after ~60 s ====='); console.log(logs.slice(logs.indexOf('Tasks') + 5, logs.indexOf('Tasks') + 4000));
  await pg.screenshot({ path: process.argv[3] + '/qa-after-60s.png' });
  await sel.selectOption('requirementsList'); await pg.waitForTimeout(2000);
  const ticks = await pg.evaluate(() => [...document.querySelectorAll('input[type=checkbox]')].map(c => (c.checked ? '[x] ' : '[ ] ') + (c.closest('label') || c.parentElement).innerText.trim().replace(/\s+/g, ' ')));
  console.log('===== requirements ticks ====='); console.log(ticks.join('\n'));
  await pg.screenshot({ path: process.argv[3] + '/qa-requirements-after.png' });
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
