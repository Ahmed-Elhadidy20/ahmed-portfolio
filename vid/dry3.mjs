import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: {width:1440,height:900}, locale:'ar-EG' });
const p = await ctx.newPage();
const btns = async () => (await p.$$eval('button', els => els.map(e=>e.innerText.trim()).filter(Boolean))).slice(0,25);
await p.goto('https://eh-pos-system.pages.dev', { waitUntil: 'load' });
await p.waitForTimeout(2000);
await p.fill('#f-email','walkthrough'); await p.fill('#f-password','Demo2026!');
await p.click('button:has-text("دخول")'); await p.waitForTimeout(4500);
for (const page of ['sales','shifts','reports','products','stock','purchases','customers']) {
  await p.goto(`https://eh-pos-system.pages.dev/#/${page}`); await p.waitForTimeout(3000);
  console.log('==', page, JSON.stringify(await btns()));
  await p.screenshot({ path: `/tmp/rec/pg-${page}.png` });
  if (page==='sales') { const r = await p.$('tbody tr'); if (r) { await r.click(); await p.waitForTimeout(2000); console.log('row click btns', JSON.stringify(await btns())); await p.screenshot({path:'/tmp/rec/pg-sale-detail.png'}); } }
}
await ctx.close(); await b.close();
