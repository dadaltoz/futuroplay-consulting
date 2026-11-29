/* =====================================================================
   CENÁRIO — o hub do Realfort Squad: um centro de operações aberto e compacto.
   - No meio, o Atlas numa mesa redonda. Em cima dela, um holograma com os setores da empresa
     escolhida (um módulo por setor: a cor é a saúde, a altura é a nota do check-up).
   - Em volta, as sete estações de coworking dos agentes: abertas, com uma mureta baixa curva
     atrás, mesa, cadeira e os objetos da função de cada um.
   - Em cima, no meio do anel, um cantinho para descansar (pufes e café).
   Nada de prédio, parede alta ou neon demais: o cenário serve aos robôs.
   A câmera fica no alto, com leve inclinação; todas as estações ficam de frente para ela.
   ===================================================================== */

const MESA_H = 0.62, ASSENTO_H = 0.4;
const HUB = {
  raio: 14.6,                                 // borda do piso
  atlas: { x: 0, z: 0.2, palco: 0.22 },
  // onde fica cada estação (x, z); todas olham para a câmera (+z)
  estacoes: { builder: [-6.0, -6.4], report: [6.0, -6.4], pixel: [-10.6, -0.2], sherlock: [10.6, -0.2], scout: [-6.6, 6.2], fix: [6.6, 6.2], data: [0, 7.6] },
  canto: { x: 0, z: -9.4 }                    // pufes e café
};
const POSTO = { w: 3.7, d: 2.9, piso: 0.1, mureta: 1.05 };

// Um grupo posicionado: converte o que é local para o mundo; "padraoLugar" vai junto em cada lugar criado
function contexto(g, phi, ox, oz, padraoLugar) {
  const mundo = (x, z) => [ox + x * Math.cos(phi) + z * Math.sin(phi), oz - x * Math.sin(phi) + z * Math.cos(phi)];
  const base = padraoLugar || {};
  return {
    g, phi, mundo,
    por(obj, x, y, z, rot) { obj.position.set(x, y, z); obj.rotation.y = rot || 0; g.add(obj); return obj; },
    lugar(id, x, z, rot, pose, extra) { const [wx, wz] = mundo(x, z); return novoLugar(base.camada || 'base', id, wx, wz, (rot || 0) + phi, pose, Object.assign({}, base, extra || {})); }
  };
}

const aArco = (a) => Math.PI - a;

const pelePlastica = () => casco(ESC.branco, 0.34);
const couro = (cor) => padrao(cor || ESC.couro, 0.48, 0, { });

/* ---------- Móveis (origem no chão, frente para +z; quem senta fica do lado -z da mesa) ---------- */
function cadeira(cor) {
  const g = new THREE.Group(), c = couro(cor), base = metal(ESC.grafite, 0.4);
  bloco(0.46, 0.08, 0.44, 0.035, c, 0, ASSENTO_H - 0.08, 0, g);
  const encosto = bloco(0.44, 0.46, 0.07, 0.03, c, 0, ASSENTO_H - 0.02, -0.21, g); encosto.rotation.x = -0.12;
  peca(GEO.cil12, base, 0, 0.07, 0, 0.028, ASSENTO_H - 0.15, 0.028, g);
  for (let k = 0; k < 5; k++) { const p = peca(GEO.caixa, base, 0, 0.05, 0, 0.03, 0.025, 0.24, g); p.rotation.y = k * Math.PI * 2 / 5; p.position.set(Math.sin(p.rotation.y) * 0.1, 0.05, Math.cos(p.rotation.y) * 0.1); }
  g.add(sombraNoChao(0.7, 0.7, 0.5));
  return g;
}
function mesaTrabalho(w, d, tampo) {
  const g = new THREE.Group(), lado = metal(ESC.grafite, 0.45);
  bloco(w, 0.04, d, 0.015, tampo || casco(0xf7f7f8, 0.3), 0, MESA_H - 0.04, 0, g);
  bloco(0.04, MESA_H - 0.04, d * 0.9, 0.012, lado, -(w / 2 - 0.06), 0, 0, g);
  bloco(0.04, MESA_H - 0.04, d * 0.9, 0.012, lado, w / 2 - 0.06, 0, 0, g);
  bloco(w - 0.16, 0.3, 0.02, 0.006, padrao(ESC.grafite, 0.5), 0, 0.24, d / 2 - 0.06, g);
  peca(GEO.caixa, luz(ESC.laranja, 2.2), 0, 0.235, d / 2 - 0.045, w - 0.2, 0.012, 0.006, g);   // filete aceso na frente
  g.add(sombraNoChao(w * 1.3, d * 1.6, 0.55));
  return g;
}
// Tela com imagem: o lado aceso olha para +z
function telaPlana(w, h, tex, brilho) {
  const m = new THREE.Mesh(GEO.plano, guardado('tela:' + tex.uuid + ':' + (brilho || 1), () => { const mt = new THREE.MeshBasicMaterial({ map: tex }); mt.color.multiplyScalar(brilho || 1); return mt; }));
  m.scale.set(w, h, 1); return m;
}
function monitor(w, h, tex) {
  const g = new THREE.Group(), preto = padrao(0x16181c, 0.35, 0.3);
  bloco(0.16, 0.012, 0.12, 0.005, metal(0xb8bec6), 0, 0, 0, g);
  peca(GEO.caixa, metal(0xb8bec6), 0, 0, -0.02, 0.03, 0.14, 0.02, g);
  bloco(w, h, 0.025, 0.008, preto, 0, 0.12, -0.02, g);
  const t = telaPlana(w - 0.025, h - 0.025, tex); t.position.set(0, 0.12 + h / 2, -0.036); t.rotation.y = Math.PI; g.add(t);   // a tela olha para quem senta (-z)
  return g;
}
function laptop(tex) {
  const g = new THREE.Group(), al = metal(0xc3c8cf, 0.3);
  bloco(0.34, 0.014, 0.23, 0.006, al, 0, 0, 0, g);
  const tampa = new THREE.Group(); tampa.position.set(0, 0.014, 0.11); tampa.rotation.x = 0.32; g.add(tampa);   // dobradiça do lado de longe de quem usa
  bloco(0.34, 0.22, 0.01, 0.006, al, 0, 0, 0, tampa);
  const t = telaPlana(0.31, 0.19, tex); t.position.set(0, 0.11, -0.006); t.rotation.y = Math.PI; tampa.add(t);
  return g;
}
function estante(w, h, d, s, cores) {
  const g = new THREE.Group(), madeira = padrao(0x2f3238, 0.5, 0.2), n = Math.max(2, Math.round(h / 0.42));
  bloco(0.03, h, d, 0.008, madeira, -w / 2, 0, 0, g); bloco(0.03, h, d, 0.008, madeira, w / 2, 0, 0, g);
  const paleta = cores || [0xd9d3c7, 0x2b2f36, 0xff7a1a, 0x8b929c, 0xf2f3f5, 0x3d556b];
  for (let i = 0; i <= n; i++) {
    const y = i * (h - 0.03) / n; bloco(w, 0.025, d, 0.006, madeira, 0, y, 0, g);
    if (i === n) break;
    let x = -w / 2 + 0.05;
    while (x < w / 2 - 0.08) {
      const r = s();
      if (r < 0.62) { const lw = 0.025 + s() * 0.03, lh = 0.2 + s() * 0.12; peca(GEO.caixa, padrao(paleta[Math.floor(s() * paleta.length)], 0.7), x + lw / 2, y + 0.025, 0, lw, lh, d * 0.8, g); x += lw + 0.004; }
      else if (r < 0.78) { peca(GEO.caixa, padrao(0xc49a6c, 0.8), x + 0.09, y + 0.025, 0, 0.17, 0.13, d * 0.75, g); x += 0.2; }
      else if (r < 0.9) { peca(torneado([[0, 0], [0.04, 0], [0.05, 0.08], [0.03, 0.14], [0, 0.14]], 18), casco(s() > 0.5 ? 0xffffff : 0x2b2f36), x + 0.05, y + 0.025, 0, 1, 1, 1, g); x += 0.12; }
      else x += 0.1 + s() * 0.1;
    }
  }
  return g;
}
// Planta de vaso: folhas compridas juntadas numa peça só
function planta(tam, s, vaso) {
  const g = new THREE.Group(); tam = tam || 1;
  const pv = vaso === 'escuro' ? padrao(0x2b2f36, 0.45) : casco(0xf4f2ee, 0.4);
  peca(torneado([[0, 0], [0.15, 0], [0.19, 0.04], [0.21, 0.36], [0.22, 0.38], [0.2, 0.39], [0, 0.39]], 32), pv, 0, 0, 0, tam, tam, tam, g);
  peca(GEO.cil, padrao(0x3a2a1e, 0.95), 0, 0.37 * tam, 0, 0.19 * tam, 0.01, 0.19 * tam, g);
  const folha = new THREE.PlaneGeometry(0.15, 0.7, 1, 8).translate(0, 0.35, 0), p = folha.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 0.7; p.setZ(i, p.getZ(i) + y * y * 0.32); }   // folha curva para fora
  folha.computeVertexNormals();
  const lista = [], n = 14 + Math.floor(s() * 6), mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < n; i++) {
    const inclina = 0.15 + s() * 0.75, gira = i * 2.39996 + s() * 0.3, k = (0.7 + s() * 0.5) * tam;
    e.set(inclina, gira, 0, 'YXZ'); q.setFromEuler(e);
    mtx.compose(new THREE.Vector3((s() - 0.5) * 0.06, 0.38 * tam, (s() - 0.5) * 0.06), q, new THREE.Vector3(k, k * (0.9 + s() * 0.5), k));
    lista.push(folha.clone().applyMatrix4(mtx));
  }
  const tom = [0xb9d99a, 0xa8cf86, 0xc9e2a6][Math.floor(s() * 3)];
  const mf = guardado('folha:' + tom, () => new THREE.MeshStandardMaterial({ map: texFolha(), color: tom, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.55 }));
  const folhas = new THREE.Mesh(juntarGeometrias(lista), mf); folhas.castShadow = true; folhas.receiveShadow = true; g.add(folhas);
  g.add(sombraNoChao(0.8 * tam, 0.8 * tam, 0.6));
  return g;
}
function sofa(w, cor) {
  const g = new THREE.Group(), tec = padrao(cor || ESC.tecido, 0.92), pe = metal(ESC.grafite);
  bloco(w, 0.18, 0.78, 0.05, tec, 0, 0.07, 0, g);
  const n = Math.max(2, Math.round(w / 0.7));
  for (let i = 0; i < n; i++) bloco((w - 0.36) / n - 0.02, 0.14, 0.6, 0.05, tec, -w / 2 + 0.18 + (i + 0.5) * (w - 0.36) / n, 0.24, 0.06, g);
  bloco(w, 0.44, 0.2, 0.07, tec, 0, 0.22, -0.29, g);
  bloco(0.18, 0.34, 0.78, 0.07, tec, -w / 2 + 0.09, 0.07, 0, g); bloco(0.18, 0.34, 0.78, 0.07, tec, w / 2 - 0.09, 0.07, 0, g);
  [-1, 1].forEach((k) => { const a = bloco(0.36, 0.32, 0.12, 0.06, padrao(ESC.couro, 0.85), k * (w / 2 - 0.42), 0.36, -0.14, g); a.rotation.x = -0.25; a.rotation.z = k * 0.12; });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => peca(GEO.cil12, pe, a * (w / 2 - 0.08), 0, b * 0.3, 0.02, 0.07, 0.02, g));
  g.add(sombraNoChao(w * 1.25, 1.3, 0.65));
  return g;
}
function mesaRedonda(r, h, tampo) {
  const g = new THREE.Group();
  peca(GEO.cil, tampo || casco(0xf7f7f8, 0.25), 0, h - 0.035, 0, r, 0.035, r, g);
  peca(GEO.cil, metal(ESC.grafite), 0, 0.02, 0, 0.035, h - 0.05, 0.035, g);
  peca(GEO.cil, metal(ESC.grafite), 0, 0, 0, r * 0.45, 0.02, r * 0.45, g);
  g.add(sombraNoChao(r * 2.4, r * 2.4, 0.5));
  return g;
}
// Quadro ou tela de parede: a imagem olha para +z
function quadro(w, h, tex, aceso) {
  const g = new THREE.Group();
  bloco(w + 0.06, h + 0.06, 0.04, 0.012, padrao(aceso ? 0x111317 : 0x2b2f36, 0.35, 0.2), 0, -0.03, 0, g);
  const t = telaPlana(w, h, tex, aceso ? 1.08 : 1); t.position.set(0, h / 2, 0.045); g.add(t);
  return g;
}
const caixaPapelao = (w, h, d, g, x, y, z) => { const c = peca(GEO.caixa, padrao(0xc39a66, 0.85), x, y, z, w, h, d, g); peca(GEO.caixa, padrao(0xd8c39a, 0.7), x, y + h - 0.002, z, w * 0.18, 0.004, d * 1.002, g); return c; };
// Peça de holograma (soma luz, não grava profundidade, não faz sombra)
function placaHolo(w, h, tex, cor, opacidade) {
  const m = new THREE.Mesh(GEO.plano, holo(cor || 0x9fe0ff, opacidade == null ? 0.85 : opacidade, tex));
  m.scale.set(w, h, 1); m.castShadow = false; m.receiveShadow = false; m.userData.vivo = true; m.renderOrder = 5;
  return m;
}

// Tubo reto passando por pontos (filete de luz em volta de vãos)
function tuboReto(pontos, raio) {
  const lista = [];
  for (let i = 0; i < pontos.length - 1; i++) {
    const a = new THREE.Vector3(...pontos[i]), b = new THREE.Vector3(...pontos[i + 1]), d = b.clone().sub(a), L = d.length();
    const g = new THREE.CylinderGeometry(raio, raio, L + raio * 1.2, 8, 1, true);
    g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)));
    lista.push(g);
  }
  return juntarGeometrias(lista);
}

// Árvore de vaso com copa de bolas (o jeito de desenho)
function arvoreRedonda(s) {
  const g = new THREE.Group();
  peca(torneado([[0, 0], [0.45, 0], [0.55, 0.08], [0.58, 0.6], [0.5, 0.64], [0, 0.64]], 32), casco(0xffffff, 0.45), 0, 0, 0, 1, 1, 1, g);
  peca(GEO.cil12, padrao(0x8a5a3a, 0.8), 0, 0.6, 0, 0.08, 1.4, 0.08, g);
  const verde = [0x7cc35a, 0x69b04a, 0x8fd06a];
  for (let k = 0; k < 6; k++) { const r = 0.55 + s() * 0.35; peca(GEO.esfera, padrao(verde[k % 3], 0.85), (s() - 0.5) * 0.9, 2.1 + s() * 0.8, (s() - 0.5) * 0.9, r, r * 0.92, r, g); }
  g.add(sombraNoChao(2.2, 2.2, 0.55));
  return g;
}

// Placa de desenho animado: pílula colorida com o nome em branco
function texPlacaFofa(nome, cor, sub) {
  return texGuardada(['fofa', nome, cor, sub].join('|'), () => textura(tela(768, 256, (q, W, H) => {
    q.clearRect(0, 0, W, H);
    q.fillStyle = 'rgba(0,0,0,.25)'; retanguloRedondo(q, 14, 22, W - 28, H - 34, (H - 34) / 2); q.fill();
    q.fillStyle = cor; retanguloRedondo(q, 8, 8, W - 28, H - 34, (H - 34) / 2); q.fill();
    q.fillStyle = 'rgba(255,255,255,.28)'; retanguloRedondo(q, 30, 18, W - 72, (H - 34) * 0.36, 30); q.fill();
    q.fillStyle = '#ffffff'; q.textAlign = 'center'; q.textBaseline = 'middle';
    let tam = sub ? 86 : 104; q.font = `900 ${tam}px ${FONTE}`; while (q.measureText(nome).width > W - 120 && tam > 30) { tam *= 0.93; q.font = `900 ${tam}px ${FONTE}`; }
    q.save(); q.shadowColor = 'rgba(0,0,0,.25)'; q.shadowOffsetY = 4; q.fillText(nome, W / 2 - 10, sub ? H * 0.38 : H * 0.44); q.restore();
    if (sub) { let t2 = 40; q.font = `700 ${t2}px ${FONTE}`; while (q.measureText(sub).width > W - 140 && t2 > 16) { t2 *= 0.93; q.font = `700 ${t2}px ${FONTE}`; } q.fillStyle = 'rgba(255,255,255,.92)'; q.fillText(sub, W / 2 - 10, H * 0.68); }
  })));
}
function placaFofa(nome, cor, sub, w) {
  const m = new THREE.Mesh(GEO.plano, guardado('pf:' + nome + cor + sub, () => { const mt = new THREE.MeshBasicMaterial({ map: texPlacaFofa(nome, cor, sub), transparent: true }); mt.color.multiplyScalar(1.12); return mt; }));
  m.scale.set(w, w / 3, 1); return m;
}
function texListras(a, b) {
  return texGuardada('listras' + a + b, () => { const t = textura(tela(256, 64, (q, W, H) => { q.fillStyle = a; q.fillRect(0, 0, W, H); q.fillStyle = b; for (let x = -H; x < W + H; x += 48) { q.beginPath(); q.moveTo(x, H); q.lineTo(x + 24, H); q.lineTo(x + 24 + H, 0); q.lineTo(x + H, 0); q.fill(); } })); t.wrapS = THREE.RepeatWrapping; t.repeat.set(4, 1); return t; });
}

function materialDeParede(tipo) {
  if (tipo === 'madeira') return guardado('pm:madeira', () => new THREE.MeshStandardMaterial({ map: texMadeira('media'), roughness: 0.6 }));
  if (tipo === 'escura') return guardado('pm:escura', () => new THREE.MeshStandardMaterial({ map: texMadeira('escura'), roughness: 0.6 }));
  if (tipo === 'clara') return guardado('pm:clara', () => padrao(0xf6efe4, 0.9));
  if (tipo === 'grafite') return guardado('pm:grafite', () => padrao(0x454b56, 0.85));
  if (tipo === 'azul') return guardado('pm:azul', () => padrao(0x2f5573, 0.85));
  if (tipo === 'marmore') return guardado('pm:marmore', () => new THREE.MeshStandardMaterial({ map: texMarmore(), roughness: 0.35 }));
  if (tipo === 'laranja') return guardado('pm:laranja', () => padrao(0xf39a52, 0.85));
  return guardado('pm:branca', () => padrao(0xfbf7f1, 0.9));
}

/* ---------- O salão: chão, andares em degrau, rampas, escadas, janelões e o céu ---------- */
const NICHOS = {
  builder: { fundo: 0xf6a531, lateral: 0xffe1b0, piso: 'madeira', quadro: ['planta', '#9fd0ff'], holo: 'planta', tapete: 0xffc94d },
  report: { fundo: 0x4a7be0, lateral: 0xd8e4fb, piso: 'madeira', quadro: ['documento', '#3d8bff'], holo: 'documento', tapete: 0x8fb4ff },
  sherlock: { fundo: 0x7a4fb3, lateral: 0xe4d8f3, piso: 'escura', quadro: ['quadro', '#8e5bd6'], holo: 'rede', tapete: 0xb98cff },
  fix: { fundo: 0x2fae6a, lateral: 0xd2f0de, piso: 'madeira', quadro: ['ferramentas', '#34c46a'], holo: 'codigo', tapete: 0x7fdca6 },
  scout: { fundo: 0x18a99b, lateral: 0xd0efeb, piso: 'madeira', quadro: ['mapa', '#22d3c0'], holo: 'radar', tapete: 0x6fe0d2 },
  data: { fundo: 0x24466f, lateral: 0xd4e2f1, piso: 'escura', quadro: ['barras', '#22d3ee'], holo: 'linhas', tapete: 0x58c8ff },
  pixel: { fundo: 0xe8559f, lateral: 0xfbd9ea, piso: 'madeira', quadro: ['moodboard', '#e0459b'], holo: 'onda', tapete: 0xffa6d0 }
};
// Ordem da fileira (da esquerda para a direita, como na foto)
const ORDEM_NICHOS = ['builder', 'report', 'sherlock', 'fix', 'data', 'scout', 'pixel'];
function texPlacaNicho(nome, sub, cor) {
  return texGuardada(['nicho', nome, sub, cor].join('|'), () => textura(tela(768, 200, (q, W, H) => {
    q.clearRect(0, 0, W, H);
    q.fillStyle = 'rgba(0,0,0,.28)'; retanguloRedondo(q, 10, 18, W - 20, H - 24, 34); q.fill();
    const g = q.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a3046'); g.addColorStop(1, '#241d2e'); q.fillStyle = g; retanguloRedondo(q, 6, 6, W - 20, H - 26, 34); q.fill();
    q.strokeStyle = 'rgba(255,170,110,.65)'; q.lineWidth = 4; retanguloRedondo(q, 6, 6, W - 20, H - 26, 34); q.stroke();
    q.fillStyle = cor; q.beginPath(); q.arc(84, (H - 20) / 2 + 6, 50, 0, 7); q.fill();
    q.fillStyle = '#fff'; q.font = `900 56px ${FONTE}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(nome[0], 84, (H - 20) / 2 + 9);
    q.textAlign = 'left'; q.fillStyle = '#ffffff'; let tam = 60; q.font = `800 ${tam}px ${FONTE}`; while (q.measureText(nome).width > W - 200 && tam > 24) { tam *= 0.93; q.font = `800 ${tam}px ${FONTE}`; } q.fillText(nome, 156, 70);
    q.fillStyle = '#ffc9a0'; let t2 = 32; q.font = `600 ${t2}px ${FONTE}`; while (q.measureText(sub).width > W - 200 && t2 > 14) { t2 *= 0.93; q.font = `600 ${t2}px ${FONTE}`; } q.fillText(sub, 158, 128);
  })));
}
// Letreiro de neon com o nome do agente (parede do fundo da mini sala)
function texNeon(nome, cor) {
  return texGuardada('neon:' + nome, () => textura(tela(512, 160, (q, W, H) => {
    q.clearRect(0, 0, W, H); q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `italic 800 96px ${FONTE}`;
    q.shadowColor = cor; q.shadowBlur = 28; q.fillStyle = cor; q.fillText(nome, W / 2, H / 2 + 6);
    q.shadowBlur = 8; q.fillStyle = '#ffffff'; q.fillText(nome, W / 2, H / 2 + 6);
  })));
}
// Coisinhas de mesa: caneca, porta-lápis, bloquinhos coloridos e caderno
function detalhesDeMesa(g, x, y, z, cor, s) {
  peca(torneado([[0, 0], [0.04, 0], [0.045, 0.09], [0, 0.09]], 18), casco(cor, 0.35), x + 0.48, y, z - 0.05, 1, 1, 1, g);
  const pc = new THREE.Group(); pc.position.set(x - 0.48, y, z - 0.08); g.add(pc);
  peca(GEO.cil, casco(0xffffff, 0.4), 0, 0, 0, 0.04, 0.09, 0.04, pc);
  [0xff7a1a, 0x22b8e6, 0xffd23f].forEach((c, k) => { const l = peca(GEO.cil12, padrao(c, 0.5), Math.cos(k * 2) * 0.015, 0.05, Math.sin(k * 2) * 0.015, 0.005, 0.12, 0.005, pc); l.rotation.set(Math.cos(k) * 0.2, 0, Math.sin(k) * 0.2); });
  [0xffe066, 0x9ee6b4, 0xffb38a].forEach((c, k) => { const n = peca(GEO.caixa, padrao(c, 0.8), x - 0.25 + k * 0.08, y, z + 0.2 - k * 0.02, 0.07, 0.005 + k * 0.002, 0.07, g); n.rotation.y = (s() - 0.5) * 0.6; });
  const cad = bloco(0.2, 0.02, 0.26, 0.008, padrao(cor, 0.6), x + 0.2, y, z - 0.18, g); cad.rotation.y = 0.3;
}
// Aparador baixo colorido encostado no fundo (com portinhas e coisas em cima)
function aparador(w, cor, s) {
  const g = new THREE.Group();
  bloco(w, 0.62, 0.42, 0.06, casco(0xfffaf3, 0.4), 0, 0.04, 0, g);
  const n = Math.max(2, Math.round(w / 0.55)); for (let k = 0; k < n; k++) { bloco(w / n - 0.05, 0.5, 0.02, 0.02, casco(k % 2 ? cor : 0xfff1dc, 0.45), -w / 2 + (k + 0.5) * w / n, 0.1, 0.215, g); peca(GEO.esfera, metal(0xd3d8de), -w / 2 + (k + 0.5) * w / n + w / n * 0.3, 0.35, 0.235, 0.015, 0.015, 0.015, g); }
  [-0.3, 0.1].forEach((x, k) => { const p = planta(0.35, s); p.position.set(x * w, 0.66, 0); g.add(p); });
  [0x4a7be0, 0xffd23f, 0xe8559f, 0x34c46a].forEach((c, k) => peca(GEO.caixa, padrao(c, 0.7), w * 0.3 + k * 0.035, 0.66, 0, 0.03, 0.2 + (k % 2) * 0.04, 0.16, g));
  g.add(sombraNoChao(w * 1.2, 0.9, 0.45));
  return g;
}
// Emblema 3D em cima de cada mini sala: dá para reconhecer o agente de longe
function emblemaDoAgente(id, g, x, y, z, a, s) {
  const T = THREE, e = new T.Group(); e.position.set(x, y, z); g.add(e); e.userData.vivo = true;
  const cor = casco(a.cor, 0.38), branco = casco(0xffffff, 0.35), escuro = casco(0x2b2f36, 0.4);
  peca(GEO.cil, branco, 0, 0, 0, 0.32, 0.08, 0.32, e);
  const topo = new T.Group(); topo.position.y = 0.1; e.add(topo);
  if (id === 'builder') { peca(new T.SphereGeometry(0.3, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), cor, 0, 0.02, 0, 1, 0.85, 1, topo); peca(GEO.cil, cor, 0, 0, 0.05, 0.4, 0.03, 0.36, topo); peca(GEO.caixa, casco(0xffd56a, 0.4), 0, 0.02, 0, 0.06, 0.26, 0.58, topo); }
  else if (id === 'report') { [0, 1, 2].forEach((k) => bloco(0.42, 0.06, 0.32, 0.015, k % 2 ? branco : cor, 0, k * 0.06, 0, topo).rotation.y = k * 0.15); const av = new T.Mesh(new T.ConeGeometry(0.1, 0.32, 3).rotateZ(-Math.PI / 2), branco); av.position.set(0, 0.42, 0); topo.add(av); }
  else if (id === 'sherlock') { const l = new T.Group(); l.position.y = 0.35; l.rotation.z = 0.5; topo.add(l); peca(new T.TorusGeometry(0.2, 0.045, 10, 36), casco(0xc8a052, 0.3), 0, 0, 0, 1, 1, 1, l); const lente = new T.Mesh(new T.CircleGeometry(0.19, 32), holo(0x9fe8ff, 0.5)); l.add(lente); peca(GEO.cil, escuro, 0, -0.42, 0, 0.04, 0.24, 0.04, l); }
  else if (id === 'fix') { const ge = new T.Shape(); for (let k = 0; k < 20; k++) { const ang = k / 20 * Math.PI * 2, r = k % 2 ? 0.22 : 0.3; if (k) ge.lineTo(Math.cos(ang) * r, Math.sin(ang) * r); else ge.moveTo(Math.cos(ang) * r, Math.sin(ang) * r); } const furo = new T.Path(); furo.absarc(0, 0, 0.09, 0, Math.PI * 2, true); ge.holes.push(furo); const eng = peca(new T.ExtrudeGeometry(ge, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }), cor, 0, 0.36, -0.04, 1, 1, 1, topo); CAMPO.animados.push((t) => { eng.rotation.z = t * 0.9; }); }
  else if (id === 'data') { [[0.14, 0.22], [0.32, 0.38], [0.5, 0.58]].forEach(([h], k) => bloco(0.12, h, 0.12, 0.03, k === 2 ? casco(0xff7a1a, 0.4) : cor, -0.16 + k * 0.16, 0, 0, topo)); }
  else if (id === 'scout') { peca(GEO.cil12, escuro, 0, 0, 0, 0.03, 0.3, 0.03, topo); const pr = peca(new T.SphereGeometry(0.28, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.6), guardado('pratoS', () => { const m = casco(0xffffff, 0.35).clone(); m.side = T.DoubleSide; return m; }), 0, 0.42, 0, 1, 1, 1, topo); pr.rotation.x = Math.PI - 0.7; peca(GEO.esfera, cor, 0, 0.36, 0.05, 0.06, 0.06, 0.06, topo); CAMPO.animados.push((t) => { topo.rotation.y = t * 0.7; }); }
  else if (id === 'pixel') { const pal = peca(GEO.cil, casco(0xf1c98e, 0.5), 0, 0.02, 0, 0.32, 0.04, 0.24, topo); pal.rotation.x = -0.25; [0xff4f7a, 0xffd23f, 0x22b8e6, 0x34c46a, 0x8e5bd6].forEach((c, k) => peca(GEO.esfera, padrao(c, 0.5), Math.cos(k * 1.2) * 0.18, 0.09, Math.sin(k * 1.2) * 0.12, 0.05, 0.03, 0.05, topo)); const pin = peca(GEO.cil12, casco(0xffd23f, 0.4), 0.12, 0.3, 0, 0.025, 0.5, 0.025, topo); pin.rotation.z = -0.6; }
  CAMPO.animados.push((t) => { e.position.y = y + Math.sin(t * 1.6 + x) * 0.04; });
}
/* ---------- O piso do hub: grafite polido, borda com luz suave, caminhos finos até cada estação ---------- */
function montarHub(cena) {
  const T = THREE, g = new T.Group(); cena.add(g); const R = HUB.raio, s = sorteio(3);
  const piso = new T.Mesh(new T.CircleGeometry(R, 160).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: 0x2b2a30, roughness: 0.3, metalness: 0.1, envMapIntensity: 0.8 }));
  piso.receiveShadow = true; g.add(piso);
  // anéis de placas mais claras (dão o desenho do piso sem poluir)
  [[3.2, 3.32], [5.4, 5.48], [12.6, 12.68]].forEach(([a, b]) => { const m = new T.Mesh(new T.RingGeometry(a, b, 160).rotateX(-Math.PI / 2), padrao(0x46454c, 0.5)); m.position.y = 0.004; m.receiveShadow = true; g.add(m); });
  // borda: mureta baixa com filete de luz branca-quente
  peca(anelSetor(R, R + 0.45, 0, Math.PI * 2, 0.16, 160), casco(0xe9e6e1, 0.35), 0, 0, 0, 1, 1, 1, g);
  peca(arcoDeitado(R + 0.01, 0.02, 0, Math.PI * 2, 200), luz(0xffd9b0, 1.8), 0, 0.12, 0, 1, 1, 1, g);
  // fora do hub: um chão escuro que some na penumbra
  const fora = new T.Mesh(new T.RingGeometry(R + 0.45, 90, 96).rotateX(-Math.PI / 2), padrao(0x222226, 0.8)); fora.position.y = -0.01; g.add(fora);
  // caminhos finos (laranja suave) do centro até a frente de cada estação
  const lin = luz(0xff8a3a, 1.25);
  Object.values(HUB.estacoes).forEach(([x, z]) => {
    const a = Math.atan2(x, z), p0 = [Math.sin(a) * 3.3, Math.cos(a) * 3.3], p2 = [x + Math.sign(x || 1) * 0.0, z + POSTO.d / 2 + 0.55];
    const meio = [(p0[0] + p2[0]) / 2 + (p2[1] - p0[1]) * 0.15, (p0[1] + p2[1]) / 2 - (p2[0] - p0[0]) * 0.15];
    const curva = new T.QuadraticBezierCurve3(new T.Vector3(p0[0], 0.012, p0[1]), new T.Vector3(meio[0], 0.012, meio[1]), new T.Vector3(p2[0], 0.012, p2[1]));
    const m = new T.Mesh(new T.TubeGeometry(curva, 40, 0.025, 4, false), lin); m.scale.y = 0.3; g.add(m);
  });
  // plantas grandes na borda, entre as estações, e postinhos de luz
  [[-12.2, -5.5], [12.2, -5.5], [-11.5, 5.8], [11.5, 5.8], [-3.2, 11.6], [3.2, 11.6], [-3.6, -11.6], [3.6, -11.6]].forEach(([x, z], k) => { const p = planta(k < 4 ? 1.8 : 1.4, s, 'escuro'); p.position.set(x, 0, z); g.add(p); navCirculo('base', x, z, 0.55); });
  return g;
}
// Postinho de luz baixo (os das fotos, na frente das estações)
function postinho(g, x, z) {
  peca(GEO.cil, casco(0xe9e6e1, 0.35), x, 0, z, 0.07, 0.42, 0.07, g);
  peca(GEO.cil, luz(0xffe1bd, 2.4), x, 0.42, z, 0.06, 0.05, 0.06, g);
}

/* ---------- Atlas: mesa redonda com o holograma dos setores, cadeira, painéis de vidro dos lados ---------- */
function montarAtlas(cena) {
  const T = THREE, A = HUB.atlas, g = new T.Group(); g.position.set(A.x, 0, A.z); cena.add(g); const hp = A.palco, s = sorteio(41);
  peca(GEO.cil, casco(0x48474d, 0.35), 0, 0, 0, 2.6, hp, 2.6, g);
  peca(arcoDeitado(2.6, 0.022, 0, Math.PI * 2, 160), luz(ESC.laranja, 2.2), 0, hp - 0.03, 0, 1, 1, 1, g);
  peca(new T.RingGeometry(2.25, 2.3, 120).rotateX(-Math.PI / 2), padrao(0x6a6970, 0.5), 0, hp + 0.004, 0, 1, 1, 1, g);
  // mesa redonda (o holograma fica em cima)
  const mesa = new T.Group(); mesa.position.set(0, hp, 0.55); g.add(mesa);
  peca(torneado([[0, 0], [0.75, 0], [0.82, 0.05], [0.7, 0.12], [0.55, 0.55], [1.0, 0.62], [1.02, 0.68], [0, 0.68]], 48), casco(0xf2efea, 0.3), 0, 0, 0, 1, 1, 1, mesa);
  peca(GEO.cil, padrao(0x1d1d22, 0.2, 0.3), 0, 0.68, 0, 0.92, 0.012, 0.92, mesa);
  peca(arcoDeitado(0.97, 0.012, 0, Math.PI * 2, 120), luz(ESC.laranja, 2.6), 0, 0.68, 0, 1, 1, 1, mesa);
  const raios = new T.Mesh(new T.CylinderGeometry(0.88, 0.88, 0.9, 48, 1, true), holo(0x7fd8ff, 0.07)); raios.position.y = 1.15; raios.userData.vivo = true; mesa.add(raios);
  CAMPO.mesaHolo = { g: mesa, y: 0.7 };
  // cadeira do Atlas atrás da mesa (ele fica de frente para você)
  const cad = cadeira(0x2b2f36); cad.position.set(0, hp, -0.75); g.add(cad);
  CAMPO.lugarAtlas = novoLugar('base', 'atlas', A.x, A.z - 0.75, 0, 'sentar', { dono: 'atlas', y: hp });
  navCirculo('base', A.x, A.z + 0.55, 1.1); navCirculo('base', A.x, A.z - 0.75, 0.45);
  // dois painéis de vidro flutuando dos lados (a lista do time de um lado, o globo do outro)
  const telaTime = criarTelaDoTime();
  const pd = placaHolo(1.25, 0.78, telaTime.tex, 0xd8efff, 0.92); pd.position.set(1.85, hp + 1.45, -0.55); pd.rotation.y = -0.5; g.add(pd);
  const globo = new T.Group(); globo.position.set(-1.85, hp + 1.45, -0.5); g.add(globo); globo.userData.vivo = true;
  const linhas = [];
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI; for (let k = 0; k < 40; k++) { const b0 = k / 40 * Math.PI * 2, b1 = (k + 1) / 40 * Math.PI * 2; linhas.push(Math.cos(b0) * Math.cos(a) * 0.36, Math.sin(b0) * 0.36, Math.cos(b0) * Math.sin(a) * 0.36, Math.cos(b1) * Math.cos(a) * 0.36, Math.sin(b1) * 0.36, Math.cos(b1) * Math.sin(a) * 0.36); } }
  for (let j = 1; j < 6; j++) { const yy = Math.cos(j / 6 * Math.PI) * 0.36, r = Math.sin(j / 6 * Math.PI) * 0.36; for (let k = 0; k < 40; k++) { const b0 = k / 40 * Math.PI * 2, b1 = (k + 1) / 40 * Math.PI * 2; linhas.push(Math.cos(b0) * r, yy, Math.sin(b0) * r, Math.cos(b1) * r, yy, Math.sin(b1) * r); } }
  const geoL = new T.BufferGeometry(); geoL.setAttribute('position', new T.Float32BufferAttribute(linhas, 3));
  globo.add(new T.LineSegments(geoL, new T.LineBasicMaterial({ color: 0x8fdcff, transparent: true, opacity: 0.7, blending: T.AdditiveBlending, depthWrite: false })));
  globo.add(new T.Mesh(new T.SphereGeometry(0.34, 28, 18), holo(0x2a7fd0, 0.16)));
  CAMPO.animados.push((t) => { globo.rotation.y = t * 0.3; pd.position.y = hp + 1.45 + Math.sin(t * 0.9) * 0.03; raios.material.opacity = 0.06 + Math.sin(t * 2) * 0.015; });
  [-1, 1].forEach((k) => { const p = planta(1.1, s); p.position.set(k * 2.1, hp, -1.5); g.add(p); });
  // lugares em volta para olhar o holograma
  [[-1.9, 1.9, Math.PI - 0.7], [1.9, 1.9, Math.PI + 0.7], [0, 2.75, Math.PI]].forEach(([x, z, a], k) => novoLugar('base', 'holo-' + k, A.x + x, A.z + z, a, 'olhar', { olharPara: [A.x, 1.2, A.z + 0.55], y: hp }));
}
// A tela do time ao lado do Atlas: lista dos agentes com o estado de agora (redesenhada pelo laço)
function criarTelaDoTime() {
  const c = document.createElement('canvas'); c.width = 640; c.height = 400; const tex = textura(c);
  const desenhar = () => {
    const q = c.getContext('2d'), W = c.width, H = c.height;
    q.clearRect(0, 0, W, H); q.fillStyle = 'rgba(40,90,140,.35)'; retanguloRedondo(q, 4, 4, W - 8, H - 8, 26); q.fill();
    q.strokeStyle = 'rgba(170,220,255,.7)'; q.lineWidth = 3; retanguloRedondo(q, 4, 4, W - 8, H - 8, 26); q.stroke();
    q.fillStyle = '#eef8ff'; q.font = `600 30px ${FONTE}`; q.fillText('Time de IA', 32, 54);
    AGENTES.slice(1).forEach((a, i) => {
      const y = 96 + i * 42, r = CAMPO.robos && CAMPO.robos.get(a.id);
      q.fillStyle = a.css; q.beginPath(); q.arc(44, y - 8, 9, 0, 7); q.fill();
      q.fillStyle = '#ffffff'; q.font = `600 24px ${FONTE}`; q.fillText(a.nome, 66, y);
      q.fillStyle = 'rgba(220,238,255,.8)'; q.font = `400 20px ${FONTE}`;
      const t = r ? estadoDoRobo(r) : 'Disponível'; q.fillText(t, 220, y);
    });
    tex.needsUpdate = true;
  };
  desenhar(); CAMPO.telaDoTime = { tex, desenhar };
  return CAMPO.telaDoTime;
}

/* ---------- As estações de coworking dos agentes (abertas, com mureta baixa curva atrás) ---------- */
function montarEstacoes(cena) {
  const P = POSTO, W = P.w, D = P.d, piso = P.piso;
  CAMPO.capsulas = new Map();
  ORDEM_NICHOS.forEach((id, i) => {
    const a = agentePorId(id), d = NICHOS[id], s = sorteio(100 + i * 17), [x0, z0] = HUB.estacoes[id];
    const g = new THREE.Group(); g.position.set(x0, 0, z0); cena.add(g);
    const C = contexto(g, 0, x0, z0, {});
    const destaque = casco(a.cor, 0.4), R0 = -1.0;
    // base arredondada clara, tapete colorido
    bloco(W, piso, D, 0.05, casco(0xe9e6e1, 0.4), 0, 0, 0, g);
    peca(GEO.caixa, luz(ESC.laranja, 1.8), 0, piso * 0.5, D / 2 + 0.002, W - 0.3, 0.025, 0.01, g);
    const tap = peca(caixaRedonda(W * 0.55, 0.02, D * 0.42, 0.18), padrao(d.tapete, 0.95), 0.2, piso, 0.45, 1, 1, 1, g); tap.castShadow = false;
    // mureta baixa curva atrás (grafite), com a faixa da cor do agente por dentro e o filete em cima
    const ra = 2.05, ab = 1.15, cz = 0.75;
    peca(anelSetor(ra - 0.08, ra + 0.08, Math.PI - ab, Math.PI + ab, P.mureta, 64), padrao(0x45444a, 0.6), 0, piso, cz, 1, 1, 1, g);
    peca(anelSetor(ra - 0.1, ra - 0.08, Math.PI - ab + 0.04, Math.PI + ab - 0.04, P.mureta - 0.15, 48), padrao(d.fundo, 0.7), 0, piso + 0.08, cz, 1, 1, 1, g);
    peca(anelSetor(ra - 0.09, ra + 0.09, Math.PI - ab, Math.PI + ab, 0.04, 64), casco(0xe9e6e1, 0.35), 0, piso + P.mureta, cz, 1, 1, 1, g);
    peca(arcoDeitado(ra - 0.095, 0.012, Math.PI - ab, Math.PI + ab, 64), luz(ESC.laranja, 2.2), 0, piso + P.mureta - 0.02, cz, 1, 1, 1, g);
    [-1, 1].forEach((k) => peca(GEO.cil, casco(0xe9e6e1, 0.35), Math.sin(Math.PI + k * ab) * ra, piso, cz + Math.cos(Math.PI + k * ab) * ra, 0.1, P.mureta + 0.04, 0.1, g));
    // placa com o nome em cima da mureta (pílula escura, como nas fotos)
    const placa = new THREE.Mesh(GEO.plano, guardado('pn:' + id, () => { const m = new THREE.MeshBasicMaterial({ map: texPlacaNicho(a.nome, a.papel, a.css), transparent: true }); m.color.multiplyScalar(1.05); return m; }));
    placa.scale.set(2.5, 2.5 * 200 / 768, 1); placa.position.set(0, piso + P.mureta + 0.38, cz - ra - 0.02); g.add(placa);
    // mesa de frente para a câmera, cadeira, holograma, detalhes e os objetos de cada função
    const mz = R0 + 1.15, czc = R0 + 0.52, mx = -0.25;
    C.por(mesaTrabalho(1.5, 0.6), mx, piso, mz, 0);
    C.por(cadeira(ESC.couro), mx, piso, czc, 0);
    detalhesDeMesa(g, mx, piso + MESA_H, mz + 0.03, a.cor, s);
    const [tipoQ, corQ] = d.quadro;
    const hp = placaHolo(0.85, 0.52, texTela(d.holo, corQ, i + 30), d.holo === 'documento' ? 0xffffff : 0xbfe6ff, d.holo === 'documento' ? 0.6 : 0.9);
    hp.position.set(1.05, piso + 1.5, R0 + 0.55); hp.rotation.y = -0.35; g.add(hp);
    CAMPO.animados.push((t) => { hp.position.y = piso + 1.5 + Math.sin(t * 1.1 + i) * 0.03; });
    const qd = quadro(0.9, 0.5, texTela(tipoQ, corQ, i + 50), ['barras', 'mapa'].includes(tipoQ)); qd.position.set(-0.95, piso + P.mureta + 0.02, cz - ra + 0.18); qd.rotation.x = -0.15; g.add(qd);
    const sup = new THREE.Group(); C.por(sup, mx + 0.62, piso + MESA_H, mz - 0.14, 0);
    peca(GEO.cil12, metal(0xd3d8de), 0, 0, 0, 0.012, 0.2, 0.012, sup); peca(GEO.cil, destaque, 0, 0, 0, 0.06, 0.012, 0.06, sup);
    const pv = planta(0.62, s); pv.position.set(-1.55, piso, -0.75); g.add(pv);
    postinho(g, -W / 2 + 0.15, D / 2 - 0.15); postinho(g, W / 2 - 0.15, D / 2 - 0.15);
    decorarCapsula(a.id, C, piso, s, R0);
    // no mapa de pisar a estação inteira é ocupada; o robô entra pela frente e passa por cima da mesa
    navCaixa('base', x0, z0 - 0.1, W, D - 0.1, 0);
    const porta = [x0, z0 + D / 2 + 0.75];
    CAMPO.capsulas.set(a.id, { g, ang: 0, centro: [x0, z0], porta,
      lugar: C.lugar('capsula-' + a.id, mx, czc, 0, 'sentar', { dono: a.id, y: piso, porta, sobrevoar: true }) });
    // lugar para um colega vir dar uma olhada na estação
    novoLugar('base', 'visita-' + id, x0 + 1.25, z0 + D / 2 + 0.6, Math.PI, 'olhar', { olharPara: [x0, 0.9, z0], estacao: a.nome });
  });
}

/* ---------- Cantinho do descanso (pufes, mesinha e café) ---------- */
function montarCanto(cena) {
  const T = THREE, s = sorteio(77), { x: CX, z: CZ } = HUB.canto, g = new T.Group(); g.position.set(CX, 0, CZ); cena.add(g);
  const tap = new T.Mesh(new T.CircleGeometry(1.9, 64).rotateX(-Math.PI / 2), padrao(0x6b5a7a, 0.95)); tap.position.y = 0.006; tap.receiveShadow = true; g.add(tap);
  peca(GEO.cil, casco(0xf2efea, 0.3), 0, 0, 0.1, 0.42, 0.38, 0.42, g);
  peca(torneado([[0, 0], [0.045, 0], [0.05, 0.1], [0, 0.1]], 18), casco(ESC.laranja, 0.4), 0.1, 0.38, 0.1, 1, 1, 1, g);
  const pufes = [[-1.2, 0.3, 0xe0601a], [1.2, 0.3, 0x4a7be0], [-0.6, 1.25, 0xffbf1f], [0.7, 1.25, 0xe8559f]];
  pufes.forEach(([x, z, c], k) => { peca(GEO.esfera, padrao(c, 0.85), x, 0.2, z, 0.38, 0.24, 0.38, g).castShadow = true; navCirculo('base', CX + x, CZ + z, 0.3); novoLugar('base', 'sofa-' + k, CX + x, CZ + z, Math.atan2(-x, 0.1 - z), 'sentar', { y: 0.02 }); });
  navCirculo('base', CX, CZ + 0.1, 0.45);
  // café: balcão pequeno com máquina e xícaras
  const K = new T.Group(); K.position.set(2.6, 0, -0.6); K.rotation.y = -0.5; g.add(K);
  bloco(1.3, 0.92, 0.6, 0.1, casco(0xf2efea, 0.35), 0, 0, 0, K);
  bloco(1.38, 0.05, 0.68, 0.02, casco(0x45444a, 0.4), 0, 0.92, 0, K);
  bloco(0.36, 0.44, 0.32, 0.06, casco(0x2b2f36, 0.35), -0.3, 0.97, -0.05, K);
  [0.1, 0.3].forEach((x) => peca(torneado([[0, 0], [0.045, 0], [0.05, 0.1], [0, 0.1]], 18), casco(0xffffff), x, 0.97, 0.1, 1, 1, 1, K));
  [[0.42, -0.1, 0xff9a2a], [0.5, 0.0, 0x8fd06a]].forEach(([x, z, c]) => peca(GEO.esfera, padrao(c, 0.45), x, 1.02, z, 0.06, 0.06, 0.06, K));
  navCaixa('base', CX + 2.6, CZ - 0.6, 1.5, 0.8, -0.5);
  const [kx, kz] = [CX + 2.6 + Math.sin(-0.5) * 0.9, CZ - 0.6 + Math.cos(-0.5) * 0.9];
  novoLugar('base', 'cafe-0', kx, kz, -0.5 + Math.PI, 'cafe'); novoLugar('base', 'cafe-1', kx + 0.7, kz + 0.35, -0.5 + Math.PI, 'cafe');
  const p = planta(1.2, s); p.position.set(-2.4, 0, -0.6); g.add(p); navCirculo('base', CX - 2.4, CZ - 0.6, 0.4);
  // pontos soltos do hub (passear, conversar, acenar)
  [[-3.2, -3.6], [3.2, -3.6], [-4.6, 2.6], [4.6, 2.6], [-2.4, 4.6], [2.4, 4.6], [-8.4, -3.4], [8.4, -3.4], [-8.6, 3.2], [8.6, 3.2], [-3.4, 10.4], [3.4, 10.4]].forEach(([x, z], k) => novoLugar('base', 'praca-' + k, x, z, Math.atan2(-x, -z), 'praca'));
}

/* ---------- Módulos dos setores (o holograma em cima da mesa do Atlas) ----------
   Um bloquinho por setor: cor = saúde, altura = nota do check-up (sem nota: baixinho e cinza).
   Remontado quando a empresa ou os setores mudam (atualizarSalas, no 07). */
function montarModulos(empresa) {
  const grupo = new THREE.Group(); grupo.name = 'modulos';
  const M = CAMPO.mesaHolo, A = HUB.atlas; grupo.position.set(A.x, HUB.atlas.palco + M.y + 0.02, A.z + 0.55);
  const setores = empresa ? setoresDa(empresa.id) : [];
  CAMPO.salas = new Map();
  const n = setores.length, raio = n <= 1 ? 0 : Math.min(0.62, 0.18 + n * 0.05);
  setores.forEach((st, k) => {
    const D = dadosDaSala(st), ang = (k / Math.max(1, n)) * Math.PI * 2 + 0.3, x = Math.sin(ang) * raio, z = Math.cos(ang) * raio;
    const h = 0.08 + (D.nota == null ? 0 : D.nota / 100 * 0.42), cor = COR_SAUDE[D.saude];
    const m = new THREE.Mesh(caixaRedonda(0.16, h, 0.16, 0.03), holo(cor, 0.55)); m.position.set(x, 0, z); m.renderOrder = 6; m.userData.vivo = true; grupo.add(m);
    const borda = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.17, h, 0.17)), new THREE.LineBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(1.8), transparent: true, opacity: 0.9, depthWrite: false }));
    borda.position.set(x, h / 2, z); borda.userData.vivo = true; grupo.add(borda);
    const caixa = new THREE.Mesh(new THREE.BoxGeometry(0.24, h + 0.1, 0.24), new THREE.MeshBasicMaterial()); caixa.position.set(x, h / 2, z); caixa.visible = false;
    caixa.userData = { tipo: 'sala', id: st.id, setorId: st.id, nome: st.nome, D }; grupo.add(caixa);
    CAMPO.salas.set(st.id, { g: m, caixa, contorno: borda, info: { id: st.id, nome: st.nome, setor: st }, D, centro: [A.x + x, A.z + 0.55 + z], y: grupo.position.y });
  });
  grupo.userData.vivo = true;
  return grupo;
}

function dadosDaSala(s) {
  const d = diagnosticoDe(s), itens = itensDo(s.id);
  const abertos = itens.filter((g) => !ehOport(g) && situacaoDe(g) !== 'Resolvido').length;
  const oport = itens.filter((g) => ehOport(g) && situacaoDe(g) !== 'Resolvido').length;
  const horas = somaHoras(itens);
  return { saude: d.saude, nomeSaude: SAUDE[d.saude].nome, nota: d.nota, abertos, oport, horas };
}
// Tela grande da sala: os números de verdade do setor (vêm do painel; nada inventado)
function texQuadroDoSetor(s, D) {
  return textura(tela(1024, 576, (q, W, H) => {
    const g = q.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101826'); g.addColorStop(1, '#070b12'); q.fillStyle = g; q.fillRect(0, 0, W, H);
    const cor = COR_SAUDE_CSS[D.saude];
    q.fillStyle = cor; q.fillRect(0, 0, 14, H);
    q.fillStyle = '#ffffff'; q.font = `700 64px ${FONTE}`; let t = s.nome, tam = 64; while (q.measureText(t).width > W - 120 && tam > 26) { tam *= 0.94; q.font = `700 ${tam}px ${FONTE}`; } q.fillText(t, 60, 100);
    q.fillStyle = cor; q.beginPath(); q.arc(76, 160, 12, 0, 7); q.fill(); q.font = `600 34px ${FONTE}`; q.fillText(D.nomeSaude, 100, 172);
    const caixas = [['Nota do check-up', D.nota == null ? '—' : String(D.nota)], ['Gargalos abertos', String(D.abertos)], ['Oportunidades', String(D.oport)], ['Horas devolvidas/mês', D.horas ? fmtHoras(D.horas) : '—']];
    caixas.forEach(([rot, v], i) => {
      const x = 60 + (i % 2) * 470, y = 230 + Math.floor(i / 2) * 160;
      q.fillStyle = 'rgba(255,255,255,.06)'; retanguloRedondo(q, x, y, 440, 136, 16); q.fill();
      q.fillStyle = 'rgba(200,215,235,.8)'; q.font = `500 26px ${FONTE}`; q.fillText(rot, x + 26, y + 44);
      q.fillStyle = i === 1 && v !== '0' ? '#ff9a5a' : '#ffffff'; q.font = `700 58px ${FONTE}`; q.fillText(v, x + 26, y + 110);
    });
  }));
}


// O que é de cada um (em cima da mesa e nos cantos)
function decorarCapsula(id, C, piso, s, R0) {
  const g = C.g, mt = piso + MESA_H, mz = (R0 + 1.15), mx = -0.25;
  const em = (obj, x, y, z, rot) => C.por(obj, x, y, z, rot);
  if (id === 'builder') {
    em(laptop(texTela('planta', '#9fd0ff', 1)), mx - 0.2, mt, mz + 0.05, 0);
    [0, 1, 2].forEach((k) => { const r = peca(GEO.cil12, padrao(0xbfe0ff, 0.7), mx + 0.35 + k * 0.05, mt + 0.03, mz - 0.05, 0.025, 0.4, 0.025, g); r.rotation.z = Math.PI / 2; r.position.x = mx + 0.2; r.position.z = mz - 0.12 + k * 0.06; });
    // maquete de prédio e a miniatura de escavadeira no canto
    const maq = new THREE.Group(); em(maq, -1.15, piso, (R0 + 1.95), 0.3); 
    bloco(0.6, 0.35, 0.5, 0.03, casco(0xf2f3f5), 0, 0, 0, maq);
    [[-0.15, 0.3, 0.2], [0.05, 0.55, 0.16], [0.18, 0.22, 0.14]].forEach(([x, h, w]) => bloco(w, h, w, 0.015, casco(0xffffff, 0.3), x, 0.35, 0.02, maq));
    peca(GEO.caixa, padrao(0xffbf1f, 0.4), 0.05, 0.35 + 0.55, 0.02, 0.012, 0.25, 0.012, maq);
    const esc = new THREE.Group(); em(esc, 1.0, piso, (R0 + 2.15), -0.6); 
    bloco(0.34, 0.1, 0.22, 0.03, padrao(0x2b2f36, 0.6), 0, 0, 0, esc); bloco(0.26, 0.16, 0.2, 0.03, padrao(0xffbf1f, 0.35), 0, 0.1, 0, esc);
    const braco = peca(GEO.caixa, padrao(0xffbf1f, 0.35), 0.18, 0.2, 0, 0.3, 0.05, 0.05, esc); braco.rotation.z = 0.5;
    bloco(0.12, 0.09, 0.14, 0.02, padrao(0x8b929c, 0.5), 0.36, 0.08, 0, esc);
  } else if (id === 'report') {
    em(laptop(texTela('documento', '#3d8bff', 2)), mx, mt, mz + 0.05, 0);
    for (let k = 0; k < 3; k++) bloco(0.21, 0.04 + k * 0.012, 0.29, 0.004, padrao(0xffffff, 0.8), mx + 0.5, mt + k * 0.002, mz - 0.03 + k * 0.01, g).rotation.y = k * 0.1;
    const imp = new THREE.Group(); em(imp, 1.05, piso, (R0 + 2.05), -0.4); 
    bloco(0.55, 0.42, 0.45, 0.03, padrao(0x2b2f36, 0.5), 0, 0, 0, imp); bloco(0.5, 0.2, 0.4, 0.04, casco(0xf4f4f5), 0, 0.42, 0, imp); bloco(0.3, 0.01, 0.22, 0.003, padrao(0xffffff, 0.8), 0, 0.62, 0.12, imp);
    const est2 = estante(0.7, 1.2, 0.3, s, [0x3d8bff, 0x2b2f36, 0xf2f3f5, 0x5b8fd9, 0xd9d3c7]); em(est2, -1.15, piso, (R0 + 0.70), Math.PI / 2 - 0.15); 
  } else if (id === 'sherlock') {
    em(laptop(texTela('rede', '#b98cff', 3)), mx + 0.05, mt, mz + 0.05, 0);
    const lamp = new THREE.Group(); em(lamp, mx - 0.5, mt, mz - 0.05, 0.4);
    peca(GEO.cil, metal(0xc8a052, 0.3), 0, 0, 0, 0.07, 0.02, 0.07, lamp); peca(GEO.cil12, metal(0xc8a052, 0.3), 0, 0.02, 0, 0.012, 0.28, 0.012, lamp);
    peca(new THREE.CylinderGeometry(0.06, 0.12, 0.08, 24, 1, true), padrao(0x2f6b45, 0.35), 0, 0.31, 0.05, 1, 1, 1, lamp).rotation.x = 0.6;
    peca(GEO.esfera, luz(0xffd28a, 3), 0, 0.29, 0.07, 0.025, 0.025, 0.025, lamp);
    for (let k = 0; k < 4; k++) bloco(0.26 - k * 0.02, 0.05, 0.18, 0.006, padrao([0x5a3a2a, 0x8e5bd6, 0x2b2f36, 0x7a4a2a][k], 0.7), mx + 0.52, mt + k * 0.05, mz, g).rotation.y = (k - 1.5) * 0.15;
    const arq = new THREE.Group(); em(arq, 1.1, piso, (R0 + 2.00), -0.3); 
    bloco(0.45, 0.8, 0.45, 0.02, padrao(0x6b4a33, 0.6), 0, 0, 0, arq); [0.2, 0.45, 0.7].forEach((y) => peca(GEO.caixa, metal(0xc8a052), 0, y, 0.23, 0.12, 0.02, 0.02, arq));
    caixaPapelao(0.35, 0.22, 0.3, g, -1.15, piso, (R0 + 2.00));
  } else if (id === 'fix') {
    const ban = mesaTrabalho(0.9, 0.5, padrao(0x6b737d, 0.5, 0.4)); em(ban, -1.12, piso, (R0 + 1.00), Math.PI / 2 - 0.12); 
    // braço robótico pequeno na bancada
    const br = new THREE.Group(); em(br, -1.15, piso + MESA_H, (R0 + 0.85), 0.5);
    peca(GEO.cil, padrao(0x2b2f36, 0.4, 0.5), 0, 0, 0, 0.08, 0.06, 0.08, br);
    const s1 = new THREE.Group(); s1.position.y = 0.06; s1.rotation.z = 0.5; br.add(s1); peca(GEO.cil12, padrao(0x34c46a, 0.35), 0, 0, 0, 0.03, 0.26, 0.03, s1);
    const s2 = new THREE.Group(); s2.position.y = 0.26; s2.rotation.z = -1.4; s1.add(s2); peca(GEO.esfera, padrao(0x2b2f36, 0.4, 0.5), 0, 0, 0, 0.045, 0.045, 0.045, s2); peca(GEO.cil12, padrao(0x34c46a, 0.35), 0, 0, 0, 0.025, 0.2, 0.025, s2);
    peca(GEO.caixa, padrao(0x2b2f36, 0.4, 0.5), 0, 0.2, 0, 0.07, 0.05, 0.03, s2);
    CAMPO.animados.push((t) => { s1.rotation.z = 0.5 + Math.sin(t * 0.9) * 0.25; s2.rotation.z = -1.4 + Math.sin(t * 1.3) * 0.3; br.rotation.y = 0.5 + Math.sin(t * 0.5) * 0.5; });
    s1.userData.vivo = true; br.userData.vivo = true;
    em(monitor(0.5, 0.3, texTela('codigo', '#34c46a', 5)), mx + 0.25, mt, mz + 0.05, 0);
    em(laptop(texTela('codigo', '#34c46a', 6)), mx - 0.35, mt, mz + 0.02, 0.15);
    const car = new THREE.Group(); em(car, 1.05, piso, (R0 + 2.10), -0.5); 
    bloco(0.5, 0.62, 0.4, 0.03, padrao(0xd9413a, 0.35, 0.2), 0, 0.06, 0, car); [0.2, 0.36, 0.52].forEach((y) => peca(GEO.caixa, metal(0xd0d4da), 0, y + 0.06, 0.205, 0.3, 0.02, 0.02, car));
  } else if (id === 'scout') {
    em(laptop(texTela('mapa', '#22d3c0', 3)), mx + 0.1, mt, mz + 0.05, 0);
    const gl = new THREE.Group(); em(gl, mx - 0.48, mt, mz - 0.02, 0);
    peca(GEO.cil, metal(0xc8a052), 0, 0, 0, 0.07, 0.02, 0.07, gl); peca(GEO.cil12, metal(0xc8a052), 0, 0.02, 0, 0.01, 0.1, 0.01, gl);
    const esf = peca(GEO.esfera, new THREE.MeshStandardMaterial({ map: texTela('mapa', '#2a9d8f', 9), roughness: 0.4 }), 0, 0.22, 0, 0.11, 0.11, 0.11, gl); esf.userData.vivo = true;
    CAMPO.animados.push((t) => { esf.rotation.y = t * 0.3; });
    const tri = new THREE.Group(); em(tri, 1.05, piso, (R0 + 2.05), -0.7); 
    [0, 2.1, 4.2].forEach((a) => { const p = peca(GEO.cil12, metal(ESC.grafite), Math.sin(a) * 0.12, 0, Math.cos(a) * 0.12, 0.012, 0.95, 0.012, tri); p.rotation.set(Math.cos(a) * 0.2, 0, -Math.sin(a) * 0.2); });
    const tel = peca(GEO.cil12, casco(0xf2f3f5, 0.3), 0, 0.98, 0, 0.05, 0.55, 0.05, tri); tel.rotation.z = 1.2; tel.position.x = -0.24;
    peca(GEO.cil12, padrao(0x22b8a6, 0.4), 0.02, 0.97, 0, 0.06, 0.06, 0.06, tri).rotation.z = 1.2;
  } else if (id === 'data') {
    [-0.42, 0, 0.42].forEach((x, k) => em(monitor(0.4, 0.26, texTela(['barras', 'linhas', 'rede'][k], '#22d3ee', 10 + k)), mx + x, mt, mz + 0.08 - Math.abs(x) * 0.25, -x * 0.9));
    const sv = new THREE.Group(); em(sv, -1.12, piso, (R0 + 0.70), Math.PI / 2); 
    bloco(0.42, 1.1, 0.55, 0.03, padrao(0x1b1e23, 0.4, 0.3), 0, 0, 0, sv);
    for (let k = 0; k < 8; k++) { const l = peca(GEO.caixa, luz(k % 3 ? 0x22d3ee : ESC.laranja, 3), -0.12 + (k % 2) * 0.05, 0.15 + k * 0.11, 0.28, 0.025, 0.012, 0.005, sv); l.userData.vivo = true; CAMPO.animados.push((t) => { l.visible = Math.sin(t * (2 + k * 0.7) + k) > -0.3; }); }
    // gráfico de barras holográfico sobre um pedestal
    const ped = new THREE.Group(); em(ped, 1.05, piso, (R0 + 2.00), 0); 
    peca(GEO.cil, casco(0xf2f3f5), 0, 0, 0, 0.18, 0.55, 0.18, ped); peca(new THREE.TorusGeometry(0.15, 0.01, 6, 36).rotateX(Math.PI / 2), luz(0x22d3ee, 3), 0, 0.56, 0, 1, 1, 1, ped);
    for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(GEO.caixa, holo(k === 3 ? ESC.laranja : 0x22d3ee, 0.55)); b.scale.set(0.05, 0.1, 0.05); b.position.set(-0.12 + k * 0.06, 0.62, 0); b.userData.vivo = true; ped.add(b); CAMPO.animados.push((t) => { b.scale.y = 0.12 + (Math.sin(t * 0.8 + k * 1.3) + 1) * 0.12; }); }
  } else if (id === 'pixel') {
    const mesaT = new THREE.Group(); em(mesaT, mx - 0.05, mt, mz + 0.02, 0);
    const tab = peca(caixaRedonda(0.5, 0.012, 0.34, 0.02), padrao(0x1b1e23, 0.3), 0, 0.02, 0, 1, 1, 1, mesaT); tab.rotation.x = -0.35;
    const tt = telaPlana(0.46, 0.3, texTela('onda', '#e0459b', 7)); tt.rotation.set(-Math.PI / 2, 0, Math.PI); tt.position.set(0, 0.013, 0); tab.add(tt);   // tela deitada em cima da mesa digitalizadora (de cabeça para quem desenha)
    const copo = new THREE.Group(); em(copo, mx + 0.5, mt, mz - 0.05, 0); peca(GEO.cil, casco(0xff6ec7, 0.35), 0, 0, 0, 0.045, 0.1, 0.045, copo);
    ['#ff7a1a', '#22d3ee', '#ffbf1f', '#8e5bd6', '#34c46a'].forEach((c, k) => { const lp = peca(GEO.cil12, padrao(new THREE.Color(c).getHex(), 0.4), Math.cos(k) * 0.02, 0.05, Math.sin(k) * 0.02, 0.006, 0.16, 0.006, copo); lp.rotation.set(Math.cos(k) * 0.15, 0, Math.sin(k) * 0.15); });
    const cav = new THREE.Group(); em(cav, 1.0, piso, (R0 + 1.95), -0.55); 
    [-0.2, 0.2].forEach((x) => { const p = peca(GEO.caixa, padrao(0xc49a6c, 0.6), x, 0, 0.05, 0.03, 1.25, 0.03, cav); p.rotation.z = -x * 0.25; });
    peca(GEO.caixa, padrao(0xc49a6c, 0.6), 0, 0, -0.2, 0.03, 1.15, 0.03, cav).rotation.x = -0.3;
    const pin = quadro(0.62, 0.48, texTela('onda', '#e0459b', 12)); pin.position.set(0, 0.55, 0.1); pin.rotation.x = -0.12; cav.add(pin);
    const pufe = peca(GEO.esfera, padrao(0xe0459b, 0.85), -1.1, piso + 0.18, (R0 + 2.00), 0.32, 0.2, 0.32, g); pufe.castShadow = true;
    peca(GEO.esfera, padrao(0xff8fd0, 0.85), -1.1, piso + 0.3, (R0 + 2.00), 0.22, 0.1, 0.22, g);
  }
}


