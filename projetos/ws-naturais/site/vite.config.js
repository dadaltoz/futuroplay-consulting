// Várias páginas: as abas na raiz e as páginas geradas (produtos/, receitas/, noticias/) por ferramentas/paginas.py.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { cabecalho, rodape, trocarFotos } from './src/comum/partes.js';

const raiz = __dirname;
const entradas = {};
for (const pasta of ['', 'produtos', 'receitas', 'noticias']) {
  const dir = resolve(raiz, pasta);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir)) if (f.endsWith('.html')) entradas[(pasta ? pasta + '/' : '') + f.replace('.html', '')] = resolve(dir, f);
}

export default defineConfig({
  build: { rollupOptions: { input: entradas }, assetsInlineLimit: 0 },
  plugins: [{
    name: 'partes-do-site',
    transformIndexHtml(html) {
      return trocarFotos(html
        .replace(/<!--cabecalho:([\w-]+)-->/, (_, aba) => cabecalho(aba))
        .replace('<!--rodape-->', rodape())
        // pedaços gerados por ferramentas/paginas.py (fileira do Início etc.)
        .replace(/<!--parte:([\w-]+)-->/g, (_, nome) => readFileSync(resolve(raiz, 'src/partes', nome + '.html'), 'utf8')), raiz);
    },
  }],
});
