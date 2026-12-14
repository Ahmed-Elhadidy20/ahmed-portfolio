import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: {width:1440,height:900}, locale:'ar-EG' });
const p = await ctx.newPage();
await p.goto('https://eh-pos-system.pages.dev', { waitUntil: 'load' });
await p.waitForTimeout(2500);
for (const u of ['walkthrough','walkthrough@users.possys.app']) {
  await p.fill('#f-email', u);
  await p.fill('#f-password', 'Demo2026!');
  await p.click('button:has-text("دخول")');
  await p.waitForTimeout(5000);
  const err = await p.$$eval('[class*=err], .err, [role=alert]', els => els.map(e=>e.innerText.trim()).filter(Boolean).slice(0,1));
  console.log(u, '->', p.url(), JSON.stringify(err));
  if (p.url().includes('/home')) break;
}
await p.screenshot({ path: '/tmp/rec/wt-home.png' });
await p.goto('https://eh-pos-system.pages.dev/#/cashier');
await p.waitForTimeout(4000);
console.log('cashier url', p.url());
await p.screenshot({ path: '/tmp/rec/wt-cashier.png' });
await ctx.close(); await b.close();
