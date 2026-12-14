// =====================================================================
// A TORRE · peça-guia do site, inspirada no símbolo da Real Forte
// Feita em Three.js (3D de verdade). Se o 3D não carregar, ou se a pessoa
// pediu menos movimento, fica a torre de reserva em SVG que já está na página.
// O logo oficial NÃO é redesenhado: a torre é só a peça que acompanha a visita.
// =====================================================================

const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Testa se o navegador desenha WebGL
function temWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Cria a torre 3D dentro de um elemento.
 * Devolve { estado, parar } ou null quando fica a reserva em SVG.
 * estado.altura (0 a 1) levanta a peça; estado.inclinacao inclina na direção do movimento.
 */
export async function criarTorre(palco, { girar = true } = {}) {
  if (!palco || movimentoReduzido || !temWebGL()) return null;
  const { montarTorre3D } = await import("./torre3d.js");
  return montarTorre3D(palco, { girar });
}
