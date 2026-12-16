// Abre cada site, rola com a roda do mouse (sites com Lenis só respondem à roda) e tira 6 prints ao longo da rolagem.
// Uso: node rolar_e_fotografar.js lista.json pasta-saida   (lista.json = [{"id":"marca","url":"https://..."}])
// Para ver se um site de referência faz mesmo o que a busca diz, antes de citar na skill.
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
    const item = { id: site.id, url: site.url, prints: [], erro: null };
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
    resultado.push(item);
    console.log(item.id, item.erro || "ok");
    await pagina.close();
  }
  fs.writeFileSync(`${saida}/resultado.json`, JSON.stringify(resultado, null, 1));
  await navegador.close();
})();
