/* =====================================================================
   ACABAMENTO NOVO (Portão 2 do Prompt Mestre): o padrão de qualidade das estações e dos robôs.
   Por enquanto só o BUILDER e a estação dele usam este padrão (prova visual isolada).
   Depois de aprovado, o mesmo padrão vai para os outros sete (Portão 3).

   O que muda em relação ao 03/04:
   - materiais: casco branco com verniz (clearcoat), grafite fosco, laranja Realfort, telas que acendem;
   - formas: perfis girados e extrusões com borda chanfrada no lugar de cubos e cilindros crus;
   - composição: o robô fica ATRÁS da mesa, de frente para a câmera, com o monitor ao lado
     (dá para ver o rosto e a tela ao mesmo tempo, como nas imagens de referência);
   - iluminação de estúdio (reflexo de sala clara + luz principal com sombra macia).

   Tudo aqui é desenhado no código: nenhum modelo baixado de fora.
   ===================================================================== */

/* ---------- Materiais do padrão novo (guardados: o mesmo pedido devolve o mesmo material) ---------- */
const ACAB = {
  // casco dos robôs e das peças brancas: branco quente com verniz
  casco: () => guardado('ac:casco', () => new THREE.MeshPhysicalMaterial({ color: 0xf6f3ee, roughness: 0.32, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.0 })),
  // grafite das juntas, laterais de mesa, prateleiras
  grafite: () => guardado('ac:grafite', () => new THREE.MeshStandardMaterial({ color: 0x34343a, roughness: 0.55, metalness: 0.15, envMapIntensity: 0.8 })),
  grafiteClaro: () => guardado('ac:grafite2', () => new THREE.MeshStandardMaterial({ color: 0x6a6870, roughness: 0.5, metalness: 0.2, envMapIntensity: 0.8 })),
  // laranja Realfort (peças pintadas)
  laranja: () => guardado('ac:laranja', () => new THREE.MeshPhysicalMaterial({ color: 0xff7a1a, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 0.9 })),
  amarelo: () => guardado('ac:amarelo', () => new THREE.MeshPhysicalMaterial({ color: 0xff9400, roughness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.3, envMapIntensity: 0.6 })),
  // tampo de mesa e piso da estação
  tampo: () => guardado('ac:tampo', () => new THREE.MeshPhysicalMaterial({ color: 0xfbfaf7, roughness: 0.22, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 0.7 })),
  metalEscovado: () => guardado('ac:metal', () => new THREE.MeshStandardMaterial({ color: 0xb9bcc2, roughness: 0.3, metalness: 0.9, envMapIntensity: 1.0 })),
  visor: () => guardado('ac:visor', () => new THREE.MeshPhysicalMaterial({ color: 0x0b0c10, roughness: 0.08, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.3 })),
  borracha: () => guardado('ac:borracha', () => new THREE.MeshStandardMaterial({ color: 0x1d1d21, roughness: 0.85, metalness: 0, envMapIntensity: 0.4 })),
  papel: () => guardado('ac:papel', () => new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.9, envMapIntensity: 0.4 })),
  // luz de LED laranja (não sofre a correção de tom: fica laranja vivo)
  led: (forca) => guardado('ac:led:' + (forca || 1), () => { const m = new THREE.MeshBasicMaterial({ color: 0xff6a10, toneMapped: false }); m.color.multiplyScalar(Math.min(1, forca || 1)); return m; }),   /* acima de 1 o laranja estoura para amarelo */
  folha: () => guardado('ac:folha', () => new THREE.MeshStandardMaterial({ color: 0x3f8f3a, roughness: 0.55, side: THREE.DoubleSide, envMapIntensity: 0.6 })),
  folhaClara: () => guardado('ac:folha2', () => new THREE.MeshStandardMaterial({ color: 0x6cb44a, roughness: 0.55, side: THREE.DoubleSide, envMapIntensity: 0.6 })),
  terra: () => guardado('ac:terra', () => new THREE.MeshStandardMaterial({ color: 0x3a2a20, roughness: 1 })),
};
// Material com imagem desenhada em canvas (tela, etiqueta, rosto). acesa = a imagem brilha sozinha (tela ligada)
function materialDeCanvas(canvas, acesa, extra) {
  const tx = new THREE.CanvasTexture(canvas); tx.encoding = THREE.sRGBEncoding; tx.anisotropy = 8;
  const m = acesa
    ? new THREE.MeshBasicMaterial(Object.assign({ map: tx, toneMapped: false }, extra || {}))
    : new THREE.MeshStandardMaterial(Object.assign({ map: tx, roughness: 0.6, envMapIntensity: 0.5 }, extra || {}));
  return m;
}
const novoCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

/* ---------- Formas de base ---------- */
// Malha com sombra (lança e recebe)
function malha(geo, mat, x, y, z, pai) { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true; if (pai) pai.add(m); return m; }
// Contorno 2D de retângulo de cantos redondos (centro no 0,0)
function contornoRedondo(w, d, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -d / 2; r = Math.min(r, w / 2, d / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
// Placa deitada de cantos redondos com borda chanfrada (tampo, piso da estação). Base no y = 0
function placaChanfrada(w, d, h, r, chanfro) {
  const ch = Math.min(chanfro == null ? 0.015 : chanfro, h / 2 - 0.001);
  const g = new THREE.ExtrudeGeometry(contornoRedondo(w - ch * 2, d - ch * 2, Math.max(0.01, r - ch)), { depth: h - ch * 2, bevelEnabled: true, bevelThickness: ch, bevelSize: ch, bevelSegments: 3, curveSegments: 10 });
  g.rotateX(-Math.PI / 2); g.translate(0, ch, 0); return g;   // a extrusão vira altura (y)
}
// Tubo reto entre dois pontos (pés de mesa, hastes)
function haste(a, b, raio, mat, pai, lados) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
  const m = malha(new THREE.CylinderGeometry(raio, raio, L, lados || 14), mat, 0, 0, 0, pai);
  m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); return m;
}
// Sombra macia no chão (escurece debaixo do objeto: dá peso, como oclusão de ambiente)
function sombraDeContato(w, d, forca, pai, x, z, y) {
  const tex = guardado('ac:texSombra', () => { const [c, q] = novoCanvas(128, 128); const gr = q.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: forca == null ? 0.35 : forca, depthWrite: false, color: 0x2a1c10 }));
  m.position.set(x || 0, y == null ? 0.003 : y, z || 0); m.renderOrder = 1; if (pai) pai.add(m); return m;
}

/* ---------- Texturas desenhadas (telas e etiquetas) ---------- */
// Etiqueta do agente: pílula grafite, ícone laranja e o nome em branco
function texEtiquetaAgente(nome, icone) {
  const [c, q] = novoCanvas(1024, 256);
  q.clearRect(0, 0, 1024, 256);
  const gr = q.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#3b3b42'); gr.addColorStop(1, '#232328');
  retanguloRedondo(q, 8, 8, 1008, 240, 120); q.fillStyle = gr; q.fill();
  q.lineWidth = 6; q.strokeStyle = 'rgba(255,255,255,.14)'; q.stroke();
  // ícone em círculo laranja
  q.fillStyle = '#ff7a1a'; q.beginPath(); q.arc(128, 128, 78, 0, Math.PI * 2); q.fill();
  q.save(); q.translate(128, 128); q.strokeStyle = '#fff'; q.fillStyle = '#fff'; q.lineWidth = 12; q.lineCap = 'round'; q.lineJoin = 'round';
  if (icone === 'capacete') { q.beginPath(); q.arc(0, 14, 42, Math.PI, 0); q.closePath(); q.fill(); q.fillRect(-56, 12, 112, 14); q.fillStyle = '#ff7a1a'; q.fillRect(-6, -30, 12, 40); }
  q.restore();
  q.fillStyle = '#ffffff'; q.font = '700 130px -apple-system, "SF Pro Display", "Segoe UI", Inter, Arial, sans-serif'; q.textBaseline = 'middle';
  q.fillText(nome, 240, 136);
  return c;
}
// Tela do monitor do Builder: planta azul com um prédio em arame (enfeite, sem número)
function texTelaPlanta() {
  const [c, q] = novoCanvas(1024, 640);
  const gr = q.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, '#0d3f8f'); gr.addColorStop(1, '#0a2c66'); q.fillStyle = gr; q.fillRect(0, 0, 1024, 640);
  q.strokeStyle = 'rgba(140,200,255,.16)'; q.lineWidth = 1; for (let x = 0; x < 1024; x += 32) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, 640); q.stroke(); } for (let y = 0; y < 640; y += 32) { q.beginPath(); q.moveTo(0, y); q.lineTo(1024, y); q.stroke(); }
  // barra de cima da janela
  q.fillStyle = 'rgba(255,255,255,.1)'; q.fillRect(0, 0, 1024, 44); [['#ff5f57', 26], ['#febc2e', 52], ['#28c840', 78]].forEach(([cor, x]) => { q.fillStyle = cor; q.beginPath(); q.arc(x, 22, 8, 0, 7); q.fill(); });
  // prédio em perspectiva (arame)
  q.strokeStyle = '#9fd4ff'; q.lineWidth = 3; q.lineJoin = 'round';
  const iso = (x, y, z) => [512 + (x - z) * 62, 470 + (x + z) * 30 - y * 58];
  const linha = (p) => { q.beginPath(); p.forEach((v, i) => { const [a, b] = iso(...v); if (i) q.lineTo(a, b); else q.moveTo(a, b); }); q.stroke(); };
  const caixa = (x0, z0, w, d, h) => { const P = [[x0, 0, z0], [x0 + w, 0, z0], [x0 + w, 0, z0 + d], [x0, 0, z0 + d]]; const T = P.map(([x, , z]) => [x, h, z]); linha([...P, P[0]]); linha([...T, T[0]]); P.forEach((p, i) => linha([p, T[i]])); for (let y = 1; y < h; y++) linha([[x0, y, z0 + d], [x0 + w, y, z0 + d], [x0 + w, y, z0]]); };
  caixa(-2, -2, 3, 3, 5); caixa(1.4, -1.2, 2, 2, 3); caixa(-3.6, 0.4, 1.4, 1.4, 2);
  // painel lateral
  q.fillStyle = 'rgba(255,255,255,.08)'; retanguloRedondo(q, 820, 70, 180, 540, 14); q.fill();
  q.fillStyle = 'rgba(159,212,255,.55)'; for (let k = 0; k < 7; k++) { retanguloRedondo(q, 840, 96 + k * 72, 140 - (k % 3) * 30, 14, 7); q.fill(); }
  q.fillStyle = '#ff9a3c'; retanguloRedondo(q, 840, 560, 140, 30, 10); q.fill();
  return c;
}
// Folha de planta (papel azul) que o Builder segura
function texFolhaPlanta() {
  const [c, q] = novoCanvas(512, 384);
  q.fillStyle = '#2a6fd6'; q.fillRect(0, 0, 512, 384);
  q.strokeStyle = 'rgba(255,255,255,.25)'; q.lineWidth = 1; for (let x = 0; x < 512; x += 24) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, 384); q.stroke(); } for (let y = 0; y < 384; y += 24) { q.beginPath(); q.moveTo(0, y); q.lineTo(512, y); q.stroke(); }
  q.strokeStyle = '#ffffff'; q.lineWidth = 5; q.strokeRect(60, 60, 260, 230); q.beginPath(); q.moveTo(60, 170); q.lineTo(200, 170); q.lineTo(200, 290); q.moveTo(200, 120); q.lineTo(320, 120); q.stroke();
  q.beginPath(); q.arc(200, 170, 50, Math.PI * 1.5, Math.PI * 2); q.stroke();
  q.lineWidth = 3; q.strokeRect(360, 80, 110, 70); q.strokeRect(360, 190, 110, 100);
  return c;
}
// Janelas do prédio da maquete
function texJanelas() {
  const [c, q] = novoCanvas(128, 256); q.fillStyle = '#f4f2ec'; q.fillRect(0, 0, 128, 256);
  for (let y = 12; y < 256; y += 26) for (let x = 12; x < 128; x += 28) { q.fillStyle = (x * 7 + y) % 5 === 0 ? '#ffd27a' : '#9fb7cc'; q.fillRect(x, y, 16, 14); }
  return c;
}
// Lombadas de pastas (estante)
function texLombadas(cores) {
  const [c, q] = novoCanvas(256, 128);
  cores.forEach((cor, i) => { const w = 256 / cores.length; q.fillStyle = cor; q.fillRect(i * w + 2, 0, w - 4, 128); q.fillStyle = 'rgba(255,255,255,.85)'; q.fillRect(i * w + 8, 30, w - 16, 22); q.fillStyle = 'rgba(0,0,0,.25)'; q.beginPath(); q.arc(i * w + w / 2, 100, 6, 0, 7); q.fill(); });
  return c;
}

/* ---------- Móveis e objetos (padrão novo) ---------- */
// Cadeira de escritório: assento estofado grafite, encosto, coluna e base de cinco pés com rodinhas
function cadeiraGiratoria(pai, x, z, ang) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ang || 0; pai.add(g);
  const estofado = guardado('ac:estofado', () => new THREE.MeshStandardMaterial({ color: 0x3a3a42, roughness: 0.8, envMapIntensity: 0.5 }));
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; haste([0, 0.07, 0], [Math.sin(a) * 0.26, 0.05, Math.cos(a) * 0.26], 0.018, ACAB.grafite(), g); malha(new THREE.SphereGeometry(0.03, 12, 8), ACAB.borracha(), Math.sin(a) * 0.26, 0.03, Math.cos(a) * 0.26, g); }
  haste([0, 0.07, 0], [0, 0.38, 0], 0.025, ACAB.metalEscovado(), g);
  malha(placaChanfrada(0.46, 0.44, 0.08, 0.12, 0.03), estofado, 0, 0.38, 0, g);
  malha(placaChanfrada(0.44, 0.06, 0.12, 0.03, 0.02), ACAB.grafite(), 0, 0.36, 0, g);
  const enc = malha(placaChanfrada(0.42, 0.5, 0.07, 0.16, 0.03), estofado, 0, 0, 0, g); enc.rotation.x = Math.PI / 2 - 0.12; enc.position.set(0, 0.52, -0.21);
  haste([0, 0.42, -0.2], [0, 0.6, -0.25], 0.015, ACAB.grafite(), g);
  return g;
}
// Monitor fino com pé de alumínio. A tela olha para +z
function monitorFino(pai, x, y, z, ang, canvas, largura) {
  const L = largura || 0.78, H = L * 0.6, g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ang || 0; pai.add(g);
  malha(placaChanfrada(0.24, 0.17, 0.012, 0.05, 0.004), ACAB.metalEscovado(), 0, 0, 0, g);
  const pe = malha(placaChanfrada(0.06, 0.03, 0.3, 0.015, 0.006), ACAB.metalEscovado(), 0, 0.01, -0.03, g);
  const caixa = malha(new THREE.BoxGeometry(L, H, 0.035), ACAB.grafite(), 0, 0.12 + H / 2, 0, g);
  // tela acesa um pouco à frente da moldura
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(L - 0.03, H - 0.03), materialDeCanvas(canvas, true)); tela.position.set(0, 0.12 + H / 2, 0.0185); g.add(tela);
  return { g, tela, pe };
}
// Vaso com planta (folhas em leque, curvadas). Base no chão
function vasoComPlanta(pai, x, z, altura, y) {
  const g = new THREE.Group(); g.position.set(x, y || 0, z); pai.add(g); const H = altura || 0.6, rnd = sorteio(Math.round(x * 100 + z * 37));
  malha(torneado([[0.001, 0], [0.11, 0], [0.13, 0.04], [0.14, 0.22], [0.13, 0.23], [0.12, 0.21]], 28), ACAB.casco(), 0, 0, 0, g);
  malha(new THREE.CylinderGeometry(0.12, 0.12, 0.01, 24), ACAB.terra(), 0, 0.205, 0, g);
  // folha: faixa curvada (larga no meio, ponta fina)
  const folha = (comp, larg) => { const n = 10, p = [], idx = []; for (let i = 0; i <= n; i++) { const t = i / n, w = Math.sin(Math.PI * Math.min(1, t * 1.1)) * larg * (1 - t * 0.3), y = Math.sin(t * 1.6) * comp * 0.75, zz = t * comp * 0.7 - t * t * comp * 0.25; p.push(-w, y, zz, w, y, zz); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setIndex(idx); geo.computeVertexNormals(); return geo; };
  const n = 11; for (let k = 0; k < n; k++) { const f = malha(folha(H * (0.65 + rnd() * 0.45), 0.045 + rnd() * 0.02), k % 3 ? ACAB.folha() : ACAB.folhaClara(), 0, 0.2, 0, g); f.rotation.y = k / n * Math.PI * 2 + rnd() * 0.4; f.rotation.x = -0.15 - rnd() * 0.35; f.castShadow = true; }
  sombraDeContato(0.5, 0.5, 0.4, g);
  return g;
}

/* ---------- O Builder (corpo novo) ---------- */
// Rosto digital no visor: olhos em arco (sorriso) ou abertos, em ciano
function texRostoNovo(expr) {
  const [c, q] = novoCanvas(512, 256);
  q.fillStyle = '#07080b'; q.fillRect(0, 0, 512, 256);
  const brilho = (x, y, w, h) => { q.save(); q.shadowColor = '#40e8ff'; q.shadowBlur = 26; q.fillStyle = '#7ff3ff'; retanguloRedondo(q, x, y, w, h, Math.min(w, h) / 2); q.fill(); q.restore(); };
  if (expr === 'feliz') { q.save(); q.shadowColor = '#40e8ff'; q.shadowBlur = 26; q.strokeStyle = '#7ff3ff'; q.lineWidth = 26; q.lineCap = 'round'; [170, 342].forEach((x) => { q.beginPath(); q.arc(x, 150, 44, Math.PI * 1.12, Math.PI * 1.88); q.stroke(); }); q.restore(); }
  else { brilho(140, 78, 60, 100); brilho(312, 78, 60, 100); }
  // boquinha
  q.save(); q.shadowColor = '#40e8ff'; q.shadowBlur = 16; q.strokeStyle = '#7ff3ff'; q.lineWidth = 12; q.lineCap = 'round'; q.beginPath(); q.arc(256, 176, 22, 0.25 * Math.PI, 0.75 * Math.PI); q.stroke(); q.restore();
  return c;
}
/* Monta o Builder: corpo robusto, capacete de obra, fones laranja, cinto de ferramentas.
   Devolve as partes que se mexem (cabeça, braços, rosto) para a animação.
   Medidas em metros, já no tamanho final (altura total ~1,05 m sentado no banco alto). */
function montarBuilderNovo() {
  const T = THREE, R = { g: new T.Group() }, casco = ACAB.casco(), graf = ACAB.grafite();
  const corpo = new T.Group(); corpo.position.y = 0.44; R.g.add(corpo); R.corpo = corpo;
  // quadril e tronco (perfil girado: barriga redonda, ombros largos)
  malha(torneado([[0.001, 0], [0.16, 0.0], [0.205, 0.05], [0.225, 0.14], [0.22, 0.24], [0.19, 0.31], [0.12, 0.35], [0.001, 0.36]], 40), casco, 0, 0, 0, corpo).scale.set(1.08, 1, 0.92);
  // painel do peito (grafite) com o selo laranja
  const peito = malha(placaChanfrada(0.2, 0.15, 0.02, 0.05, 0.008), graf, 0, 0.17, 0.19, corpo); peito.rotation.x = Math.PI / 2 - 0.12;
  const selo = malha(new T.CylinderGeometry(0.038, 0.038, 0.012, 6), ACAB.led(1.4), 0, 0.185, 0.207, corpo); selo.rotation.x = Math.PI / 2 - 0.12;
  // cinto de ferramentas (laranja) com bolsinhas
  const cinto = malha(new T.TorusGeometry(0.218, 0.022, 10, 48), ACAB.laranja(), 0, 0.055, 0, corpo); cinto.rotation.x = Math.PI / 2; cinto.scale.set(1.08, 0.92, 1);
  [-0.15, 0.15].forEach((x) => { const b = malha(placaChanfrada(0.07, 0.04, 0.07, 0.015, 0.006), ACAB.laranja(), x, 0.0, 0.17, corpo); b.rotation.y = x > 0 ? -0.6 : 0.6; });
  malha(new T.CylinderGeometry(0.008, 0.008, 0.11, 8), ACAB.metalEscovado(), 0.17, 0.06, 0.15, corpo).rotation.z = 0.3;   // chave de fenda no cinto
  // pescoço
  malha(new T.CylinderGeometry(0.06, 0.07, 0.06, 20), graf, 0, 0.37, 0, corpo);
  // cabeça grande (desenho): esfera achatada, visor preto brilhante na frente
  const cab = new T.Group(); cab.position.y = 0.6; corpo.add(cab); R.cabeca = cab;
  const RC = 0.25;
  malha(new T.SphereGeometry(RC, 64, 44), casco, 0, 0, 0, cab).scale.set(1.12, 0.94, 1.0);
  // moldura do visor (grafite) e visor (com o rosto desenhado)
  const visorGeo = (r, lp, lt) => new T.SphereGeometry(r, 64, 32, Math.PI / 2 - lp / 2, lp, Math.PI / 2 - lt / 2 + 0.04, lt);
  malha(visorGeo(RC * 1.006, 2.2, 1.18), graf, 0, 0, 0, cab).scale.set(1.12, 0.94, 1.0);
  R.texRosto = { normal: texRostoNovo('normal'), feliz: texRostoNovo('feliz') };
  const rostoTx = new T.CanvasTexture(R.texRosto.feliz); rostoTx.encoding = T.sRGBEncoding;
  const visorMat = new T.MeshPhysicalMaterial({ color: 0xffffff, map: rostoTx, emissive: 0xffffff, emissiveMap: rostoTx, emissiveIntensity: 1.25, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.2 });
  const visor = malha(visorGeo(RC * 1.016, 2.0, 1.02), visorMat, 0, 0, 0, cab); visor.scale.set(1.12, 0.94, 1.0); R.visor = visor; R.rostoTx = rostoTx;
  // fones (laranja com tampa branca)
  [-1, 1].forEach((k) => {
    const f = malha(new T.CylinderGeometry(0.075, 0.08, 0.06, 32), ACAB.laranja(), k * RC * 1.1, -0.01, 0, cab); f.rotation.z = Math.PI / 2;
    const t = malha(new T.CylinderGeometry(0.05, 0.058, 0.03, 32), casco, k * (RC * 1.1 + 0.04), -0.01, 0, cab); t.rotation.z = Math.PI / 2;
  });
  // capacete de obra: cúpula amarela, aba, frisos e farolete
  const cap = new T.Group(); cap.position.set(0, 0.06, -0.035); cap.rotation.x = -0.34; cab.add(cap);
  malha(new T.SphereGeometry(RC * 1.07, 64, 24, 0, Math.PI * 2, 0, Math.PI / 2), ACAB.amarelo(), 0, 0.02, 0, cap).scale.set(1.13, 0.92, 1.04);
  const aba = malha(torneado([[RC * 1.04, 0.0], [RC * 1.32, -0.012], [RC * 1.33, -0.004], [RC * 1.06, 0.022]], 64), ACAB.amarelo(), 0, 0.02, 0, cap); aba.scale.set(1.1, 1, 1.05);
  malha(caixaRedonda(0.05, 0.05, RC * 2.05, 0.02, 3), ACAB.amarelo(), 0, RC * 0.83, 0, cap).rotation.x = 0;
  const farol = malha(new T.CylinderGeometry(0.035, 0.04, 0.035, 24), graf, 0, RC * 0.6, RC * 0.88, cap); farol.rotation.x = Math.PI / 2 - 0.5;
  const lamp = new T.Mesh(new T.CircleGeometry(0.028, 24), new T.MeshBasicMaterial({ color: 0xfff4d6, toneMapped: false })); lamp.position.set(0, RC * 0.6 + 0.012, RC * 0.88 + 0.016); lamp.rotation.x = -0.5; cap.add(lamp);
  // braços: ombro grafite, braço branco em cápsula, cotovelo grafite, luva branca grande
  R.bracos = [-1, 1].map((k) => {
    const ombro = new T.Group(); ombro.position.set(k * 0.24, 0.28, 0); corpo.add(ombro);
    malha(new T.SphereGeometry(0.065, 24, 16), graf, 0, 0, 0, ombro);
    const sup = new T.Group(); ombro.add(sup);
    malha(new T.CapsuleGeometry(0.052, 0.1, 6, 20), casco, 0, -0.1, 0, sup);
    const cot = new T.Group(); cot.position.y = -0.18; sup.add(cot);
    malha(new T.SphereGeometry(0.045, 20, 14), graf, 0, 0, 0, cot);
    malha(new T.CapsuleGeometry(0.05, 0.08, 6, 20), casco, 0, -0.08, 0, cot);
    const mao = new T.Group(); mao.position.y = -0.17; cot.add(mao);
    malha(new T.SphereGeometry(0.068, 24, 16), casco, 0, 0, 0, mao).scale.set(1, 0.85, 1.1);
    malha(new T.CapsuleGeometry(0.022, 0.03, 4, 12), casco, -k * 0.05, 0.01, 0.03, mao).rotation.z = k * 0.9;   // polegar
    malha(new T.TorusGeometry(0.058, 0.012, 8, 28), ACAB.laranja(), 0, 0.05, 0, mao).rotation.x = Math.PI / 2;   // punho da luva
    return { ombro, sup, cot, mao };
  });
  // pernas curtas e botas (sola laranja)
  [-1, 1].forEach((k) => {
    const p = new T.Group(); p.position.set(k * 0.1, 0.02, 0); corpo.add(p); R['perna' + k] = p;
    malha(new T.CapsuleGeometry(0.058, 0.12, 6, 18), casco, 0, -0.13, 0, p);
    malha(new T.SphereGeometry(0.05, 18, 12), graf, 0, -0.25, 0, p);
    const bota = malha(caixaRedonda(0.13, 0.11, 0.19, 0.05, 3), graf, 0, -0.36, 0.03, p);
    malha(caixaRedonda(0.135, 0.025, 0.195, 0.012, 2), ACAB.laranja(), 0, -0.365, 0.03, p);
  });
  R.g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return R;
}
// Troca a expressão do Builder (o visor mostra outra imagem)
function rostoDoBuilder(R, expr) { const c = R.texRosto[expr] || R.texRosto.normal; if (R.rostoTx.image !== c) { R.rostoTx.image = c; R.rostoTx.needsUpdate = true; } }

/* ---------- A estação do Builder (aberta, de frente para a câmera) ----------
   Em coordenadas locais: largura no x (3,6 m), fundo no z (2,8 m), o +z olha para a câmera.
   Parede baixa em U atrás (vai baixando para a frente), plataforma com LED laranja na borda,
   mesa no meio com o robô atrás dela, estante e plantas enroladas à esquerda, maquete à direita. */
/* Cores do hub (o Lucas escolheu grafite escuro). Para voltar ao claro, é só trocar estes valores. */
const TEMA_HUB = {
  fundo: 0x141417,                 // o que fica além do piso
  piso: '#26262b', pisoVeio: '#2e2e34', pisoJunta: 'rgba(0,0,0,.45)',   // porcelanato grafite
  plataforma: 0x2f2f35,            // piso de cada estação
  parede: 0x3a3a41, forro: 0x2c2c32, tapete: 0x222227,
};
function montarEstacaoBuilder(pai) {
  const T = THREE, g = new T.Group(); pai.add(g);
  const W = 3.6, D = 2.55, PISO = 0.1;
  // plataforma: placa branca, faixa grafite recuada e o LED laranja no vão
  malha(placaChanfrada(W - 0.08, D - 0.08, 0.035, 0.36, 0.008), ACAB.grafite(), 0, 0, 0, g);
  const ledBase = new T.Mesh(placaChanfrada(W + 0.012, D + 0.012, 0.014, 0.41, 0.004), ACAB.led(1)); ledBase.position.y = 0.03; g.add(ledBase);   /* fita de LED aparecendo em volta, debaixo do piso */
  malha(placaChanfrada(W - 0.03, D - 0.03, PISO - 0.044, 0.39, 0.02), guardado('ac:plataforma', () => new T.MeshPhysicalMaterial({ color: TEMA_HUB.plataforma, roughness: 0.7, clearcoat: 0.15, clearcoatRoughness: 0.45, envMapIntensity: 0.3 })), 0, 0.044, 0, g);
  // tapete interno (grafite suave)
  const tapete = malha(placaChanfrada(2.3, 1.5, 0.008, 0.2, 0.003), guardado('ac:tapete', () => new T.MeshStandardMaterial({ color: TEMA_HUB.tapete, roughness: 0.95 })), 0.1, PISO, 0.15, g); tapete.castShadow = false;

  // parede em U: contorno 2D extrudado para cima; a altura cai para a frente (lados mais baixos)
  const espessura = 0.1, rx = W / 2 - 0.12, zFundo = -D / 2 + 0.12, zFrente = 0.25, raio = 0.7;
  const contorno = (off) => { // caminho do meio da parede, deslocado (dentro/fora)
    const s = []; const R0 = raio - off, x = rx - off, zf = zFundo + off;
    s.push([-x, zFrente]); s.push([-x, zf + R0]);
    for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI / 2; s.push([-x + R0 + Math.cos(a) * R0, zf + R0 + Math.sin(a) * R0]); }
    for (let i = 0; i <= 12; i++) { const a = Math.PI * 1.5 + i / 12 * Math.PI / 2; s.push([x - R0 + Math.cos(a) * R0, zf + R0 + Math.sin(a) * R0]); }
    s.push([x, zFrente]); return s;
  };
  const fora = contorno(0), dentro = contorno(espessura);
  const forma = new T.Shape(); fora.forEach(([x, z], i) => (i ? forma.lineTo(x, -z) : forma.moveTo(x, -z))); [...dentro].reverse().forEach(([x, z]) => forma.lineTo(x, -z)); forma.closePath();
  const parGeo = new T.ExtrudeGeometry(forma, { depth: 1, bevelEnabled: false, curveSegments: 1 }); parGeo.rotateX(-Math.PI / 2);
  // altura: 1,45 m no fundo, cai até 0,7 m na ponta da frente
  const P = parGeo.attributes.position; for (let i = 0; i < P.count; i++) { const z = P.getZ(i), y = P.getY(i); const t = Math.max(0, Math.min(1, (z - (zFundo + raio)) / (zFrente - (zFundo + raio)))); const h = 1.45 - suave(0, 1, t) * 0.75; P.setY(i, y > 0.5 ? h : 0); }
  parGeo.computeVertexNormals();
  const parede = malha(parGeo, guardado('ac:parede', () => new T.MeshPhysicalMaterial({ color: TEMA_HUB.parede, roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.25, envMapIntensity: 0.9 })), 0, PISO, 0, g);
  // forro grafite do lado de dentro (um pouco mais baixo, deixa ver a borda branca em cima)
  const fGeo = (() => { const f2 = contorno(espessura), f3 = contorno(espessura + 0.025); const s = new T.Shape(); f2.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z))); [...f3].reverse().forEach(([x, z]) => s.lineTo(x, -z)); s.closePath(); const geo = new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 1 }); geo.rotateX(-Math.PI / 2); const Q = geo.attributes.position; for (let i = 0; i < Q.count; i++) { const z = Q.getZ(i), y = Q.getY(i); const t = Math.max(0, Math.min(1, (z - (zFundo + raio)) / (zFrente - (zFundo + raio)))); const h = 1.45 - suave(0, 1, t) * 0.75 - 0.08; Q.setY(i, y > 0.5 ? h : 0.02); } geo.computeVertexNormals(); return geo; })();
  malha(fGeo, guardado('ac:forro', () => new T.MeshStandardMaterial({ color: TEMA_HUB.forro, roughness: 0.7, envMapIntensity: 0.6 })), 0, PISO, 0, g);
  // tampa arredondada em cima da parede (tira a cara de chapa cortada)
  const topo = []; fora.forEach(([x, z], i) => { const [xi, zi] = dentro[i]; const mx = (x + xi) / 2, mz = (z + zi) / 2; const t = Math.max(0, Math.min(1, (mz - (zFundo + raio)) / (zFrente - (zFundo + raio)))); topo.push([mx, PISO + 1.45 - suave(0, 1, t) * 0.75, mz]); });
  tuboPorPontos(topo, espessura / 2 + 0.004, ACAB.casco(), g);
  // LED vertical laranja nas duas pontas da parede
  [-1, 1].forEach((k) => { const l = new T.Mesh(caixaRedonda(0.035, 0.6, 0.035, 0.012, 2), ACAB.led(1.8)); l.position.set(k * (rx - espessura / 2), PISO + 0.02, zFrente + 0.02); g.add(l); });

  // etiqueta com o nome, de pé no alto da parede do fundo, inclinada para a câmera
  const etq = new T.Group(); etq.position.set(0, PISO + 1.45 + 0.24, zFundo + 0.08); etq.rotation.x = -0.18; g.add(etq);
  const pil = new T.ExtrudeGeometry(contornoRedondo(1.24, 0.31, 0.155), { depth: 0.04, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 16 }); malha(pil, ACAB.grafite(), 0, 0, -0.05, etq);
  const placa = new T.Mesh(new T.PlaneGeometry(1.24, 0.31), materialDeCanvas(texEtiquetaAgente('Builder', 'capacete'), true, { transparent: true })); placa.position.set(0, 0, 0.0); placa.scale.set(1.0, 1.0, 1); etq.add(placa);
  haste([0, -0.3, -0.04], [0, -0.14, -0.04], 0.02, ACAB.grafite(), etq);

  // painel de planta pendurado na parede do fundo (quadro de cortiça com folhas azuis)
  const quadro = malha(caixaRedonda(0.66, 0.46, 0.03, 0.02, 2), guardado('ac:cortica', () => new T.MeshStandardMaterial({ color: 0xc9a27a, roughness: 0.95 })), 0.6, PISO + 0.8, zFundo + espessura + 0.03, g);
  [[0.46, 1.17, -0.05, 0.26, 0.19], [0.75, 1.13, 0.06, 0.22, 0.17], [0.6, 0.95, 0.02, 0.32, 0.15]].forEach(([x, y, r, w, h]) => { const f = new T.Mesh(new T.PlaneGeometry(w, h), materialDeCanvas(texFolhaPlanta(), false)); f.position.set(x, PISO + y - 0.1, zFundo + espessura + 0.05); f.rotation.z = r; f.receiveShadow = true; g.add(f); });

  // mesa: tampo branco chanfrado, laterais grafite, painel da frente grafite com friso laranja
  const mesa = new T.Group(); mesa.position.set(0.05, PISO - 0.12, -0.05); g.add(mesa);   /* mesa 12 cm mais baixa (proporção do robô); os pés entram no piso */
  malha(placaChanfrada(1.7, 0.72, 0.045, 0.06, 0.012), ACAB.tampo(), 0, 0.72, 0, mesa);
  [-1, 1].forEach((k) => malha(placaChanfrada(0.05, 0.66, 0.72, 0.02, 0.008), ACAB.grafite(), k * 0.8, 0, 0, mesa));
  malha(placaChanfrada(1.56, 0.03, 0.42, 0.01, 0.006), ACAB.grafite(), 0, 0.3, 0.3, mesa);
  const friso = new T.Mesh(new T.BoxGeometry(1.5, 0.012, 0.01), ACAB.led(1.2)); friso.position.set(0, 0.69, 0.33); mesa.add(friso);
  sombraDeContato(2.0, 1.1, 0.35, g, 0.05, -0.05, PISO + 0.004);

  // monitor à esquerda do robô, virado de leve para ele e para a câmera
  const mon = monitorFino(mesa, -0.6, 0.765, -0.05, 0.62, texTelaPlanta(), 0.7);
  // teclado e mouse
  malha(placaChanfrada(0.34, 0.12, 0.014, 0.015, 0.004), ACAB.grafiteClaro(), -0.4, 0.765, 0.22, mesa).rotation.y = 0.5;
  malha(new T.SphereGeometry(0.03, 16, 10), ACAB.grafiteClaro(), -0.18, 0.77, 0.25, mesa).scale.set(0.8, 0.45, 1.2);
  // maquete do prédio (à direita, na mesa): base, três blocos com janelas e um guindaste pequeno
  const maq = new T.Group(); maq.position.set(0.5, 0.765, 0.05); maq.rotation.y = -0.4; mesa.add(maq);
  malha(placaChanfrada(0.42, 0.32, 0.02, 0.03, 0.006), ACAB.grafite(), 0, 0, 0, maq);
  const jan = materialDeCanvas(texJanelas(), false);
  [[-0.08, -0.04, 0.12, 0.12, 0.34], [0.09, 0.02, 0.1, 0.1, 0.22], [-0.02, 0.1, 0.14, 0.08, 0.14]].forEach(([x, z, w, d, h]) => { malha(new T.BoxGeometry(w, h, d), jan, x, 0.02 + h / 2, z, maq); malha(new T.BoxGeometry(w + 0.01, 0.012, d + 0.01), ACAB.casco(), x, 0.02 + h + 0.006, z, maq); });
  const guind = new T.Group(); guind.position.set(0.16, 0.02, -0.1); maq.add(guind);
  haste([0, 0, 0], [0, 0.42, 0], 0.008, ACAB.amarelo(), guind); haste([-0.06, 0.42, 0], [0.2, 0.42, 0], 0.007, ACAB.amarelo(), guind); haste([0.16, 0.42, 0], [0.16, 0.3, 0], 0.002, ACAB.grafite(), guind);
  malha(new T.BoxGeometry(0.04, 0.03, 0.03), ACAB.grafite(), -0.06, 0.41, 0, guind);
  // furadeira laranja e caneca na mesa
  const fur = new T.Group(); fur.position.set(0.3, 0.775, 0.24); fur.rotation.y = 0.9; mesa.add(fur);
  malha(caixaRedonda(0.16, 0.06, 0.05, 0.02, 2), ACAB.laranja(), 0, 0.02, 0, fur); malha(caixaRedonda(0.05, 0.1, 0.045, 0.015, 2), ACAB.grafite(), -0.04, -0.02, 0, fur).rotation.z = 0.25;
  haste([0.08, 0.02, 0], [0.16, 0.02, 0], 0.006, ACAB.metalEscovado(), fur);   /* broca */
  malha(torneado([[0.001, 0], [0.04, 0], [0.042, 0.09], [0.038, 0.09], [0.036, 0.008], [0.001, 0.008]], 24), ACAB.laranja(), 0.7, 0.765, -0.22, mesa);
  // régua triangular
  const reg = new T.Shape(); reg.moveTo(0, 0); reg.lineTo(0.18, 0); reg.lineTo(0, 0.1); reg.closePath(); const regua = malha(new T.ExtrudeGeometry(reg, { depth: 0.004, bevelEnabled: false }), guardado('ac:regua', () => new T.MeshPhysicalMaterial({ color: 0x7fc4ff, roughness: 0.1, transmission: 0, transparent: true, opacity: 0.7 })), 0.22, 0.767, 0.02, mesa); regua.rotation.x = -Math.PI / 2;

  // estante aberta à esquerda (grafite) com pastas, caixas laranja e capacete reserva
  const est = new T.Group(); est.position.set(-1.25, PISO, -0.55); est.rotation.y = 0.5; g.add(est);
  [-1, 1].forEach((k) => malha(placaChanfrada(0.03, 0.36, 1.1, 0.01, 0.004), ACAB.grafite(), k * 0.32, 0, 0, est));
  [0.02, 0.38, 0.74, 1.08].forEach((y) => malha(placaChanfrada(0.68, 0.36, 0.025, 0.01, 0.004), ACAB.grafite(), 0, y, 0, est));
  const lomb = new T.Mesh(new T.BoxGeometry(0.4, 0.28, 0.26), [ACAB.grafite(), ACAB.grafite(), ACAB.grafite(), ACAB.grafite(), materialDeCanvas(texLombadas(['#2f6fd6', '#2f6fd6', '#ff7a1a', '#f2efe6', '#2f6fd6']), false), ACAB.grafite()]); lomb.position.set(-0.1, 0.785 + 0.14, 0); lomb.castShadow = true; est.add(lomb);
  malha(caixaRedonda(0.26, 0.2, 0.28, 0.03, 2), ACAB.laranja(), 0.17, 0.405, 0, est); malha(caixaRedonda(0.26, 0.2, 0.28, 0.03, 2), ACAB.laranja(), -0.12, 0.405, 0, est);
  malha(caixaRedonda(0.5, 0.28, 0.3, 0.02, 2), guardado('ac:papelao', () => new T.MeshStandardMaterial({ color: 0xc49a6c, roughness: 0.9 })), 0, 0.045, 0, est);
  const capRes = malha(new T.SphereGeometry(0.11, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), ACAB.amarelo(), 0.2, 0.765, 0, est); capRes.scale.set(1.1, 0.85, 1); malha(new T.CylinderGeometry(0.15, 0.15, 0.008, 32), ACAB.amarelo(), 0.2, 0.768, 0.01, est);
  malha(caixaRedonda(0.18, 0.1, 0.12, 0.02, 2), ACAB.laranja(), 0.1, 1.105, 0, est);
  vasoComPlanta(est, -0.15, 0, 0.32, 1.105).scale.setScalar(0.7);

  // balde com plantas enroladas (rolos de papel azul e branco), na frente à esquerda
  const balde = new T.Group(); balde.position.set(-1.35, PISO, 0.55); g.add(balde);
  malha(torneado([[0.001, 0], [0.15, 0], [0.17, 0.32], [0.16, 0.32], [0.14, 0.012], [0.001, 0.012]], 32), ACAB.grafite(), 0, 0, 0, balde);
  const rnd = sorteio(7); for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, r = k ? 0.08 : 0; const rolo = malha(new T.CylinderGeometry(0.032, 0.032, 0.62 + rnd() * 0.2, 20), k % 3 === 0 ? guardado('ac:azul', () => new T.MeshStandardMaterial({ color: 0x3d7fe0, roughness: 0.7 })) : ACAB.papel(), Math.cos(a) * r, 0.36, Math.sin(a) * r, balde); rolo.rotation.set(Math.sin(a) * 0.15, 0, Math.cos(a) * 0.15); }
  sombraDeContato(0.5, 0.5, 0.4, balde);
  // caixa de ferramentas laranja no chão, à direita
  const cx = new T.Group(); cx.position.set(1.2, PISO, 0.5); cx.rotation.y = -0.5; g.add(cx);
  malha(caixaRedonda(0.42, 0.2, 0.22, 0.03, 2), ACAB.laranja(), 0, 0, 0, cx); malha(caixaRedonda(0.42, 0.05, 0.22, 0.02, 2), ACAB.grafite(), 0, 0.2, 0, cx);
  haste([-0.12, 0.25, 0], [-0.12, 0.31, 0], 0.012, ACAB.grafite(), cx); haste([0.12, 0.25, 0], [0.12, 0.31, 0], 0.012, ACAB.grafite(), cx); haste([-0.12, 0.31, 0], [0.12, 0.31, 0], 0.012, ACAB.grafite(), cx);
  sombraDeContato(0.7, 0.5, 0.35, cx);
  // plantas: uma grande no canto direito do fundo, uma pequena na mesa
  vasoComPlanta(g, 1.3, -0.7, 0.85, PISO);
  vasoComPlanta(mesa, 0.72, 0.18, 0.25, 0.765).scale.setScalar(0.55);
  // cadeira e o Builder sentado atrás da mesa, de frente para a câmera
  cadeiraGiratoria(g, 0.05, -0.68, 0);
  const R = montarBuilderNovo(); R.g.scale.setScalar(1.35); R.g.position.set(0.05, PISO + 0.46 - 0.44 * 1.35 + 0.02, -0.64); g.add(R.g);
  // pose: sentado (pernas para a frente), braço direito na planta, esquerdo no teclado
  R.perna1.rotation.x = -1.35; R['perna-1'].rotation.x = -1.35;
  R.bracos[0].ombro.rotation.set(-1.3, 0, 0.22); R.bracos[0].cot.rotation.x = -0.3;
  R.bracos[1].ombro.rotation.set(-1.15, 0, -0.18); R.bracos[1].cot.rotation.x = -0.45;
  R.cabeca.rotation.set(-0.32, -0.12, 0);
  // folha de planta na mão direita do robô (o que ele está olhando)
  const folha = new T.Mesh(new T.PlaneGeometry(0.36, 0.27), materialDeCanvas(texFolhaPlanta(), false, { side: T.DoubleSide })); folha.castShadow = true; folha.receiveShadow = true;
  folha.scale.setScalar(1.25); folha.position.set(0.08, PISO - 0.12 + 0.768, -0.2); folha.rotation.set(-Math.PI / 2, 0, 0.12); g.add(folha);
  sombraDeContato(0.9, 0.9, 0.3, g, 0.05, -0.65, PISO + 0.006);
  return { g, robo: R, monitor: mon, W, D };
}
// Tubo que passa por vários pontos (borda de cima da parede)
function tuboPorPontos(pontos, raio, mat, pai) {
  const curva = new THREE.CatmullRomCurve3(pontos.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal');
  return malha(new THREE.TubeGeometry(curva, pontos.length * 3, raio, 12, false), mat, 0, 0, 0, pai);
}

/* ---------- Estúdio da prova visual (Portão 2) ----------
   Abre só o Builder e a estação, com a câmera de cima (ortográfica, ~50° de altura) e a iluminação nova.
   Uso (pelo teste de fotos): provaDoBuilder(elemento) */
function salaDeReflexo(renderer) {
  const T = THREE, cena = new T.Scene();
  const sala = new T.Mesh(new T.BoxGeometry(24, 10, 24), new T.MeshBasicMaterial({ color: 0x2a2a30, side: T.BackSide })); sala.position.y = 4; cena.add(sala);
  const acesa = (cor, k) => { const m = new T.MeshBasicMaterial({ color: cor }); m.color.multiplyScalar(k); return m; };
  [[-5, 8.8, -3], [5, 8.8, -3], [0, 8.8, 4], [-5, 8.8, 5], [5, 8.8, 5]].forEach(([x, y, z]) => { const p = new T.Mesh(new T.BoxGeometry(3.5, 0.2, 1.6), acesa(0xfff3e4, 2.2)); p.position.set(x, y, z); cena.add(p); });
  const jan = new T.Mesh(new T.PlaneGeometry(20, 5), acesa(0xfff0e0, 1.4)); jan.position.set(0, 3.5, -11.9); cena.add(jan);
  const lado = new T.Mesh(new T.PlaneGeometry(20, 4), acesa(0xdfe8ff, 0.9)); lado.position.set(-11.9, 3.5, 0); lado.rotation.y = Math.PI / 2; cena.add(lado);
  const chao = new T.Mesh(new T.PlaneGeometry(24, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x3a3a40 })); chao.position.y = -0.9; cena.add(chao);
  const pm = new T.PMREMGenerator(renderer); const env = pm.fromScene(cena, 0.03).texture; pm.dispose(); return env;
}
function provaDoBuilder(el, opcoes) {
  const T = THREE, o = Object.assign({ elevacao: 45, giro: -10, zoom: 1 }, opcoes || {});
  if (!GEO.caixa) geometrias();
  THREE.ColorManagement.legacyMode = false;   /* as cores em hexadecimal são sRGB: sem isto tudo sai desbotado */
  const W = el.clientWidth, H = el.clientHeight;
  const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(W, H);
  renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.physicallyCorrectLights = false;
  el.appendChild(renderer.domElement);
  const cena = new T.Scene(); cena.background = new T.Color(TEMA_HUB.fundo); cena.environment = salaDeReflexo(renderer);
  // chão do hub: porcelanato claro em placas grandes, com leve reflexo
  const [c, q] = novoCanvas(1024, 1024); q.fillStyle = TEMA_HUB.piso; q.fillRect(0, 0, 1024, 1024); const rnd = sorteio(3);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { { const v = 40 + rnd() * 6; q.fillStyle = `rgba(${v},${v},${v + 5},0.6)`; }   /* placas quase iguais (variar demais deixa o chão manchado) */ q.fillRect(x * 256 + 2, y * 256 + 2, 252, 252); }
  q.strokeStyle = TEMA_HUB.pisoJunta; q.lineWidth = 3; for (let k = 0; k <= 4; k++) { q.beginPath(); q.moveTo(k * 256, 0); q.lineTo(k * 256, 1024); q.stroke(); q.beginPath(); q.moveTo(0, k * 256); q.lineTo(1024, k * 256); q.stroke(); }
  const txChao = new T.CanvasTexture(c); txChao.wrapS = txChao.wrapT = T.RepeatWrapping; txChao.repeat.set(4, 4); txChao.encoding = T.sRGBEncoding; txChao.anisotropy = 8;
  const chao = new T.Mesh(new T.PlaneGeometry(16, 16).rotateX(-Math.PI / 2), new T.MeshPhysicalMaterial({ map: txChao, roughness: 0.78, clearcoat: 0.12, clearcoatRoughness: 0.5, envMapIntensity: 0.25 })   /* chão escuro brilhante reflete a luz de trás e vira um véu claro */); chao.receiveShadow = true; cena.add(chao);
  // trilha de LED no chão indo para o centro do hub (como as rotas entre estações)
  const trilha = new T.Mesh(new T.PlaneGeometry(0.05, 3).rotateX(-Math.PI / 2), ACAB.led(1.3)); trilha.position.set(0.05, 0.004, 3.1); cena.add(trilha);
  // luzes: céu claro, principal quente com sombra macia, preenchimento frio, contorno de trás
  cena.add(new T.HemisphereLight(0xf2eee8, 0x2a2630, 0.35));
  const sol = new T.DirectionalLight(0xfff1e2, 1.7); sol.position.set(-4, 9, 6); sol.castShadow = true;
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 30 }); sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0004; sol.shadow.normalBias = 0.02; sol.shadow.radius = 3; cena.add(sol);
  const prench = new T.DirectionalLight(0xdde6ff, 0.35); prench.position.set(6, 5, 4); cena.add(prench);
  const contra = new T.DirectionalLight(0xcdd8ff, 0.55); contra.position.set(2, 6, -8); cena.add(contra);
  const est = montarEstacaoBuilder(cena);
  [[-1.75, 0.9], [1.75, 0.9], [0, 1.4]].forEach(([x, z]) => { const l = new T.PointLight(0xff7a1a, 0.35, 2.2, 2); l.position.set(x, 0.25, z); cena.add(l); });   /* o LED tinge o chão em volta */
  // câmera ortográfica de cima (elevação e giro em graus), enquadrando a estação inteira
  const asp = W / H, alt = 2.6 / o.zoom, cam = new T.OrthographicCamera(-alt * asp, alt * asp, alt, -alt, 0.1, 100);
  const el_ = o.elevacao * GRAU, gi = o.giro * GRAU, dist = 30, alvo = new T.Vector3(0, 0.55, -0.1);
  cam.position.set(alvo.x + Math.sin(gi) * Math.cos(el_) * dist, alvo.y + Math.sin(el_) * dist, alvo.z + Math.cos(gi) * Math.cos(el_) * dist); cam.lookAt(alvo);
  // vida mínima: respira, pisca, mexe a cabeça (para a foto e para ver se está vivo)
  let t0 = performance.now(), parar = false;
  const quadro = () => {
    if (parar) return; const t = (performance.now() - t0) / 1000, R = est.robo;
    R.corpo.position.y = 0.44 + Math.sin(t * 2.2) * 0.008; R.cabeca.rotation.y = -0.12 + Math.sin(t * 0.7) * 0.08;
    rostoDoBuilder(R, (t % 4) < 3.85 ? 'feliz' : 'normal');
    renderer.render(cena, cam); requestAnimationFrame(quadro);
  };
  renderer.render(cena, cam); requestAnimationFrame(quadro);
  return { renderer, cena, cam, est, parar: () => { parar = true; } };
}
