// Abre cada site, rola com a roda do mouse (os sites com Lenis só respondem à roda) e tira 6 prints.
// Anota em "faltou" os endereços que o site pediu e a rede recusou: é a lista para liberar e tentar de novo.
// Uso: node rolar_e_fotografar.js lista.json pasta-saida   (lista = [{"id":"x","url":"https://..."}])
const { chromium } = require("playwright");
const fs = require("fs");
const [lista, saida] = process.argv.slice(2);
const sites = JSON.parse(fs.readFileSync(lista, "utf8"));
fs.mkdirSync(saida, { recursive: true });

(async () => {
  const navegador = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const resultado = [];
  for (const site of sites) {
    const pagina = await navegador.newPage({ viewport: { width: 1440, height: 900 }, userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36" });
    const item = { id: site.id, url: site.url, prints: [], erro: null, faltou: [] };
    const faltou = new Set(); pagina.on("requestfailed", (r) => { try { faltou.add(new URL(r.url()).host); } catch {} });
    try {
      await pagina.goto(site.url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await pagina.waitForTimeout(12000);                       // abertura e carregamento do 3D
      const alturaTotal = await pagina.evaluate(() => document.documentElement.scrollHeight);
      const passos = [0, 0.06, 0.14, 0.25, 0.4, 0.58];
      let feito = 0;
      for (const [i, fracao] of passos.entries()) {
        const alvo = Math.max(fracao * Math.max(alturaTotal, 6000), fracao * 6000);
        while (feito < alvo) { await pagina.mouse.wheel(0, 300); feito += 300; await pagina.waitForTimeout(60); }
        await pagina.waitForTimeout(2200);
        const arquivo = `${saida}/${site.id}-${i}.jpg`;
        await pagina.screenshot({ path: arquivo, type: "jpeg", quality: 70 });
        item.prints.push(arquivo);
      }
    } catch (e) { item.erro = e.message.split("\n")[0].slice(0, 160); }
    item.faltou = [...faltou];
    resultado.push(item);
    console.log(item.id, item.erro || "ok", "faltou:", item.faltou.join(","));
    await pagina.close();
  }
  fs.writeFileSync(`${saida}/resultado.json`, JSON.stringify(resultado, null, 1));
  await navegador.close();
})();
