// يرندر القالب إطارًا إطارًا (seek حتمي) ثم يجمعه بـ ffmpeg:  node render.js [outDir]
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const out = process.argv[2] || 'frames'; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + process.cwd() + '/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const FPS = 30, dur = await p.evaluate(() => window.__DUR), n = Math.round(dur * FPS);
  for (let i = 0; i < n; i++) { await p.evaluate(t => window.__seek(t), i / FPS); await p.screenshot({ path: `${out}/${String(i).padStart(4, '0')}.png` }); }
  console.log('frames', n, 'dur', dur); await b.close();
})();
