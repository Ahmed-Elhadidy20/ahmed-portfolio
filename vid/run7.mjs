import { chromium } from 'playwright';
import fs from 'fs';
const APP='https://eh-pos-system.pages.dev';
const DUR={n1:6.60,n2:15.16};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const marks=[]; const t0=Date.now();
const mark=(n,k)=>marks.push({name:n,kind:k,ms:Date.now()-t0});
const inject=async p=>{ await p.evaluate(()=>{
  if(window.__cur) return;
  const d=document.createElement('div');
  d.style.cssText='position:fixed;left:0;top:0;width:22px;height:22px;pointer-events:none;z-index:2147483647;transform:translate(-100px,-100px)';
  d.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2 L4 20 L9.2 15 L12.6 22 L15.6 20.5 L12.2 13.6 L19 13.6 Z" fill="#111" stroke="#fff" stroke-width="1.3"/></svg>';
  document.documentElement.appendChild(d); window.__cur=d;
  document.addEventListener('mousemove',e=>{d.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;},true);
  document.addEventListener('mousedown',e=>{const r=document.createElement('div');r.style.cssText=`position:fixed;left:${e.clientX-16}px;top:${e.clientY-16}px;width:32px;height:32px;border-radius:50%;border:2px solid #7c3aed;opacity:.85;z-index:2147483646;pointer-events:none;transition:opacity .25s`;document.documentElement.appendChild(r);setTimeout(()=>r.style.opacity='0',140);setTimeout(()=>r.remove(),480);},true);
}); };
const mv=async(p,x,y,s=18)=>{ try{ await p.mouse.move(x,y,{steps:s}); }catch(e){} };
async function seg(p,name,fn){
  const st=Date.now(); mark(name,'start');
  try{ await fn(); }catch(e){ console.log('SEGERR',name,e.message.slice(0,160)); }
  const target=(DUR[name]+1.0)*1000; const el=Date.now()-st;
  if(el<target) await sleep(target-el);
  mark(name,'end'); console.log('seg',name,((Date.now()-st)/1000).toFixed(2));
}
const typeName=async(p,sel,name,delay)=>{ for (const ch of name){ await p.keyboard.insertText(ch); await sleep(delay); } };
const ctx=await chromium.launchPersistentContext('/tmp/chrome-pos-profile',{channel:'chrome',headless:true,viewport:{width:1440,height:900},locale:'ar-EG',recordVideo:{dir:'/tmp/rec5',size:{width:1440,height:900}}});
const p=ctx.pages()[0]||await ctx.newPage();
await p.goto(APP,{waitUntil:'load'}); await p.waitForTimeout(3000);
if (await p.$('#f-email')) {
  await p.fill('#f-email','walkthrough'); await p.fill('#f-password','Demo2026!');
  await p.click('button:has-text("دخول")'); await p.waitForTimeout(6000);
  console.log('after login', p.url());
}
await p.goto(APP+'/#/cashier'); await p.waitForTimeout(3000);
if (!(await p.$('.tile'))) {
  const os=await p.$('button:has-text("فتح الوردية")');
  if (os) { const i=await p.$('input[type=number]'); if(i) await i.fill('200'); await os.click(); await p.waitForTimeout(3000); console.log('shift opened in-run'); }
}
await p.waitForSelector('.tile',{timeout:25000}); await p.waitForTimeout(800); await inject(p);
const t=await p.$$('.tile'); if(t[1]){await t[1].click(); await sleep(500);} if(t[4]){await t[4].click(); await sleep(600);}
await p.click('button:has-text("دفع")'); await p.waitForTimeout(1200);
const all=await p.$('button:has-text("الكل آجل")'); if(all){ await all.click(); await p.waitForTimeout(1200); }
await p.waitForTimeout(600);
const sel='input[placeholder*="لو مش موجود"]';
await seg(p,'n1',async()=>{
  await p.focus(sel); await sleep(500);
  await typeName(p,sel,'محمد عبد الرحمن',210);
  await sleep(400);
  console.log('n1 field=', await p.$eval(sel,e=>e.value));
  await sleep(1300);
  await mv(p,760,540,20); await sleep(800);
  await mv(p,700,600,18); await sleep(400);
});
await seg(p,'n2',async()=>{
  const f=await p.$(sel);
  if(f){ await f.click(); await sleep(250); await f.fill(''); await sleep(300); }
  await p.focus(sel); await sleep(200);
  await typeName(p,sel,'أحمد فتحي',330);
  await sleep(600);
  console.log('n2 field=', await p.$eval(sel,e=>e.value));
  await sleep(2200);
  await mv(p,700,600,20); await sleep(1400);
  await mv(p,860,640,18); await sleep(1400);
  await mv(p,700,690,18); await sleep(1400);
  await mv(p,760,560,18); await sleep(1000);
});
const vpath=await p.video().path();
mark('close','end');
await ctx.close();
fs.writeFileSync('/tmp/rec5/marks-N7.json',JSON.stringify({marks,video:vpath,run:'N7'},null,1));
console.log('DONE',vpath);
