const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1080,height:1920} });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&errs.push(m.text()));
  await p.goto('file://'+process.cwd()+'/index.html'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
  console.log('console errors:', JSON.stringify(errs));
  const fonts = await p.evaluate(()=>({serif:document.fonts.check('700 40px "Thmanyah Serif"'), tajarib: [...document.fonts].filter(f=>f.family.includes('Tajarib')).map(f=>f.status), standin:[...document.fonts].filter(f=>f.family.includes('Stand')).map(f=>f.status)}));
  console.log('fonts', JSON.stringify(fonts));
  // tween table
  const tw = await p.evaluate(()=>{ const out={}; __tl.getChildren(true,true,false).forEach(t=>{ const v=t.vars; const e=(v.ease&&v.ease.id)||v.ease||'crispIn'; const k=`${t.duration().toFixed(2)}s ${e}`; out[k]=(out[k]||0)+1; }); return out; });
  console.log('tweens (duration ease : count)', JSON.stringify(tw));
  // safe zone check at hold times
  const SZ={l:60,r:1020,t:250,b:1580};
  const checks=[[2.5,['#logo']],[5.5,['#h1','#h2','#cap1']],[7.2,['#card']],[10.3,['#stamp','#cap2']],[13.0,['#logo2','#contact','#cta','#num','#site']]];
  let bad=0;
  for (const [t,sels] of checks){ await p.evaluate(t=>__seek(t),t);
    for (const s of sels){ const r=await p.evaluate(s=>{const e=document.querySelector(s);let r=e.getBoundingClientRect();if(e.childElementCount===0&&e.textContent.trim()){const g=document.createRange();g.selectNodeContents(e);r=g.getBoundingClientRect();}else if(s==='#h2'){const g=document.createRange();g.selectNodeContents(e);r=g.getBoundingClientRect();}const cs=getComputedStyle(e);return {l:r.left,r:r.right,t:r.top,b:r.bottom,op:+cs.opacity,fs:parseFloat(cs.fontSize),ff:cs.fontFamily.split(',')[0]}},s);
      const ok = r.l>=SZ.l-1 && r.r<=SZ.r+1 && r.t>=SZ.t-1 && r.b<=SZ.b+1; if(!ok) bad++;
      console.log(`t=${t} ${s.padEnd(9)} x${Math.round(r.l)}-${Math.round(r.r)} y${Math.round(r.t)}-${Math.round(r.b)} op=${r.op.toFixed(2)} ${r.fs}px ${r.ff} ${ok?'OK':'OUT_OF_SAFE_ZONE'}`); } }
  console.log('safe-zone violations:', bad);
  for (const t of [0.3,1.5,4.4,5.5,8.3,9.0,10.3,13.0]) { await p.evaluate(t=>__seek(t),t); await p.screenshot({path:`/tmp/claude-0/s/219460703166/scratchpad/v_${t}.png`}); }
  await b.close();
})();
