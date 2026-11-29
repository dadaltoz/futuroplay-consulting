// Tira os prints de conferência do painel (dist/index.html) em cada estado. Precisa de Node + Playwright.
// Uso: node ferramentas/prints.js   → salva em referencia/prints/
const { chromium } = require("playwright"), path = require("path");
(async () => {
  const b = await chromium.launch(), erros = [];
  const pg = await b.newPage({ viewport: { width: 1586, height: 992 } });
  pg.on("pageerror", e => erros.push(e.message)); pg.on("console", m => { if (m.type() === "error") erros.push(m.text()); });
  const P = n => path.join(__dirname, "..", "referencia", "prints", n);
  await pg.goto("file://" + path.join(__dirname, "..", "dist", "index.html")); await pg.waitForTimeout(2500);
  await pg.screenshot({ path: P("01_painel_vivo.jpg"), quality: 85 });
  await pg.click("#micAtlas"); await pg.waitForTimeout(1300); await pg.screenshot({ path: P("02_microfone_todos_olham.jpg"), quality: 85 });
  await pg.click("#micAtlas"); await pg.waitForTimeout(900);
  await pg.fill("#pergunta", "quero uma arte para o post"); await pg.press("#pergunta", "Enter"); await pg.waitForTimeout(700);
  await pg.screenshot({ path: P("03_atlas_passa_tarefa_pixel.jpg"), quality: 85 });
  await pg.click("#report"); await pg.waitForTimeout(700); await pg.screenshot({ path: P("04_gaveta_agente.jpg"), quality: 85 });
  await pg.keyboard.press("Escape"); await pg.click("#btTime"); await pg.waitForTimeout(700); await pg.screenshot({ path: P("05_time_de_ia.jpg"), quality: 85 });
  await pg.keyboard.press("Escape"); await pg.keyboard.press("Control+k"); await pg.waitForTimeout(400); await pg.screenshot({ path: P("06_busca.jpg"), quality: 85 });
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(400);
  const fps = await pg.evaluate(() => new Promise(r => { let n = 0, t0 = performance.now(); (function q() { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(q); else r(n / 3); })(); }));
  console.log("prints ok · fps:", fps.toFixed(0), "· erros:", erros.length ? erros : "nenhum");
  await b.close();
})();
