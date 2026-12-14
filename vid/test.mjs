import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: {width:1280,height:720}, recordVideo: { dir: '/tmp/rec', size:{width:1280,height:720} } });
const p = await ctx.newPage();
await p.goto('https://eh-pos-system.pages.dev', { waitUntil: 'load' });
await p.waitForTimeout(4000);
await p.screenshot({ path: '/tmp/rec/shot1.png' });
await ctx.close(); await b.close();
console.log('done');
