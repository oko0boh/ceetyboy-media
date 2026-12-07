// node render.cjs frames.json outdir  -> outdir/f%05d.jpg
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const fs = require('fs');
(async () => {
  const frames = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const out = process.argv[3]; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('http://localhost:8765/compose.html'); await p.waitForFunction(() => window.ready);
  const t0 = Date.now();
  for (let i = 0; i < frames.length; i++) { await p.evaluate(f => window.frame(f), frames[i]); await p.screenshot({ path: `${out}/f${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 }); }
  console.log(`${frames.length} frames, ${((Date.now() - t0) / frames.length / 1000).toFixed(2)} s/frame`);
  await b.close();
})();
