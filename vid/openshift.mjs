import { chromium } from 'playwright';
const APP='https://eh-pos-system.pages.dev';
const ctx=await chromium.launchPersistentContext('/tmp/chrome-pos-profile',{channel:'chrome',headless:true,viewport:{width:1440,height:900},locale:'ar-EG'});
const p=ctx.pages()[0]||await ctx.newPage();
await p.goto(APP,{waitUntil:'load'}); await p.waitForTimeout(2500);
if (await p.$('#f-email')) {
  await p.fill('#f-email','walkthrough'); await p.fill('#f-password','Demo2026!');
  await p.click('button:has-text("دخول")'); await p.waitForTimeout(5000);
}
await p.goto(APP+'/#/cashier'); await p.waitForTimeout(3000);
const b=await p.$('button:has-text("فتح الوردية")');
if(b){ const i=await p.$('input[type=number]'); if(i){await i.fill('200');} await b.click(); await p.waitForTimeout(3000); console.log('shift opened'); }
else console.log('shift already open');
console.log('url',p.url());
await ctx.close();
