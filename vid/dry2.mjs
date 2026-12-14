import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: {width:1440,height:900}, locale:'ar-EG' });
const p = await ctx.newPage();
const btns = async () => (await p.$$eval('button, a.btn, .tabs button', els => els.map(e=>e.innerText.trim()).filter(Boolean)));
await p.goto('https://eh-pos-system.pages.dev', { waitUntil: 'load' });
await p.waitForTimeout(2500);
await p.fill('#f-email','walkthrough'); await p.fill('#f-password','Demo2026!');
await p.click('button:has-text("دخول")'); await p.waitForTimeout(5000);
// cashier
await p.goto('https://eh-pos-system.pages.dev/#/cashier'); await p.waitForTimeout(3000);
const openShift = await p.$('button:has-text("فتح الوردية")');
console.log('shift modal open?', !!openShift);
if (openShift) { await p.fill('input[type=number]','500'); await openShift.click(); await p.waitForTimeout(3500); }
// add two products
const tiles = await p.$$('.tile'); await tiles[1].click(); await p.waitForTimeout(500); await tiles[3].click(); await p.waitForTimeout(800);
// uncheck autoprint
const chk = await p.$('input[type=checkbox]'); if (chk) { const on = await chk.isChecked(); if (on) await chk.uncheck(); console.log('autoprint unchecked'); }
await p.click('button:has-text("دفع")'); await p.waitForTimeout(1200);
console.log('modal inputs', (await p.$$('app-modal input[type=number]')).length);
await p.click('button:has-text("تأكيد وإصدار الفاتورة")'); await p.waitForTimeout(4000);
console.log('after confirm url', p.url());
console.log('buttons now', JSON.stringify(await btns()));
await p.screenshot({ path: '/tmp/rec/dry2-receipt.png' });
await ctx.close(); await b.close();
