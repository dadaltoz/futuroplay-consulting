// Vite com várias páginas: cada .html gerado pelo gerar.mjs vira uma entrada do build
import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const paginas = Object.fromEntries(
  readdirSync(__dirname).filter((a) => a.endsWith(".html")).map((a) => [a.replace(".html", ""), resolve(__dirname, a)])
);

export default {
  // caminhos relativos: o site abre em qualquer pasta (prévia privada ou hospedagem da empresa)
  base: "./",
  build: { rollupOptions: { input: paginas }, assetsInlineLimit: 0 },
};
