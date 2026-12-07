const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const caps = {"fr1":"Ce sapin, tout Cotonou le filme.","fr3":"Il a même organisé le siège de Bembéréké.","en1":"All of Cotonou is filming this tree.","en3":"He even led the siege of Bembéréké."};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + __dirname + '/caponly-2364.html'); await p.waitForFunction(() => window.ready);
  for (const [k, c] of Object.entries(caps)) for (const bal of [false, true]) {
    await p.evaluate(f => window.frame(f), { cap: c, capBottom: 915, bal });
    const r = await p.evaluate(() => { const s = document.querySelector('#capt').getBoundingClientRect(); const lines = new Set([...document.querySelectorAll('#capt')].flatMap(e => [...e.getClientRects()].map(x => Math.round(x.top)))); return { x: s.x, y: s.y, w: s.width, h: s.height, text: document.querySelector('#capt').innerText }; });
    console.log(k, bal, JSON.stringify(r));
    await p.screenshot({ path: `${k}-${bal ? 'new' : 'old'}.png`, omitBackground: true });
  }
  await b.close();
})();
