import { chromium } from 'playwright';
const shot = async (p, n) => { await p.screenshot({ path: `/tmp/rec/${n}.png` }); };
const texts = async (p) => (await p.$$eval('button, h1, h2, label, .field label', els => els.map(e=>e.innerText.trim()).filter(Boolean))).slice(0,40);
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: {width:1440,height:900}, locale:'ar-EG' });
const p = await ctx.newPage();
p.on('console', m => { if (m.type()==='error') console.log('CONSOLE', m.text().slice(0,120)); });
await p.goto('https://eh-pos-system.pages.dev', { waitUntil: 'load' });
await p.waitForTimeout(2500);
await p.fill('#f-email','walkthrough'); await p.fill('#f-password','Demo2026!');
await p.click('button:has-text("دخول")'); await p.waitForTimeout(5000);
console.log('1 home', p.url());
await p.goto('https://eh-pos-system.pages.dev/#/cashier'); await p.waitForTimeout(3000);
console.log('2 cashier buttons', JSON.stringify(await texts(p)));
const numIn = await p.$$('input[type=number]');
if (numIn.length) { await numIn[0].fill('500'); await p.click('button:has-text("فتح الوردية")'); await p.waitForTimeout(4000); }
console.log('3 after open shift', JSON.stringify((await texts(p)).slice(0,20)));
await shot(p,'dry-cashier');
const tiles = await p.$$('.tile');
console.log('tiles', tiles.length);
if (tiles.length) { await tiles[0].click(); await p.waitForTimeout(800); }
if (tiles.length>1) { await tiles[1].click(); await p.waitForTimeout(800); }
await shot(p,'dry-cart');
const payBtn = await p.$('button:has-text("دفع")');
console.log('payBtn', !!payBtn);
if (payBtn) { await payBtn.click(); await p.waitForTimeout(1500); await shot(p,'dry-pay'); console.log('pay modal', JSON.stringify(await texts(p))); }
await ctx.close(); await b.close();
