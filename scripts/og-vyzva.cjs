// Náhľady zdieľaných výsledkov kvízov pre Facebook a správy: public/og/vyzva/<body>-<otázky>.jpg (1200 × 630), spoločné pre všetky obce.
// Spustenie: npx astro dev --port 4322, potom NODE_PATH=<priečinok s playwright> node scripts/og-vyzva.cjs [http://localhost:4322]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const von = path.join(__dirname, '../public/og/vyzva'); fs.mkdirSync(von, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 800 } });
  await p.goto(`${process.argv[2] ?? 'http://localhost:4322'}/kviz`); await p.waitForSelector('.kz[data-mapa="1"]', { timeout: 60000 });
  for (let n = 5; n <= 10; n++) for (let k = 0; k <= n; k++) {
    const d = await p.evaluate(([k, n]) => {
      const m = window.__hra.mapa, c = Object.assign(document.createElement('canvas'), { width: 1200, height: 630 }), x = c.getContext('2d'), F = '"Space Grotesk Variable"';
      m.nastav(() => false); if (k) m.rozsviet(k === n ? m.obce.n : Math.ceil((m.obce.n * k) / n), [18.7, 48.6]);
      const g = x.createRadialGradient(780, 380, 40, 640, 330, 800); g.addColorStop(0, '#1b3468'); g.addColorStop(0.5, '#0c1735'); g.addColorStop(1, '#060a14'); x.fillStyle = g; x.fillRect(0, 0, 1200, 630);
      x.drawImage(m.snimka(730, 460), 470, 95);
      const t = (s, px, y, v, w, f) => { x.font = `${w} ${v}px ${F}`; x.fillStyle = f; x.fillText(s, px, y); return x.measureText(s).width; };
      x.fillStyle = '#ff3b4e'; x.beginPath(); x.roundRect(56, 48, 50, 50, 12); x.fill(); x.textAlign = 'center'; t('#', 81, 86, 35, 700, '#0b0f18'); x.textAlign = 'left';
      let px = 122; for (const [s, f] of [['mesto', '#fff'], ['v', '#ff3b4e'], ['číslach', '#fff']]) px += t(s, px, 85, 34, 700, f);
      x.save(); x.shadowColor = '#ff9f2fcc'; x.shadowBlur = 60; const w = t(String(k), 48, 350, 220, 700, '#ffbd3d'); x.restore(); t(`z ${n}`, 62 + w, 350, 84, 700, '#fff');
      for (let i = 0; i < n; i++) { x.beginPath(); x.arc(70 + i * 38, 408, 12, 0, 7); if (i < k) { x.save(); x.shadowColor = '#ff9f2f'; x.shadowBlur = 18; x.fillStyle = '#ffbd3d'; x.fill(); x.restore(); } else { x.fillStyle = '#0c1428'; x.fill(); x.strokeStyle = '#4d638d'; x.lineWidth = 3; x.stroke(); } }
      t(k === n ? 'Kto to zopakuje?' : 'Kto dá viac?', 56, 568, 66, 700, '#fff');
      return c.toDataURL('image/jpeg', 0.86);
    }, [k, n]);
    fs.writeFileSync(path.join(von, `${k}-${n}.jpg`), Buffer.from(d.split(',')[1], 'base64'));
  }
  await b.close();
})();
