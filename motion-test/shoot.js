const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1280,height:720} });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await p.goto('file://'+process.cwd()+'/index.html');
  const info = await p.evaluate(()=>({gsap:gsap.version, dur:window.__tl.duration(), labels:Object.keys(window.__tl.labels)}));
  console.log(JSON.stringify(info));
  const times=[0.05,0.5,1.0,1.5,2.0,2.4];
  for (const t of times){ await p.evaluate(t=>window.__seek(t),t);
    const s = await p.evaluate(()=>({title:+getComputedStyle(document.querySelector('#title')).opacity, dot0:+getComputedStyle(document.querySelector('.dot')).opacity, fill:getComputedStyle(document.querySelector('#fill')).transform}));
    console.log(t, JSON.stringify(s));
    await p.screenshot({path:`frame_${String(t).replace('.','_')}.png`}); }
  console.log('errors:',JSON.stringify(errs));
  await b.close();
})();
