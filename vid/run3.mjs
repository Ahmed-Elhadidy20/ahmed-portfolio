import { chromium } from 'playwright';
import fs from 'fs';
const APP='https://eh-pos-system.pages.dev';
const DUR=9.92;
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
const ctx=await chromium.launchPersistentContext('/tmp/chrome-pos-profile',{channel:'chrome',headless:true,viewport:{width:1440,height:900},locale:'ar-EG',recordVideo:{dir:'/tmp/rec4',size:{width:1440,height:900}}});
const p=ctx.pages()[0]||await ctx.newPage();
await p.goto(APP+'/#/cashier',{waitUntil:'load'}); await p.waitForSelector('.tile',{timeout:20000}); await sleep(900); await inject(p);
const st=Date.now(); mark('c4','start');
const t=await p.$$('.tile'); if(t[1]){await t[1].click(); await sleep(500);} if(t[4]){await t[4].click(); await sleep(500);}
await p.click('button:has-text("دفع")'); await p.waitForTimeout(1200);
const sel=await p.$('app-modal select'); if(sel) await sel.selectOption({label:'محمد عبد الرحمن'}).catch(()=>{});
await p.waitForTimeout(900);
const ins=await p.$$('app-modal input[type=number]');
console.log('inputs',ins.length);
if(ins.length>=4){
  const box=await ins[3].boundingBox();
  if(box){ await p.mouse.click(box.x+box.width/2, box.y+box.height/2); await sleep(400); }
  await p.keyboard.press('Control+A'); await sleep(200);
  await p.keyboard.type('128',{delay:90}); await sleep(1000);
  const box0=await ins[0].boundingBox();
  if(box0){ await p.mouse.click(box0.x+box0.width/2, box0.y+box0.height/2); await sleep(300); }
  await p.keyboard.press('Control+A'); await sleep(150);
  await p.keyboard.type('0',{delay:90}); await sleep(1100);
}
await mv(p,470,590); await sleep(700);
await mv(p,760,700); await sleep(800);
const target=(DUR+1.0)*1000; const el=Date.now()-st; if(el<target) await sleep(target-el);
mark('c4','end');
const vpath=await p.video().path();
mark('close','end');
await ctx.close();
fs.writeFileSync('/tmp/rec4/marks-B2.json',JSON.stringify({marks,video:vpath,run:'B2'},null,1));
console.log('DONE c4',vpath);
