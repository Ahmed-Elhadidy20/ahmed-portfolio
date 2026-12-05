import { chromium } from 'playwright';
const b = await chromium.launch();
const m = await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();
await m.goto('http://127.0.0.1:4310/',{waitUntil:'networkidle'});
for (const id of ['work','about','contact']){
  await m.locator('#'+id).scrollIntoViewIfNeeded(); await m.waitForTimeout(700);
  await m.screenshot({path:`/downloads/m-${id}.png`});
}
await b.close(); console.log('ok');
