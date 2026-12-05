import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
await p.goto('http://127.0.0.1:4310/',{waitUntil:'networkidle'});
const btns = await p.$$eval('button', els=>els.map(e=>({cls:e.className, label:e.getAttribute('aria-label'), text:e.innerText.trim()})));
console.log(JSON.stringify(btns));
await b.close();
