import { chromium } from 'playwright';
import fs from 'fs';
const APP='https://eh-pos-system.pages.dev';
const RUN=process.argv[2];
const DUR={s1:15.44,s2:22.68,s3:12.56,s4:19.00,s5:20.00,s6:14.08,s7:16.36,s8:19.92};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const marks=[]; let t0=Date.now();
const mark=(name,kind)=>marks.push({name,kind,ms:Date.now()-t0});
const ar2en=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').replace(/٬/g,'');
async function seg(p,name,fn){
  const st=Date.now(); mark(name,'start');
  try{ await fn(); }catch(e){ console.log('SEGERR',name,e.message.slice(0,200)); }
  const target=(DUR[name]+1.0)*1000; const el=Date.now()-st;
  if(el<target) await sleep(target-el);
  mark(name,'end'); console.log('seg',name,'took',((Date.now()-st)/1000).toFixed(1));
}
const inject=async p=>{ await p.evaluate(()=>{
  if(window.__cur) return;
  const d=document.createElement('div');
  d.style.cssText='position:fixed;left:0;top:0;width:22px;height:22px;pointer-events:none;z-index:2147483647;transform:translate(-100px,-100px)';
  d.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2 L4 20 L9.2 15 L12.6 22 L15.6 20.5 L12.2 13.6 L19 13.6 Z" fill="#111" stroke="#fff" stroke-width="1.3"/></svg>';
  document.documentElement.appendChild(d); window.__cur=d;
  document.addEventListener('mousemove',e=>{d.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;},true);
  document.addEventListener('mousedown',e=>{
    const r=document.createElement('div');
    r.style.cssText=`position:fixed;left:${e.clientX-16}px;top:${e.clientY-16}px;width:32px;height:32px;border-radius:50%;border:2px solid #7c3aed;opacity:.85;z-index:2147483646;pointer-events:none;transition:opacity .25s`;
    document.documentElement.appendChild(r); setTimeout(()=>r.style.opacity='0',140); setTimeout(()=>r.remove(),480);
  },true);
}); };
const mv=async(p,x,y,steps=18)=>{ try{ await p.mouse.move(x,y,{steps}); }catch(e){} };
const ready=async(p,sel)=>{ try{ await p.waitForSelector(sel,{timeout:20000}); }catch(e){ console.log('ready timeout',sel); } await sleep(900); };

const ctx=await chromium.launchPersistentContext('/tmp/chrome-pos-profile',{channel:'chrome',headless:true,viewport:{width:1440,height:900},locale:'ar-EG',recordVideo:{dir:'/tmp/rec3',size:{width:1440,height:900}}});
const p=ctx.pages()[0]||await ctx.newPage();

if(RUN==='1'){
  await p.goto('file:///tmp/work/ahmed-portfolio/vid/title.html',{waitUntil:'load'}); await sleep(1200);
  await seg(p,'s1',async()=>{
    await sleep(6200);
    await p.goto(APP,{waitUntil:'load'}); await sleep(1400); await inject(p);
    await mv(p,1010,420); await sleep(700); await mv(p,900,470); await sleep(700); await mv(p,1010,520);
  });
  await seg(p,'s2',async()=>{
    await p.click('#f-email'); await sleep(300);
    await p.type('#f-email','walkthrough',{delay:95}); await sleep(400);
    await p.click('#f-password'); await sleep(250);
    await p.type('#f-password','Demo2026!',{delay:85}); await sleep(500);
    await mv(p,760,520); await sleep(250);
    await p.click('button:has-text("دخول")');
    await ready(p,'text=مبيعات اليوم');
    await mv(p,180,300,22); await sleep(900);
    await mv(p,560,300,22); await sleep(900);
    await mv(p,900,300,22); await sleep(900);
    await mv(p,740,520,22); await sleep(1200);
    await mv(p,140,600,22); await sleep(900);
  });
}
if(RUN==='2'){
  await p.goto(APP+'/#/cashier',{waitUntil:'load'});
  await ready(p,'button:has-text("فتح الوردية")'); await inject(p);
  await seg(p,'s3',async()=>{
    const inp=await p.$('input[type=number]');
    if(inp){ await inp.click(); await sleep(300); await p.keyboard.type('500',{delay:130}); }
    await sleep(700); await mv(p,900,430); await sleep(500);
    const btn=await p.$('button:has-text("فتح الوردية")'); if(btn) await btn.click();
    await sleep(1800); await mv(p,700,300); await sleep(600);
  });
}
if(RUN==='3'){
  await p.goto(APP+'/#/cashier',{waitUntil:'load'});
  await ready(p,'.tile'); await inject(p);
  let total=0;
  await seg(p,'s4',async()=>{
    const s=await p.$('input[placeholder*="الباركود"]');
    if(s){ await s.click(); await sleep(300); await p.keyboard.type('جبنة',{delay:110}); await sleep(1100); }
    const t=await p.$$('.tile'); if(t[0]){ await t[0].click(); await sleep(900); }
    await mv(p,300,400); await sleep(400);
    const t2=await p.$$('.tile'); if(t2[1]){ await t2[1].click(); await sleep(800); }
    if(t2[2]){ await t2[2].click(); await sleep(800); }
    const plus=await p.$('button:has-text("+")'); if(plus){ await plus.click(); await sleep(800); }
    const disc=await p.evaluateHandle(()=>{ const l=[...document.querySelectorAll('label')].find(x=>x.textContent.includes('خصم')); const f=l&&(l.closest('.field')||l.parentElement); return f?f.querySelector('input'):null; });
    const de=disc.asElement(); if(de){ await de.click(); await sleep(300); await de.fill('5'); await sleep(900); }
    await mv(p,220,470); await sleep(800);
  });
  await seg(p,'s5',async()=>{
    const pay=await p.$('button:has-text("دفع")'); if(pay) await pay.click();
    await p.waitForTimeout(1600);
    const tt=await p.$('.pay-total'); if(tt){ total=parseFloat(ar2en(await tt.innerText()).replace(/[^0-9.]/g,''))||0; }
    console.log('total',total);
    const ins=await p.$$('app-modal input[type=number]');
    if(ins.length>=3){
      const cash=Math.max(0,Math.round((total-24)*100)/100);
      await ins[0].click(); await ins[0].fill(String(cash)); await sleep(800);
      await ins[2].click(); await ins[2].fill('24'); await sleep(1000);
    }
    await mv(p,760,590); await sleep(500); await mv(p,470,580); await sleep(800);
    const ok=await p.$('button:has-text("تأكيد وإصدار الفاتورة")'); if(ok) await ok.click();
    await sleep(2600); await mv(p,700,300); await sleep(600);
  });
}
if(RUN==='4'){
  await p.goto(APP+'/#/sales',{waitUntil:'load'});
  await ready(p,'tbody tr'); await inject(p);
  await seg(p,'s6',async()=>{
    const row=await p.$('tbody tr'); if(row){ await row.click(); await sleep(2400); }
    await mv(p,1180,760); await sleep(900);
    const pr=await p.$('button:has-text("طباعة الإيصال")'); if(pr){ await pr.hover().catch(()=>{}); await sleep(1300); }
    const rt=await p.$('button:has-text("مرتجع")'); if(rt){ await rt.hover().catch(()=>{}); await sleep(1300); }
  });
}
if(RUN==='5'){
  await p.goto(APP+'/#/products',{waitUntil:'load'});
  await ready(p,'button:has-text("منتج جديد")'); await inject(p);
  await seg(p,'s7',async()=>{
    await mv(p,700,300,20); await sleep(1800);
    await p.goto(APP+'/#/stock'); await p.waitForTimeout(1800); await inject(p);
    const tab=await p.$('button:has-text("تنبيهات النقص")'); if(tab){ await tab.click(); await sleep(1700); }
    await mv(p,700,420); await sleep(900);
    await p.goto(APP+'/#/purchases'); await p.waitForTimeout(1700); await inject(p); await mv(p,700,350); await sleep(1500);
    await p.goto(APP+'/#/customers'); await p.waitForTimeout(1700); await inject(p); await mv(p,700,420); await sleep(1700);
  });
}
if(RUN==='6'){
  await p.goto(APP+'/#/reports',{waitUntil:'load'});
  await ready(p,'button:has-text("طباعة التقرير")'); await inject(p);
  await seg(p,'s8',async()=>{
    await mv(p,700,300,20); await sleep(1700);
    const tab=await p.$('button:has-text("المنتجات")'); if(tab){ await tab.click(); await sleep(1800); }
    await p.goto(APP+'/#/shifts'); await p.waitForTimeout(1900); await inject(p);
    const cl=await p.$('button:has-text("إغلاق الوردية")'); if(cl){ await cl.click(); await sleep(1700); }
    let expected='0';
    const modal=await p.$('app-modal');
    if(modal){ const txt=await p.$eval('app-modal',e=>e.innerText); const m=txt.match(/المتوقع في الدرج:\s*([٠-٩٫.,]+)/); if(m) expected=ar2en(m[1]).replace(/,/g,''); }
    console.log('expected',expected);
    const inp=await p.$('app-modal input[type=number]'); if(inp){ await inp.click(); await sleep(400); await inp.fill(expected); await sleep(900); }
    await mv(p,900,620); await sleep(500);
    const conf=await p.$('app-modal button:has-text("إغلاق الوردية")'); if(conf) await conf.click();
    await sleep(2400); await mv(p,700,450); await sleep(900);
  });
}
const vpath=await p.video().path();
mark('close','end');
await ctx.close();
fs.writeFileSync(`/tmp/rec3/marks-${RUN}.json`,JSON.stringify({marks,video:vpath,run:RUN},null,1));
console.log('DONE run',RUN,vpath);
