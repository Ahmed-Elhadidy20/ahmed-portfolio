import { chromium } from 'playwright';
import fs from 'fs';
const APP='https://eh-pos-system.pages.dev';
const RUN=process.argv[2];
const DUR={c1:9.24,c2:13.00,c3:11.52,c4:9.92,c5:10.36,c6:9.40,c7:7.36};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const marks=[]; const t0=Date.now();
const mark=(n,k)=>marks.push({name:n,kind:k,ms:Date.now()-t0});
async function seg(p,name,fn){
  const st=Date.now(); mark(name,'start');
  try{ await fn(); }catch(e){ console.log('SEGERR',name,e.message.slice(0,180)); }
  const target=(DUR[name]+1.0)*1000; const el=Date.now()-st;
  if(el<target) await sleep(target-el);
  mark(name,'end'); console.log('seg',name,((Date.now()-st)/1000).toFixed(1));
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
const mv=async(p,x,y,s=18)=>{ try{ await p.mouse.move(x,y,{steps:s}); }catch(e){} };
const ready=async(p,sel)=>{ try{ await p.waitForSelector(sel,{timeout:20000}); }catch(e){ console.log('ready timeout',sel); } await sleep(800); };

const ctx=await chromium.launchPersistentContext('/tmp/chrome-pos-profile',{channel:'chrome',headless:true,viewport:{width:1440,height:900},locale:'ar-EG',recordVideo:{dir:'/tmp/rec4',size:{width:1440,height:900}}});
const p=ctx.pages()[0]||await ctx.newPage();

if(RUN==='A'){
  await p.goto(APP+'/#/customers',{waitUntil:'load'});
  await ready(p,'button:has-text("عميل جديد")'); await inject(p);
  await seg(p,'c1',async()=>{
    await mv(p,180,150,20); await sleep(900);
    await mv(p,560,150,20); await sleep(900);
    await mv(p,930,150,20); await sleep(900);
    await mv(p,700,330,20); await sleep(1000);
    await mv(p,1200,330,20); await sleep(900);
    await mv(p,700,420,20); await sleep(800);
  });
  await seg(p,'c2',async()=>{
    const b=await p.$('button:has-text("عميل جديد")'); if(b) await b.click();
    await p.waitForTimeout(1500);
    await mv(p,800,300,20); await sleep(700);
    const nm=await p.$('app-modal input'); if(nm){ await nm.click(); await sleep(300); await p.keyboard.type('أحمد فتحي',{delay:110}); }
    await sleep(700);
    await mv(p,800,380,18); await sleep(800);
    await mv(p,800,470,18); await sleep(900);
    const cancel=await p.$('app-modal button:has-text("إلغاء")'); if(cancel) await cancel.click();
    await sleep(600);
  });
}
if(RUN==='B'){
  await p.goto(APP+'/#/cashier',{waitUntil:'load'});
  await ready(p,'.tile'); await inject(p);
  await seg(p,'c3',async()=>{
    const t=await p.$$('.tile'); if(t[1]){ await t[1].click(); await sleep(700); }
    if(t[4]){ await t[4].click(); await sleep(800); }
    await mv(p,150,600,18); await sleep(600);
    const pay=await p.$('button:has-text("دفع")'); if(pay) await pay.click();
    await p.waitForTimeout(1600);
    await mv(p,900,470,20); await sleep(900);
    const sel=await p.$('app-modal select'); if(sel){ await sel.selectOption({label:'محمد عبد الرحمن'}).catch(()=>{}); await sleep(900); }
  });
  await seg(p,'c4',async()=>{
    const modalOpen = !!(await p.$('app-modal'));
    if(!modalOpen){ const pay=await p.$('button:has-text("دفع")'); if(pay){ await pay.click(); await p.waitForTimeout(1400); const sel=await p.$('app-modal select'); if(sel) await sel.selectOption({label:'محمد عبد الرحمن'}).catch(()=>{}); await p.waitForTimeout(800); } }
    const ins=await p.$$('app-modal input[type=number]');
    if(ins.length>=4){
      const tot=await p.$('.pay-total'); const t=tot? (await tot.innerText()):'';
      const ar2en=x=>x.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.');
      const val=(ar2en(t).replace(/[^0-9.]/g,''))||'100';
      await ins[3].click(); await sleep(400);
      await ins[3].fill(val); await sleep(1300);
      await ins[0].fill('0'); await sleep(1000);
    }
    await mv(p,470,590,18); await sleep(800);
    await mv(p,760,700,18); await sleep(1000);
    const back=await p.$('app-modal button:has-text("رجوع")'); if(back) await back.click();
    await sleep(600);
  });
  await seg(p,'c5',async()=>{
    await p.goto(APP+'/#/customers'); await p.waitForTimeout(1800); await inject(p);
    const c=await p.$('button:has-text("تحصيل")'); if(c) await c.click();
    await p.waitForTimeout(1400);
    await mv(p,760,330,18); await sleep(800);
    const s=await p.$('app-modal select'); if(s){ await s.selectOption({label:'بطاقة / تحويل'}).catch(()=>{}); await sleep(900); }
    await mv(p,760,560,18); await sleep(800);
    const cancel=await p.$('app-modal button:has-text("إلغاء")'); if(cancel) await cancel.click();
    await sleep(600);
  });
  await seg(p,'c6',async()=>{
    const row=await p.$('tbody tr'); if(row){ await row.click(); await sleep(1600); }
    await mv(p,700,420,20); await sleep(1000);
    await mv(p,900,480,18); await sleep(900);
    const cl=await p.$('app-modal button:has-text("إغلاق")'); if(cl) await cl.click();
    await sleep(600);
  });
  await seg(p,'c7',async()=>{
    await p.goto(APP+'/#/reports'); await p.waitForTimeout(1800); await inject(p);
    const tab=await p.$('button:has-text("الذمم")'); if(tab){ await tab.click(); await sleep(1500); }
    await mv(p,700,320,20); await sleep(900);
    await mv(p,700,470,18); await sleep(800);
  });
}
const vpath=await p.video().path();
mark('close','end');
await ctx.close();
fs.writeFileSync(`/tmp/rec4/marks-${RUN}.json`,JSON.stringify({marks,video:vpath,run:RUN},null,1));
console.log('DONE run',RUN,vpath);
