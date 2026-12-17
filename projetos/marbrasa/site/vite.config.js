// Várias páginas (uma por aba). As marcações <!--cabecalho:aba:tom--> e <!--rodape-->
// são trocadas pelo HTML de src/comum/partes.js na hora do build.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { cabecalho, rodape } from './src/comum/partes.js';

const paginas = ['index', 'pedras', 'pedreiras', 'marmoraria', 'a-marbrasa', 'contato'];

export default defineConfig({
  build: {
    rollupOptions: { input: Object.fromEntries(paginas.map((p) => [p, resolve(__dirname, `${p}.html`)])) },
  },
  plugins: [{
    name: 'partes-do-site',
    transformIndexHtml(html) {
      return html
        .replace(/<!--cabecalho:([\w-]+):(\w+)-->/, (_, aba, tom) => cabecalho(aba, tom))
        .replace('<!--rodape-->', rodape());
    },
  }],
});
