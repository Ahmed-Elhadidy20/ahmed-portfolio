import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: {width:1440,height:900}, locale:'ar-EG' });
const p = await ctx.newPage();
for (const email of ['cashier1@users.possys.app','cashier2@users.possys.app','ahmed@users.possys.app']) {
  await p.goto('https://eh-pos-system.pages.dev', { waitUntil: 'load' });
  await p.waitForTimeout(2000);
  try {
    await p.fill('#f-email', email);
    await p.fill('#f-password', 'Demo2026!');
    await p.click('button:has-text("دخول")');
    await p.waitForTimeout(5000);
    const err = await p.$$eval('[class*=err], .err, [role=alert]', els => els.map(e=>e.innerText.trim()).filter(Boolean).slice(0,2));
    console.log(email, '->', p.url(), JSON.stringify(err));
  } catch(e) { console.log(email, 'ERR', e.message.slice(0,80)); }
  await ctx.clearCookies().catch(()=>{});
}
await ctx.close(); await b.close();
