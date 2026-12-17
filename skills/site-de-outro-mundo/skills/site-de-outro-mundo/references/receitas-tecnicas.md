# Receitas técnicas

Peças prontas para montar a experiência. Ajuste ao caso; não cole tudo.

## 0. Projeto (Vite, várias abas, transição entre páginas)
```bash
npm create vite@latest site -- --template vanilla
cd site && npm i three gsap lenis matter-js @fontsource-variable/<fonte-da-marca>   # fontes também pelo npm, nunca por link do Google Fonts
```
`vite.config.js`, uma entrada por aba:
```js
import { resolve } from "path";
export default { build: { rollupOptions: { input: {
  inicio: resolve(__dirname, "index.html"),
  produtos: resolve(__dirname, "produtos.html"),
  sobre: resolve(__dirname, "sobre.html"),
  contato: resolve(__dirname, "contato.html"),
} } } };
```
Transição suave entre as abas, sem framework (navegadores Chromium); nos outros, a navegação é normal:
```css
@view-transition { navigation: auto; }
.logo-menu { view-transition-name: logo; }   /* o logo "viaja" de uma página para a outra */
```
O menu, o rodapé e as cores ficam num `comum.css` e num `menu.js`, importados por todas as páginas.

## 1. Rolagem macia + animações presas à rolagem
```js
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!parado) {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
```

**Regras oficiais do GSAP que evitam erro** (github.com/greensock/gsap-skills):
- Separe celular, computador e movimento reduzido com `gsap.matchMedia()`, nunca com um `matchMedia` lido uma vez só. Ao virar o celular ou mudar a preferência, o GSAP desfaz sozinho as animações daquele caso:
```js
const mm = gsap.matchMedia();
mm.add({ computador: "(min-width: 800px)", celular: "(max-width: 799px)", reduzido: "(prefers-reduced-motion: reduce)" }, (ctx) => {
  const { computador, reduzido } = ctx.conditions;
  if (reduzido) return;                       // página parada e completa
  gsap.from(".heroi h1", { autoAlpha: 0, y: computador ? 80 : 40, duration: .9, ease: "power3.out" });
});
```
- Chame `ScrollTrigger.refresh()` depois de `document.fonts.ready` e de carregar os quadros do herói.
- Crie os gatilhos na ordem em que aparecem na página (ou use `refreshPriority`).
- O ScrollTrigger vai na timeline, nunca num tween filho dela. Use `scrub` ou `toggleActions`, nunca os dois. Não anime o elemento fixado (`pin`), só os filhos.
- Nada de `markers` na entrega.
- **Três linhas que as demos premium sempre têm:** `ScrollTrigger.config({ ignoreMobileResize: true })` (a barra do navegador no celular não refaz tudo), `history.scrollRestoration = "manual"` com `scrollTo(0, 0)` no início de site com filme preso, e o Lenis desligado no toque (`(hover: none) and (pointer: coarse)`): no dedo a rolagem é a nativa. Detalhes na receita 29.

## 2. Sequência de quadros no canvas (o "3D" que é vídeo)
Quadros gerados por `fatiar_video.sh` em `public/quadros/heroi/` e `public/quadros/heroi-celular/`.
```js
const celular = matchMedia("(max-width: 700px)").matches;
const pasta = celular ? "/quadros/heroi-celular" : "/quadros/heroi";
const TOTAL = 96;                          // o número que o fatiar_video.sh mostrou
const tela = document.querySelector("#heroi canvas"), ctx = tela.getContext("2d");
const quadros = Array.from({ length: TOTAL }, (_, i) => { const im = new Image(); im.src = `${pasta}/q_${String(i + 1).padStart(4, "0")}.webp`; return im; });
const estado = { q: 0 };
function medir() { const d = Math.min(2, devicePixelRatio); tela.width = tela.clientWidth * d; tela.height = tela.clientHeight * d; desenhar(); }
function desenhar() {
  const im = quadros[Math.round(estado.q)]; if (!im.complete || !im.naturalWidth) return;
  const r = Math.max(tela.width / im.naturalWidth, tela.height / im.naturalHeight);   // "cover"
  const w = im.naturalWidth * r, h = im.naturalHeight * r;
  ctx.drawImage(im, (tela.width - w) / 2, (tela.height - h) / 2, w, h);
}
quadros[0].onload = medir; addEventListener("resize", medir);
gsap.to(estado, { q: TOTAL - 1, snap: "q", ease: "none", onUpdate: desenhar,
  scrollTrigger: { trigger: "#heroi", start: "top top", end: "+=300%", scrub: 0.5, pin: true } });
```
Com movimento reduzido, mostre só o último quadro como imagem fixa.

**Carga:** para mais de 40 quadros, use a receita 24 (do grosso para o fino, com `manifest.json`). No máximo 120 quadros por capítulo e versão de celular com metade da resolução.

## 3. Clicar num objeto 3D e a câmera voar até ele (estádio, prédio, mapa)
```js
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
const cena = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 500);
const render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
render.setPixelRatio(Math.min(2, devicePixelRatio)); render.setSize(innerWidth, innerHeight);
document.querySelector("#palco").appendChild(render.domElement);
const controle = new OrbitControls(camera, render.domElement); controle.enableDamping = true;
const clicaveis = [];   // cada objeto clicável: userData = { vista: Vector3 (onde a câmera para), olhar: Vector3 (para onde olha), nome }
const raio = new THREE.Raycaster(), ponteiro = new THREE.Vector2();
render.domElement.addEventListener("click", (e) => {
  const r = render.domElement.getBoundingClientRect();
  ponteiro.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raio.setFromCamera(ponteiro, camera);
  const alvo = raio.intersectObjects(clicaveis, false)[0]; if (alvo) voarPara(alvo.object);
});
function voarPara(obj) {
  const { vista, olhar } = obj.userData;
  gsap.to(camera.position, { x: vista.x, y: vista.y, z: vista.z, duration: 1.8, ease: "power3.inOut" });
  gsap.to(controle.target, { x: olhar.x, y: olhar.y, z: olhar.z, duration: 1.8, ease: "power3.inOut" });
}
render.setAnimationLoop(() => { controle.update(); render.render(cena, camera); });
```
Para objetos repetidos (milhares de poltronas, pontos no mapa), use `THREE.InstancedMesh`: um só desenho para todos.

**Reserva em camadas:** a foto real fica por baixo do canvas (não trocada por script), e o 3D só carrega depois que a página fica interativa. Se o 3D falhar, a foto já está lá. Comprima o modelo antes:
```bash
npx @gltf-transform/cli optimize modelo.glb modelo-leve.glb --compress draco --texture-compress webp
```
Depois de montar, tire print: o objeto tem de estar visível, proporcional e inteiro.

## 4. Arrastar com física (montar o prato, carregar o caminhão)
```js
import Matter from "matter-js";
const { Engine, Bodies, Composite, Mouse, MouseConstraint, Runner } = Matter;
const motor = Engine.create(), area = document.querySelector("#mesa");
const W = area.clientWidth, H = area.clientHeight;
Composite.add(motor.world, [Bodies.rectangle(W / 2, H + 30, W, 60, { isStatic: true })]);  // chão
const pecas = [...area.querySelectorAll(".peca")].map((el, i) => {
  const c = Bodies.rectangle(80 + i * 90, -100 * i, el.offsetWidth, el.offsetHeight, { restitution: 0.35, friction: 0.6 });
  Composite.add(motor.world, c); return { el, c };
});
Composite.add(motor.world, MouseConstraint.create(motor, { mouse: Mouse.create(area) }));
Runner.run(Runner.create(), motor);
(function quadro() {
  for (const { el, c } of pecas) el.style.transform = `translate(${c.position.x - el.offsetWidth / 2}px,${c.position.y - el.offsetHeight / 2}px) rotate(${c.angle}rad)`;
  requestAnimationFrame(quadro);
})();
```

## 5. Antes e depois (deslizar)
```html
<div class="comparar"><img src="antes.webp" alt="Antes"><img class="depois" src="depois.webp" alt="Depois">
  <input type="range" min="0" max="100" value="50" aria-label="Comparar antes e depois"></div>
<style>.comparar{position:relative}.comparar img{display:block;width:100%}.comparar .depois{position:absolute;inset:0;clip-path:inset(0 0 0 var(--x,50%))}
.comparar input{position:absolute;inset:0;width:100%;opacity:0;cursor:ew-resize}</style>
<script>document.querySelectorAll(".comparar input").forEach((i) => i.addEventListener("input", () => i.parentElement.style.setProperty("--x", i.value + "%")));</script>
```

## 6. Embalagem que inclina com o ponteiro (vitrine de produto)
Só ligue efeitos de ponteiro onde há mouse de verdade: `matchMedia("(hover: hover) and (pointer: fine)").matches`. Para seguir o ponteiro sem travar, use `gsap.quickTo(elemento, "x", { duration: .4, ease: "power3" })`. No hover, o elemento fica parado e o filho se mexe (senão a área do hover foge do mouse).
```js
palco.addEventListener("pointermove", (e) => {
  const r = palco.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  produto.style.transform = `perspective(1100px) rotateY(${x * 30}deg) rotateX(${-y * 20}deg) translateZ(30px)`;
});
palco.addEventListener("pointerleave", () => (produto.style.transform = ""));
```
Com um brilho por cima (`linear-gradient` branco a 20%, que acompanha o `x`), parece uma embalagem real sob a luz.

## 7. Abertura com o logo (marca em primeiro lugar)
- **Logo em SVG:** desenhe o contorno e depois preencha.
```css
.abertura path{stroke:currentColor;stroke-width:2;fill:transparent;stroke-dasharray:var(--len);stroke-dashoffset:var(--len);animation:traco 1.4s ease forwards,cor .5s 1.2s forwards}
@keyframes traco{to{stroke-dashoffset:0}} @keyframes cor{to{fill:var(--cor)}}
```
```js
document.querySelectorAll(".abertura path").forEach((p) => p.style.setProperty("--len", p.getTotalLength()));
```
- **Logo em imagem:** revele com máscara (`clip-path: inset(0 100% 0 0)` → `inset(0)`) e uma leve subida.
- A abertura dura no máximo 1,8 s, só acontece na primeira visita da sessão, e um clique pula.
- **Quando o cliente tem um número real de processo** (horas de fermentação, temperatura de torra, prazo de entrega), use a receita 25: a abertura conta esse número. Esta receita fica para quem só tem o logo.

## 8. Entradas com "mola"
```css
.entra{transition:transform .9s cubic-bezier(.34,1.5,.5,1),opacity .5s}
.entra.fora{transform:translateY(60px) scale(.9);opacity:0}
```
**O estado escondido nasce no JavaScript, nunca numa classe escrita no HTML:** se o script falhar, a página aparece inteira. Com GSAP, prefira `gsap.from(alvos, { autoAlpha: 0, y: 40 })` e `ScrollTrigger.batch()` no lugar do `IntersectionObserver`.

**Use em um momento por aba, não em toda seção.** "Surge e sobe" em tudo é marca de página feita por IA. O movimento que acontece sozinho fica para o momento que importa; o resto responde ao toque da pessoa. Para revelar esse momento na rolagem, use `IntersectionObserver` e tire a classe `fora` quando o elemento aparecer.

**Tempos:** microinteração de 150 a 300 ms, troca de aba de 300 a 400 ms. Título e troca de cena são mais lentos (0,95 a 1,25 s), e a saída é sempre mais curta que a entrada: veja as curvas da casa na receita 27. Anime só `transform` e `opacity`, nunca `transition: all`. Entrada com ease-out, saída com ease-in.

## 9. Desempenho
- Fotos em WebP; no herói, `fetchpriority="high"`; no resto, `loading="lazy"`.
- **Nunca mostre uma imagem maior que o tamanho original dela.** No CSS, `max-width` igual à largura real dividida por 2 (telas retina).
- Quadros de sequência: do grosso para o fino (receita 24). A página libera com 1 em cada 8 quadros, e o resto chega enquanto a pessoa olha a abertura.
- **Orçamento por mecânica:** site de 3D leve ou código fica até 7 MB no total; site com matéria filmada presa à rolagem pode ter de 25 a 45 MB, **mas a primeira tela continua com até 3 MB** e o filme carrega por capítulo.
- Three.js: `setPixelRatio(Math.min(2, devicePixelRatio))`; pare o desenho quando a seção sair da tela.
- Fontes: no máximo 2 famílias, em woff2, instaladas pelo npm (`@fontsource-variable/...`) ou servidas da pasta `public/fontes` com `font-display: swap`.
- **Reserve o espaço** de toda imagem, vídeo e canvas com `width`/`height` ou `aspect-ratio`, para a página não pular (CLS até 0,1).
- A imagem da abertura com `<link rel="preload">` e `fetchpriority="high"`, nunca `loading="lazy"`. As outras com `srcset` (LCP até 2,5 s no celular).
- **No toque do gesto, responda na tela no mesmo quadro** e jogue o cálculo pesado para o `requestAnimationFrame` seguinte. Nenhuma tarefa acima de 50 ms (INP até 200 ms).
- Vídeo em loop com mais de 5 s tem botão de pausa e para quando sai da tela:
```js
new IntersectionObserver(([e]) => e.isIntersecting ? video.play() : video.pause()).observe(video);
```
- Com `prefers-reduced-motion`, nada de Lenis, nada de quique, imagem final parada.

## 10. Efeito realista por cima da página (respingo, calda, água pulando)
Gere um vídeo curto (3 a 6 s, câmera lenta, fundo liso de uma cor só, a mesma luz das outras peças). Tire o fundo e fatie com transparência:
```bash
# fundo verde liso -> transparente, 24 quadros por segundo, 1200 px
ffmpeg -i respingo.mp4 -vf "chromakey=0x00ff00:0.12:0.05,fps=24,scale=1200:-1" -pix_fmt yuva420p -c:v libwebp -lossless 0 -q:v 80 public/quadros/respingo/q_%04d.webp
```
Toque os quadros num `<canvas>` posicionado sobre a peça (mesma lógica da receita 2, mas por tempo, não por rolagem):
```js
function tocar(quadros, tela, fps = 24) {
  const ctx = tela.getContext("2d"); let i = 0;
  const passo = () => { ctx.clearRect(0, 0, tela.width, tela.height); ctx.drawImage(quadros[i], 0, 0, tela.width, tela.height);
    if (++i < quadros.length) setTimeout(() => requestAnimationFrame(passo), 1000 / fps); else ctx.clearRect(0, 0, tela.width, tela.height); };
  passo();
}
```
Com movimento reduzido, não toque: mostre só o estado final.

**Quando a matéria é a cena, e não um enfeite por cima**, use a receita 31 (capítulo de matéria em tela cheia). Esta receita fica para o respingo pequeno sobre a peça.

## 11. Peça que pousa com peso (bola no copo, produto na mesa)
A peça é uma imagem com fundo transparente gerada na mesma sessão. O peso vem de três coisas juntas: a sombra de contato, o achatamento na chegada e o quique curto.
```css
.peca { filter: drop-shadow(0 10px 12px rgba(40, 20, 10, .28)); }        /* sombra própria */
.peca::after { content: ""; position: absolute; left: 12%; right: 12%; bottom: -6%; height: 14%;
  border-radius: 50%; background: radial-gradient(rgba(0,0,0,.35), transparent 70%); }   /* sombra de contato */
```
```js
peca.animate([
  { transform: "translateY(-180px) scale(.92)" },
  { transform: "translateY(0) scale(1.06, .9)", offset: .7 },              /* chega e achata */
  { transform: "translateY(-10px) scale(.98, 1.03)", offset: .85 },        /* quique curto */
  { transform: "translateY(0) scale(1)" }
], { duration: 700, easing: "cubic-bezier(.2,.7,.3,1)" });
```
Quando várias peças se empilham, cada uma assenta um pouco dentro da de baixo (sobreposição de 25 a 35%) e gira de leve (±6°), para não parecer pilha de adesivos.

## 12. Tipografia que se ajusta sozinha
```css
h1, h2 { font-size: clamp(2.4rem, 5vw + 1rem, 7rem); line-height: 1; letter-spacing: -.03em; text-wrap: balance; }
p { max-width: 65ch; line-height: 1.6; }
body { font-size: 1rem; }                      /* nunca menos de 16 px no celular */
.preco, .medida, .quantidade { font-variant-numeric: tabular-nums; }
```
Escreva `10&nbsp;kg` (o número não se separa da unidade) e use "…" de verdade.

O `clamp()` vale para títulos. A **palavra gigante de exibição** (abertura e tela de produto) é medida pela tinta da fonte: receita 18.

## 13. Celular: polegar, alvos e tela cheia de verdade
```css
.heroi { min-height: 100dvh; }                 /* dvh: a barra do navegador não corta a abertura */
a, button { min-height: 44px; touch-action: manipulation; }
.acao-fixa { position: fixed; inset: auto 0 0; padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
```
Nunca `maximum-scale=1` no viewport: a pessoa precisa poder dar zoom.

**Celular se decide pela forma da tela, não só pela largura:** `(max-width: 759px), (aspect-ratio <= 4/5)`. Tablet em pé recebe o layout do celular (receita 29).

## 14. Formulário de pedido ou orçamento sem sistema ligado
O site não tem servidor: o formulário monta a mensagem e abre o WhatsApp (ou o e-mail) da empresa.
```js
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const texto = `Olá! Sou ${d.get("nome")}, de ${d.get("cidade")}.\n${d.get("mensagem")}`;
  location.href = `https://wa.me/55${NUMERO_DA_EMPRESA}?text=${encodeURIComponent(texto)}`;   // número do raio-x
});
```
- Peça só o que a empresa usa para responder. Uma coluna, rótulo sempre visível, `type`, `inputmode` e `autocomplete` certos.
- O erro aparece ao lado do campo, sem apagar o que foi digitado. Mais de 5 campos: em etapas, com "passo 2 de 3".
- Depois do envio, diga o próximo passo. Prazo de resposta só se a empresa declarar.

## 15. Escolha no endereço (para mandar no WhatsApp)
O filtro do catálogo e o resultado do simulador vão para o endereço (`?categoria=bebidas`, `?mix=…&cx=12`). O mesmo link reabre o mesmo resultado e pode ir para o sócio ou o comprador.
```js
const url = new URL(location); url.searchParams.set("categoria", valor); history.replaceState(null, "", url);
// ao abrir a página: const inicial = new URL(location).searchParams.get("categoria");
```

## 16. Estados que ninguém pede
- **Busca vazia:** "Nenhum produto com 'xyz'. Limpar busca" (o botão limpa).
- **Formulário:** enviando, enviado e erro anunciados em `role="status"`.
- **Simulador com regra em branco:** mostra "[confirmar com a empresa]", nunca 0.
- **Erro de carregamento** do 3D ou do vídeo: a foto de reserva aparece sem aviso técnico.

## 17. Plugins do GSAP (todos grátis no pacote `gsap` do npm)
Não precisa de token nem `.npmrc`.
- **Catálogo com filtro que reorganiza sem pular:** `const estado = Flip.getState(".item"); /* filtra */ Flip.from(estado, { duration: .5, ease: "power2.inOut", absolute: true });`
- **Girar ou arrastar com inércia** (roda de produtos, caminhão que enche): `Draggable.create(".roda", { type: "rotation", inertia: true })` com o `InertiaPlugin` registrado.
- **Título que entra em partes:** `SplitText.create("h1", { type: "lines", aria: "auto", autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 100, stagger: .08 }) })`. O `aria: "auto"` mantém o título legível para leitor de tela.
- Registre cada um: `gsap.registerPlugin(Flip, Draggable, InertiaPlugin, SplitText, ScrollTrigger)`.

---

# Receitas do padrão vitrine (lidas no código das demos premium, 15/12/2026)
Código próprio, escrito a partir do que as demos fazem. Os números de tempo e de peso são medidas, não chute. Nada foi copiado delas.

## 18. Palavra gigante que encosta nas duas bordas (medida, não chutada)
O "15 a 20 vw" erra por fonte: cada letra tem uma sobra lateral diferente, e a palavra nunca encosta de verdade. Meça a tinta da palavra com o `canvas` e calcule o tamanho que faz a tinta ocupar a largura exata.
```js
const regua = document.createElement("canvas").getContext("2d");
function encaixar(el, { familia, peso = 700, estilo = "normal", folga = 8 }) {
  regua.font = `${estilo} ${peso} 100px ${familia}`;           // mede a 100 px e escala
  const t = regua.measureText(el.textContent.trim());
  const tinta = t.actualBoundingBoxLeft + t.actualBoundingBoxRight; // largura da tinta, sem a sobra lateral
  const largura = el.parentElement.clientWidth - folga * 2;
  const tam = (100 * largura) / tinta;
  el.style.fontSize = `${tam}px`;
  el.style.marginLeft = `${folga + (t.actualBoundingBoxLeft * tam) / 100}px`; // a primeira letra encosta na folga
  el.style.whiteSpace = "nowrap";
}
await document.fonts.load('700 100px "Fonte-da-marca"');        // mede só depois da fonte carregada
encaixar(document.querySelector(".palavra"), { familia: '"Fonte-da-marca"' });
addEventListener("resize", () => encaixar(document.querySelector(".palavra"), { familia: '"Fonte-da-marca"' }));
```
- Folga de 6 a 10 px no celular e cerca de 0,6% da largura no computador.
- O nome de cada produto (receita 22) usa a mesma conta, com teto de 34% da altura da tela para não engolir a foto.
- **Letras que crescem como massa:** quebre a palavra em `<span>` por letra (o texto inteiro fica num `.sr-only` para o leitor de tela) e anime `scaleY` de 0,6 a 1 com `transform-origin` na linha de base, ordem aleatória, 1 s, curva com leve passada do ponto (`M0,0 C0.14,0 0.2,1.09 0.4,1.085 C0.56,1.08 0.6,0.976 0.74,0.982 C0.86,0.988 0.9,1 1,1` no `CustomEase`). Para sair, `scaleY` até 0 em 0,38 s.

## 19. Um palco só: o produto atravessa o site inteiro
Em vez de várias seções presas, uma seção presa (`pin`) longa, medida em "telas" (ex.: 13,5 telas). A rolagem vira um relógio `s` de 0 a 13,5, e cada cena é um intervalo desse relógio. A peça (a pizza, o copinho, a embalagem) é **um único elemento** que vai de cena em cena: do herói ao cardápio, ao forno, à caixa, ao pedido.
```js
const CENAS = { heroi: [0, 1], corte: 0.95, cardapio: [1.9, 5.65], forno: [6.1, 7.95], caixa: [10.05, 10.7], fim: 13.5 };
const lim = (x) => Math.min(1, Math.max(0, x));
const faixa = (s, a, b) => lim((s - a) / (b - a));
const suave = (x) => (x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const mistura = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, d: a.d + (b.d - a.d) * k, giro: a.giro + (b.giro - a.giro) * k });

let alvo = 0, s = 0, poses;                       // poses = posições calculadas do layout (refaça no resize)
ScrollTrigger.create({ trigger: ".palco", start: "top top", end: () => `+=${CENAS.fim * innerHeight}`,
  pin: true, invalidateOnRefresh: true, onUpdate: (st) => (alvo = st.progress * CENAS.fim) });

gsap.ticker.add((_, dt) => {
  const k = 1 - (1 - (celular ? 0.13 : 0.16)) ** Math.min(4, dt / 16.67);   // suaviza igual em 60 e 120 Hz
  s += (alvo - s) * k;
  let p = mistura(poses.heroi, poses.centro, suave(faixa(s, ...CENAS.heroi)));
  p = mistura(p, poses.forno, suave(faixa(s, ...CENAS.forno)));
  peca.style.transform = `translate3d(${p.x - p.d / 2}px, ${p.y - p.d / 2}px, 0) scale(${p.d / TAM}) rotate(${p.giro}deg)`;
  disparos(s);                                     // eventos por limiar (abaixo)
});
```
- **Duas velocidades:** o que é viagem (a peça andando, a janela mudando de forma) acompanha a rolagem; o que é acontecimento (o corte em fatias, o título que entra, o contador de 0 a 90 s) **dispara ao cruzar o limiar e toca no próprio tempo** (0,9 a 1,1 s). Assim o texto nunca fica pela metade.
- **Modo pressa:** meça a velocidade do relógio; acima de ~2,5 telas por segundo, saídas duram 0,12 s e entradas não começam. Quem rola rápido não vê nada atrasado.
- **Poses vêm do layout:** calcule cada pose (x, y, diâmetro, giro) a partir das medidas da tela no `resize` e no `ScrollTrigger.refresh`, com regras próprias para celular (no celular a peça do herói tem 1,36 × a largura e vaza pelos lados).
- **Menu e Tab levam ao tempo certo:** cada item do menu guarda o `s` do capítulo e chama `lenis.scrollTo(inicio + s * innerHeight, { duration: 1.8 })`. Na tecla Tab, leve ao próximo capítulo e foque o botão dele só quando ficar visível.
- Com movimento reduzido: o palco e as cenas continuam; os disparos viram corte seco (duração 0) e não há Lenis.

## 20. Janela que troca de matéria (arco do forno → cartão → caixa)
A troca de material entre seções não é um corte de cor: é uma janela que muda de forma e, dentro dela, camadas de matéria que sobem uma sobre a outra.
```js
// cada forma: lados (px) + raios horizontais e verticais dos 4 cantos
const arco   = { l, r, t, b, rx: [w/2, w/2, 6, 6], ry: [h*.8, h*.8, 6, 6] };   // boca do forno
const cartao = { l: 12, r: W-12, t: 84, b: H-12, rx: [24,24,24,24], ry: [24,24,24,24] };
const caixa  = { l: cx-q, r: cx+q, t: cy-q, b: cy+q, rx: [8,8,8,8], ry: [8,8,8,8] };
const mix = (a, b, k) => ({ ...Object.fromEntries(["l","r","t","b"].map((n) => [n, a[n] + (b[n]-a[n]) * k])),
  rx: a.rx.map((v, i) => v + (b.rx[i]-v) * k), ry: a.ry.map((v, i) => v + (b.ry[i]-v) * k) });
function janela(f) {
  janelaEl.style.clipPath = `inset(${f.t}px ${W - f.r}px ${H - f.b}px ${f.l}px round ${f.rx.join("px ")}px / ${f.ry.join("px ")}px)`;
}
// no relógio da receita 19:
const abre = suave(faixa(s, 8, 8.7)), fecha = suave(faixa(s, 9.65, 10.3));
janela(fecha > 0 ? mix(cartao, caixa, fecha) : mix(arco, cartao, abre));
camadaMassa.style.transform = `translateY(${(1 - suave(faixa(s, 8.05, 8.65))) * 100}%)`;
camadaKraft.style.transform = `translateY(${(1 - suave(faixa(s, 9.67, 10.2))) * 100}%)`;
```
- **O fundo da página muda de cor pela matéria, por interpolação de uma rampa**, não por troca: creme da farinha → tostado → marrom da casca → preto do forno (4 cores tiradas das fotos). Ao passar de 50% da rampa, o menu troca para o tema escuro (`data-theme`).
- As camadas internas são fotos reais (forno aceso, miolo da massa, papel kraft, fundo da caixa). A luz do forno (`--lit`) acende com a rampa.
- Na sorveteria: vitrine (vidro gelado) → balcão de mármore → copinho → embalagem para viagem. Na indústria: galpão → bancada → caixa de expedição.

## 21. Seção que chega com borda de matéria (curva ou papel rasgado)
**Curva que assenta:** a seção seguinte sobe com o topo em arco e fica reta ao encostar no topo da tela.
```js
function chegaCurva(sec, alturaVh = celular ? 18 : 30) {
  ScrollTrigger.create({ trigger: sec, start: "top bottom", end: "top top", onUpdate: ({ progress }) => {
    const r = alturaVh * (1 - suave(progress));
    sec.style.clipPath = r < .05 ? "none" : `inset(0 round 50% 50% 0 0 / ${r}vh ${r}vh 0 0)`;
  } });
}
document.querySelectorAll("[data-chega]").forEach((s) => chegaCurva(s));
```
**Papel rasgado** (cardápio, embalagem, comanda): a borda é uma faixa repetida com três imagens geradas uma vez (a forma do rasgo como máscara, a luz da fibra e a sombra), mais um grão leve.
```css
.rasgo { position: relative; height: 48px; }
.rasgo::before { content: ""; position: absolute; inset: 0; background: url(/img/rasgo-sombra.webp) top / auto 100% repeat-x; }
.rasgo::after  { content: ""; position: absolute; inset: 0;
  background: url(/img/rasgo-luz.webp) top / auto 100% repeat-x, url(/img/grao.webp) 0 0 / 300px, var(--papel);
  background-blend-mode: normal, soft-light;
  mask: url(/img/rasgo-forma.webp) top / auto 100% repeat-x; }
```
As três peças do rasgo saem de uma foto real de papel rasgado (ou do Nim, com fundo liso), recortadas em faixas de 1 a 2 KB cada. O mesmo rasgo, em 14 px, vira o sublinhado dos links.

## 22. Uma tela por produto: um gesto, um passo
A seção fica presa e cada produto ocupa um passo. O passo não depende de quanto a pessoa rolou, e sim de ela ter feito **um gesto deliberado**.
```js
// fila: nunca pula dois passos de uma vez e respeita um tempo mínimo entre trocas
function fila(aplicar, minimo = 0.65) {
  let atual = 0, alvo = 0, ocupado = false;
  const anda = () => { if (ocupado || atual === alvo) return;
    const de = atual; atual += Math.sign(alvo - atual); ocupado = true;
    aplicar(atual, de, Math.sign(atual - de));
    gsap.delayedCall(minimo, () => { ocupado = false; anda(); }); };
  return { ir: (n) => { alvo = n; anda(); } };
}
const passos = fila(trocar, reduzido ? 0.15 : 0.65);
ScrollTrigger.create({ trigger: ".sabores", start: "top top", end: () => `+=${innerHeight * (N + 1)}`, pin: true,
  onUpdate: (st) => passos.ir(Math.round(Math.min(1, st.progress * 1.4) * (N - 1))) });
```
- **Intenção da roda** (trackpad solta inércia por 1 s): guarde os últimos 36 valores de `deltaY`; só conta como gesto novo quando a média dos 6 últimos for maior ou igual à dos 36 e passar de 3, somando 24 px. Depois de um passo, trave 0,8 s. No toque, um arrasto acumulado acima de 36 px = um passo.
- **A troca:** o nome gigante sai para cima (`yPercent: -120`, 0,4 s, curva de saída) e o novo entra por baixo (1 s, curva de entrada); a foto nova abre em círculo girando (`clip-path: circle(0%)` → `circle(71%)` com `rotate: -28°` → 0, 1,05 s); um anel de 12 marcas em volta gira 30° por produto; a lista de itens troca linha a linha (0,05 s entre linhas).
- **Peça que assenta:** quando o prato é o produto, ele gira numa roda (raio maior que a tela, só 3 visíveis); no passar do mouse ou no toque ele sobe 1% e a sombra cresce 3,5%; no clique, achata 4% e volta com mola (`cubic-bezier(.2,1.6,.38,1)`).
- **Sem depender da rolagem:** setas e pontos com `aria-current`, teclas ← e →, e `aria-label` "Sabor 2 de 5, Marinara. Girar para Calabresa". O botão do passo leva o nome do produto.

## 23. Mídia dentro da frase que vira a tela inteira
"Torra [▶] Café": o vídeo começa do tamanho de uma palavra e cresce até a tela cheia na rolagem; as palavras são empurradas para os lados.
```html
<h1 class="frase"><span class="w" data-lado="esq">Torra</span><span class="miolo" aria-hidden="true"></span><span class="w serif" data-lado="dir">Café</span></h1>
<canvas class="tela-filme" aria-hidden="true"></canvas>
```
```css
.miolo { display: inline-block; width: 1.46em; height: .82em; }   /* em: cresce junto com a fonte */
.tela-filme { position: absolute; inset: 0; }
```
```js
let caixa;                                         // onde está o miolo dentro do palco (medir no resize)
function medir() { const p = palco.getBoundingClientRect(), m = miolo.getBoundingClientRect();
  caixa = { x: m.left - p.left, y: m.top - p.top, w: m.width, h: m.height }; }
function abrir(k) {                                // k de 0 (palavra) a 1 (tela cheia), já suavizado
  const x = caixa.x * (1 - k), y = caixa.y * (1 - k), w = caixa.w + (W - caixa.w) * k, h = caixa.h + (H - caixa.h) * k;
  tela.style.clipPath = `inset(${y}px ${W - x - w}px ${H - y - h}px ${x}px round ${3 * (1 - k)}px)`;
  esq.style.transform = `translateX(${x - caixa.x}px)`;
  dir.style.transform = `translateX(${x + w - (caixa.x + caixa.w)}px)`;
}
```
- **Parado, o vídeo não congela:** enquanto ninguém rola (s < 0,2 tela), os quadros vão e voltam a 24 por segundo (vai-e-vem), e o canto tem botão de pausa.
- **Capítulos que sobem como folha:** o capítulo seguinte entra de baixo desenhado no mesmo `canvas` com o topo em elipse (altura 30% da tela no começo, 0 no fim) e uma sombra de 48 px para cima; o anterior escurece até 62%. Um contador "01 / 03" e uma barra fina mostram o capítulo.
- No celular, a primeira palavra fica em cima (empurrada para cima, não para o lado).
- No rodapé, a mesma frase volta (abrindo do centro: `inset(0 50% 0 50%)` → `inset(0)`), fechando o site como abriu.

## 24. Quadros carregados do grosso para o fino
Substitui o "carregue os 10 primeiros" da receita 2. A sequência fica numa pasta com um `manifest.json` (`count`, `fps`, `width`, `height`, `ext`, `chapters`).
```js
async function carregarQuadros(base, { simultaneos = 6, aoAvancar } = {}) {
  const m = await (await fetch(`${base}/manifest.json`)).json();
  const quadros = Array(m.count), nome = (i) => `${base}/${String(i + 1).padStart(4, "0")}.${m.ext}`;
  const ordem = [0, m.count - 1], visto = new Set(ordem), essenciais = new Set(ordem);
  for (let passo = 16; passo >= 1; passo /= 2)
    for (let i = 0; i < m.count; i += passo) { if (passo >= 8) essenciais.add(i); if (!visto.has(i)) { visto.add(i); ordem.push(i); } }
  let feitos = 0, faltam = essenciais.size, liberar;
  const grosso = new Promise((r) => (liberar = r));
  const um = async (i) => { const im = new Image(); im.src = nome(i);
    try { await im.decode(); quadros[i] = im; } catch {} aoAvancar?.(++feitos, essenciais.size);
    if (essenciais.has(i) && --faltam <= 0) liberar(); };
  await um(ordem.shift());
  Promise.all(Array.from({ length: simultaneos }, async () => { for (let i; (i = ordem.shift()) !== undefined;) await um(i); })).then(liberar);
  const pegar = (i) => { i = Math.max(0, Math.min(m.count - 1, Math.round(i)));       // o carregado mais perto
    for (let d = 0; d < m.count; d++) { if (quadros[i - d]) return quadros[i - d]; if (quadros[i + d]) return quadros[i + d]; } return null; };
  return { m, pegar, grosso };
}
const filme = await carregarQuadros("/quadros/filme", { aoAvancar: (f, t) => abertura.progresso(f / t) });
await filme.grosso;          // 1 em cada 8 quadros: já dá para rolar sem buraco
```
- Medida de referência: 365 quadros de 1280 × 720 em WebP somam 17,9 MB (24 a 50 KB cada). Libera a página depois do 1 em cada 8 (~46 quadros, ~2 MB); o resto vem enquanto a pessoa olha a abertura.
- Celular: `devicePixelRatio` limitado a 1,5 no canvas. Pasta `-hd` só se pedirem (`?hd`).
- Desenhe só quando a chave mudar (quadro + posição + tamanho), não a cada volta do `requestAnimationFrame`.

## 25. Abertura que conta o fato do ofício
A barra de carregamento vira o número do ofício, e só com número real do cliente:
- pizzaria: "0 h → 48 h de fermentação" enquanto as letras do nome sobem como massa (receita 18);
- torrefação: um grão em contorno que se enche com as cores da torra (verde → amarelo → caramelo → marrom → escuro) e "20 °C → 210 °C";
- ótica: a acuidade "20/200 → 20/20" enquanto o símbolo se desenha, e a saída é um desfoque (receita 26).
```js
const RAMPA = ["#7f8a52", "#b3a064", "#c48a4f", "#8a5430", "#4a2c19"];       // cores medidas nas fotos do processo
const cor = gsap.utils.interpolate(RAMPA);
const estado = { v: 0 }; let teto = 0;                                       // teto = quanto já carregou de verdade
gsap.ticker.add(() => { estado.v = Math.min(teto, estado.v + gsap.ticker.deltaRatio() / 60 * 0.75);
  enchimento.style.transform = `translateY(${(1 - estado.v) * 100}%)`; enchimento.style.fill = cor(estado.v);
  numero.textContent = Math.round(20 + estado.v * 190); });
```
- O número anda no máximo a 75% por segundo e nunca passa do que carregou: dura no mínimo 1,3 a 1,4 s e não mente.
- A saída é o gesto do ofício (desfoque, vapor, porta do forno), 0,45 a 0,7 s. Depois a peça entra (subindo de baixo e girando −55°, 1,9 s, `expo.out`).
- Com movimento reduzido: número final direto, sem enchimento, 0,3 s de esmaecer.
- Supera a receita 7 quando o cliente tem um número de processo; a receita 7 fica para quem só tem logo.

## 26. A troca no verbo do ofício (exemplo da ótica: foco)
Escolha a transição pelo que o ofício faz com a matéria: a pizzaria **corta** (a peça se abre em 8 fatias com `clip-path: polygon`), o café **sobe** (folha com borda curva), a ótica **foca**. A versão leve, sem WebGL, desfoca a página inteira:
```js
const foco = { px: 0 }, aplicar = () => (interface.style.filter = foco.px > .05 ? `blur(${foco.px}px)` : "none");
function trocarComFoco(trocar) {
  return gsap.timeline()
    .to(foco, { px: 10, duration: .7, ease: "power2.in", onUpdate: aplicar })
    .add(trocar)                                                            // troca o produto no ponto mais embaçado
    .to(foco, { px: 0, duration: 1.5, ease: "power2.out", onUpdate: aplicar });
}
// abertura "melhor assim ou assim?": 16 → 1,6 → 6,5 → 0 px
gsap.timeline().to(foco, { px: 1.6, duration: .7, ease: "power2.inOut", onUpdate: aplicar })
  .to(foco, { px: 6.5, duration: .42, ease: "power2.inOut", onUpdate: aplicar })
  .to(foco, { px: 0, duration: .75, ease: "power3.out", onUpdate: aplicar });
```
- **Pulo longo no menu** (mais de 1,5 seção): em vez de rolar 6 telas, desfoque 0,3 s, salte (`lenis.scrollTo(y, { immediate: true })`) e foque em 0,9 s. Vale para qualquer segmento com outra matéria (vapor no café, farinha na padaria).
- Use `filter: blur` só num invólucro e só durante a troca (custa caro); remova (`none`) no fim.
- **Fatias:** para cortar a peça, monte 8 `div` com a mesma foto e `clip-path: polygon(...)` de cada fatia, com borda levemente irregular (sorteio fixo por fatia); cada fatia afasta 7% do diâmetro na direção da sua bissetriz e gira de 1 a 3°.

## 27. Curvas e tempos da casa (um jogo por site)
Cada demo define 4 curvas com nome e usa só elas. Registre no `CustomEase` (grátis no pacote `gsap`) e espelhe em variáveis CSS:
```js
CustomEase.create("casa-entra", "0.16,1,0.3,1");    // entradas: rápida no começo, pousa devagar
CustomEase.create("casa-sai",   "0.7,0,0.84,0");    // saídas: começa devagar e some rápido
CustomEase.create("casa-troca", "0.76,0,0.24,1");   // viagens e trocas de cena
CustomEase.create("casa-mola",  "0.2,1.6,0.38,1");  // só para o que volta de um aperto
```
```css
:root { --entra: cubic-bezier(.16,1,.3,1); --sai: cubic-bezier(.7,0,.84,0); --troca: cubic-bezier(.76,0,.24,1); }
```
- **Tempos medidos nas quatro demos:** entrada de título 0,95 a 1,05 s; texto de apoio 0,9 s, 16 a 18 px de subida; saída 0,32 a 0,4 s (sempre menor que a entrada); troca de cena 0,95 a 1,25 s; contador 1,1 a 1,6 s; intervalo entre linhas 0,07 a 0,08 s; entre letras 0,035 a 0,05 s.
- **Revelação de linha com máscara:** cada linha num `span` com `overflow: hidden`; o filho sai de `yPercent: 118` (ou 120) para 0. Na saída, vai para −120 e esmaece. Sem `SplitText`, quebre nas `<br>` do próprio título.
- **Saída rápida quando a pessoa rola rápido** (receita 19) e **hover desligado enquanto rola**: `html.rolando` entra no `scroll` e só sai quando o mouse se mexe de verdade (mais de 2 px), e os efeitos de hover ficam sob `html:not(.rolando)`.
- Toque: o estado de "apertado" entra 70 ms depois do dedo (para não acender ao rolar), sai se o dedo andar mais de 10 px e dura 380 ms depois de soltar.

## 28. Cursor e barra de rolagem da marca (só com mouse)
```js
if (!reduzido && matchMedia("(pointer: fine)").matches) {
  const c = Object.assign(document.createElement("div"), { className: "cursor", ariaHidden: "true" });
  c.innerHTML = "<i></i><span></span>"; document.body.append(c); document.documentElement.classList.add("com-cursor");
  const vx = gsap.quickTo(c, "x", { duration: .45, ease: "casa-entra" }), vy = gsap.quickTo(c, "y", { duration: .45, ease: "casa-entra" });
  addEventListener("pointermove", (e) => { vx(e.clientX); vy(e.clientY); c.classList.add("on"); }, { passive: true });
  addEventListener("pointerover", (e) => { const a = e.target.closest("a, button, label, [data-cursor]");
    c.classList.toggle("link", !!a); c.querySelector("span").textContent = a?.dataset.cursor ?? ""; });
}
```
- O rótulo vem do HTML (`data-cursor="Arrastar"`, `"Pedir"`), nunca de enfeite. Sem o cursor próprio, o site funciona igual.
- **Barra de rolagem fina:** 4 px, aparece ao rolar e some 0,9 s depois; ao passar o mouse vira 7 px e pode ser arrastada (`setPointerCapture` e `lenis.scrollTo(y, { immediate: true })`); no tema escuro troca de cor; no toque não existe.

## 29. Movimento reduzido e celular (o que as quatro fazem igual)
- **Reduzido não apaga a história:** as cenas presas e os passos continuam; cada animação vira corte (duração 0 a 0,15 s), sem Lenis, sem cursor, sem vai-e-vem, sem o desfoque da abertura. No CSS: `transition: none !important; animation: none !important` em tudo.
- **Celular é decidido pela forma da tela, não só pela largura:** `(width <= 759px), (aspect-ratio <= 4/5)` ou `(max-width: 760px), (orientation: portrait) and (max-width: 1100px)`. Tablet em pé recebe o layout do celular.
- **Lenis só onde há roda:** desligue em `(hover: none) and (pointer: coarse)` ou deixe `syncTouch: false`; no toque a rolagem é a nativa. `ScrollTrigger.config({ ignoreMobileResize: true })` para a barra do navegador não refazer tudo. `history.scrollRestoration = "manual"` e `scrollTo(0, 0)` no início do filme.
- **Imagens próprias para o celular:** fotos do herói em retrato (1024 × 1536) e paisagem (1536 × 1024), servidas por `<picture>`/`media`; a peça do herói maior que a tela, vazando nas laterais.
- **WebGL só com placa de vídeo de verdade:** antes de ligar, teste num `Worker` se o `WEBGL_debug_renderer_info` responde `swiftshader|llvmpipe|software`; se sim, mostre a foto. (O Playwright roda em placa de software: o teste também evita falso erro na conferência.)

## 30. O produto faz a função dele sobre a própria página (versão leve, sem WebGL)
Na ótica Grau, a página inteira fica desfocada e só o que está atrás das lentes dos óculos aparece nítido ("Tudo em foco"); cada tipo de lente mostra a sua propriedade (perto e longe, sem reflexo à noite, grau alto). O original usa three.js e um shader de refração (pesado demais para o nosso padrão). A versão leve faz o mesmo efeito com duas camadas e uma máscara:
```html
<div class="cena">
  <div class="camada borrada" aria-hidden="true">…mesmo conteúdo…</div>
  <div class="camada nitida">…conteúdo real (é esta que o leitor de tela lê)…</div>
  <img class="produto" src="/img/oculos-recortado.webp" alt="Armação redonda de acetato">
</div>
```
```css
.camada { position: absolute; inset: 0; }
.borrada { filter: blur(10px) saturate(.9); }
.nitida { mask: radial-gradient(circle var(--r) at var(--ax) var(--ay), #000 98%, transparent),
                 radial-gradient(circle var(--r) at var(--bx) var(--by), #000 98%, transparent); }
```
```js
function seguirLentes() {                       // centro das lentes medido na foto recortada (em % da imagem)
  const r = produto.getBoundingClientRect(), c = cena.getBoundingClientRect();
  const lente = (px, py) => [r.left - c.left + r.width * px, r.top - c.top + r.height * py];
  const [ax, ay] = lente(.29, .52), [bx, by] = lente(.71, .52);
  Object.entries({ ax, ay, bx, by, r: r.width * .17 }).forEach(([k, v]) => cena.style.setProperty(`--${k}`, `${v}px`));
}
gsap.ticker.add(seguirLentes);                    // o produto se move com a rolagem; as lentes vão junto
```
- O produto é foto real recortada; as lentes são medidas na própria foto.
- Outros ofícios: o protetor solar escurece só a área que ele cobre (`filter: brightness(.7) sepia(.2)` na máscara); a lupa do joalheiro amplia (`scale(1.6)` na camada nítida); a película automotiva escurece o vidro; o filtro de água deixa nítido o que passa por ele.
- Com movimento reduzido: as lentes ficam paradas no centro e a camada borrada perde o desfoque (fica só 20% mais escura).

## 31. Capítulo de matéria em tela cheia (calda, respingo, grão, líquido caindo)
É o que separa o 8 do 10 na comida e na bebida: a matéria em movimento **é uma seção inteira**, não um efeito por cima. Fica entre duas seções de produto, presa por 150 a 250 vh, com uma legenda curta de processo e, se houver, um número real do cliente ("Calda feita no dia").
1. **Teste literal antes de gerar:** escreva "a cena mostra X; o assunto do site é X". Se os dois X não forem o mesmo substantivo (calda de chocolate ≠ tinta preta escorrendo), recuse a cena.
2. **O fundo do vídeo é o fundo da seção.** No pedido ao Nim, dê o hex da seção de destino ("fundo liso #2a1912, a mesma luz das fotos dos sabores"). Cena escura numa página clara parece um buraco; se não der para casar, faça uma janela emoldurada de propósito (receita 20).
3. **Gere de 4 a 6 s em macro**, câmera parada ou num movimento só, e confira com a skill de revisão do Nim.
4. **Loop sem emenda:**
```bash
# vaivém: só para matéria simétrica (vapor, névoa, giro lento, brilho). Nunca para calda ou queda: a gravidade ao contrário denuncia.
ffmpeg -i in.mp4 -filter_complex "[0:v]reverse[r];[0:v][r]concat=n=2:v=1:a=0,format=yuv420p[v]" -map "[v]" -an loop.mp4
# emenda cruzada: para calda, respingo e água (D = duração em segundos). O fim se dissolve no começo.
ffmpeg -i in.mp4 -filter_complex "[0:v]split[a][b];[a]trim=1:D,setpts=PTS-STARTPTS[corpo];[b]trim=0:1,setpts=PTS-STARTPTS[inicio];[corpo][inicio]xfade=transition=fade:duration=1:offset=D-2,format=yuv420p[v]" -map "[v]" -an loop.mp4
```
5. **Fatie em quadros** (`fatiar_video.sh`, até 120 por capítulo, metade da resolução para o celular) e carregue pela receita 24. Ou use o `<video>` com `muted playsinline` quando a cena só toca, sem depender da rolagem.
6. **Movimento reduzido:** o quadro mais bonito, parado, com a mesma legenda.
7. **Marque como ilustrativa** na lista de entrega, com o pedido à empresa: "filmar a calda de vocês no balcão".

---

# Receitas tiradas da galeria Claude CMS (varredura funda de 15/12/2026)

## 32. Clipe que toca uma vez e segura o último quadro (com orçamento de decodificador)
Matéria filmada curta (calda, vapor, respingo, 2 a 4 s) que toca ao entrar na tela, **para no quadro final** e só volta a zero quando sai. Não fica em loop pedindo atenção. O celular tem poucos decodificadores de vídeo: com vinte `<video>` ligados, o `play()` começa a falhar. Por isso só o vídeo do herói nasce com `src`; os outros ficam em `data-src`, são aquecidos a uma tela de distância e liberados ao sair.
```html
<video class="clipe" muted playsinline preload="none" poster="/img/calda-final.webp" data-src="/video/calda.mp4" width="1280" height="720"></video>
```
```js
const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const perto = new IntersectionObserver((itens) => itens.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting && !v.src) { v.src = v.dataset.src; v.load(); }                         // aquece uma tela antes
  if (!isIntersecting && v.src && v !== heroi) { v.removeAttribute("src"); v.load(); }        // devolve o decodificador
}), { rootMargin: "100% 0px" });
const dentro = new IntersectionObserver((itens) => itens.forEach(({ target: v, isIntersecting }) => {
  if (reduzido) return;                                                                        // fica o pôster (o quadro final)
  if (isIntersecting) v.play().catch(() => {}); else { v.pause(); v.currentTime = 0; }         // volta a zero só ao sair
}), { threshold: 0.5 });
document.querySelectorAll(".clipe").forEach((v) => { v.loop = false; perto.observe(v); dentro.observe(v); });
```
- O pôster é o **último quadro** (`ffmpeg -sseof -0.1 -i calda.mp4 -frames:v 1 calda-final.webp`): com movimento reduzido ou sem rede, a pessoa vê a cena pronta.
- Para matéria que acompanha a rolagem, use a 31; esta é para o clipe que acontece sozinho.

## 33. A parede muda com a rolagem (uma variável e todas as cores por `color-mix`)
A troca de material acontece sem corte: enquanto a seção entra, uma variável `--p` vai de 0 a 1 e o fundo, o texto e os tons de apoio passam de um material para o outro (creme da casquinha → cacau).
```css
.parede { --p: 0;
  --fundo: color-mix(in oklch, var(--material-a) calc(100% - var(--p) * 100%), var(--material-b));
  --texto: color-mix(in oklch, var(--texto-a) calc(100% - var(--p) * 100%), var(--texto-b));
  background: var(--fundo); color: var(--texto); }
```
```js
gsap.to(".parede", { "--p": 1, ease: "none",
  scrollTrigger: { trigger: ".parede", start: "top 80%", end: "top 20%", scrub: true } });
```
- As cores `--material-a` e `--material-b` vêm da tabela de fundos nomeados do roteiro.
- **Confira o contraste no meio da travessia** (`--p: .5`), não só nas pontas: é onde o texto some. Se cair abaixo de 4,5:1, troque o texto de uma vez em `--p: .5` em vez de misturar.
- Com movimento reduzido, a troca acontece num corte, no meio da seção.

## 34. A escolha do visitante repinta a página (paleta derivada de um matiz)
Quando a pessoa escolhe a folha do chá, o sabor, o tecido ou a hora do dia, a página inteira muda de cor junto, até o botão de compra. Um só número gera a paleta.
```css
:root { --matiz: 25; --forca: 0.12; }
body { --fundo: oklch(0.96 calc(var(--forca) * .2) var(--matiz)); --tinta: oklch(0.25 calc(var(--forca) * .6) var(--matiz));
  --acento: oklch(0.62 var(--forca) var(--matiz)); --apoio: oklch(0.86 calc(var(--forca) * .5) var(--matiz));
  background: var(--fundo); color: var(--tinta); transition: background-color .6s var(--troca, ease); }
```
```js
// cada sabor guarda o matiz medido na foto dele (paleta.py), nunca inventado
function escolher(sabor) { document.documentElement.style.setProperty("--matiz", sabor.matiz);
  document.documentElement.style.setProperty("--forca", sabor.forca); }
```
- O matiz de cada opção sai da foto real dela, medido com `scripts/paleta.py`.
- Teste o contraste nas duas pontas da faixa de matizes. A cor da marca (logo, menu) não entra no matiz: ela fica fixa.

## 35. Fio condutor: uma linha atravessa a página e as fotos se abrem dela
Uma linha fina (o traço do ofício: costura, régua, trilho, fio do chocolate) desce pela página; cada foto nasce fechada sobre a linha e se abre a partir dela por recorte.
```css
.foto-do-fio { --abre: 0; clip-path: inset(0 calc(50% - var(--abre) * 50%) round 2px); }   /* abre do centro, onde passa a linha */
.fio { position: absolute; left: 50%; width: 1px; background: currentColor; transform-origin: top; scale: 1 var(--desce, 0); }
```
```js
const suave = (x) => x * x * (3 - 2 * x);                                   // smoothstep
document.querySelectorAll(".foto-do-fio").forEach((f) => ScrollTrigger.create({ trigger: f, start: "top 85%", end: "top 35%",
  onUpdate: ({ progress }) => f.style.setProperty("--abre", suave(progress)) }));
gsap.to(".fio", { "--desce": 1, ease: "none", scrollTrigger: { trigger: "main", start: "top top", end: "bottom bottom", scrub: true } });
```
- Com movimento reduzido: o fio aparece inteiro e as fotos abertas.
- O fio é o grafismo-assinatura (`direcao-de-arte.md`): nunca um enfeite sem ofício.

## 36. Peça 3D de verdade no meio das fotos (GLB leve, carregado só quando aparece)
Uma ou duas peças-ícone (a joia, a peça usinada, o calçado) em 3D real no mosaico de fotos. Na indústria, o desenho 3D (CAD) do cliente vira o GLB.
- Arquivo GLB comprimido (`npx gltf-transform optimize peca.glb peca-leve.glb --compress meshopt --texture-compress webp`), de preferência abaixo de 2 MB.
- Three.js pelo npm (`three` e `three/examples/jsm/loaders/GLTFLoader.js`), luz de estúdio de um HDR pequeno e sombra sobre o material da marca.
- Carregue só quando a célula entrar na tela (`IntersectionObserver`), pare o `requestAnimationFrame` fora dela e não gire sozinho com movimento reduzido.
- O clique abre em tela cheia com "Arraste para girar". Sempre tenha uma foto no lugar enquanto carrega, e se não houver placa de vídeo de verdade (receita 29).
- Sem o arquivo 3D real do cliente, não invente o modelo: use a foto.

---

# Receitas da ousadia (pedido do Lucas depois da Camocim, 16/12/2026)

## 37. A matéria muda de estado sobre o produto real (exemplo: a lata que sua com a rolagem)
O produto fica parado e **a matéria em cima dele muda** conforme a pessoa desce: a lata gelada embaça, junta gota e escorre; o pão doura; o vidro do perfume pega luz; a fruta brilha de orvalho. A ousadia está em o estado mudar, não o produto. Por isso o rótulo **nunca** passa pela IA: ele é a foto real, e a matéria é uma camada separada, cortada pelo contorno do produto.

Camadas, de baixo para cima, todas do mesmo tamanho:
1. `lata.webp`: foto real recortada, fundo transparente (rembg ou preenchimento pelos cantos; confira a borda a 200%).
2. `nevoa.webp`: o fosco da condensação, gerado no ChatGPT ou no Nim **sem o produto** ("fine condensation mist texture, macro, transparent background, light from the left"). Também sai em código: ruído branco desfocado.
3. `gotas.webp`: gotas paradas, do mesmo jeito ("scattered water droplets of different sizes, macro photo, light from the left, transparent background, no object").
4. canvas: as gotas que escorrem, feitas em código porque precisam de gravidade de verdade.

```html
<div class="peca" style="--p:0">
  <img src="/img/lata.webp" alt="Lata de [produto]" width="900" height="1600">
  <img class="materia nevoa" src="/img/nevoa.webp" alt="" aria-hidden="true">
  <img class="materia gotas" src="/img/gotas.webp" alt="" aria-hidden="true">
  <canvas class="materia escorre" aria-hidden="true"></canvas>
</div>
```
```css
.peca { position: relative; aspect-ratio: 9 / 16; height: 80svh; }
.peca > * { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
/* a matéria só existe dentro do contorno da lata: a própria foto recortada é a máscara */
.materia { -webkit-mask: url(/img/lata.webp) center / contain no-repeat; mask: url(/img/lata.webp) center / contain no-repeat; pointer-events: none; }
.nevoa { opacity: calc(var(--p) * 1.6); mix-blend-mode: screen; }              /* embaça primeiro */
.gotas { opacity: clamp(0, calc(var(--p) * 2 - .5), 1); mix-blend-mode: normal; }  /* depois juntam gotas */
```
```js
// A rolagem empurra o estado: 0 = lata seca, 1 = lata suando e escorrendo
const peca = document.querySelector(".peca"), tela = peca.querySelector(".escorre"), ctx = tela.getContext("2d");
let progresso = 0, gotas = [];
ScrollTrigger.create({ trigger: ".capitulo-lata", start: "top top", end: "+=200%", pin: true, scrub: true,
  onUpdate: (st) => { progresso = st.progress; peca.style.setProperty("--p", progresso); } });

function novaGota() {   // nasce no alto da lata, num ponto qualquer da largura
  return { x: Math.random() * tela.width, y: tela.height * (0.1 + Math.random() * 0.3), r: 2 + Math.random() * 4, v: 0, parada: Math.random() * 60 };
}
function quadro() {
  const largura = Math.round(tela.clientWidth * Math.min(devicePixelRatio, 1.5)), altura = Math.round(tela.clientHeight * Math.min(devicePixelRatio, 1.5));
  if (tela.width !== largura || tela.height !== altura) { tela.width = largura; tela.height = altura; } // só muda de tamanho quando a tela muda
  ctx.clearRect(0, 0, tela.width, tela.height);
  const quantas = progresso < 0.55 ? 0 : Math.round((progresso - 0.55) * 60);   // só escorre na reta final
  while (gotas.length < quantas) gotas.push(novaGota());
  gotas.length = Math.min(gotas.length, quantas);
  for (const g of gotas) {
    if (g.parada-- > 0) continue;                       // a gota segura um instante antes de descer
    g.v = Math.min(g.v + 0.08, 3 + g.r * 0.4); g.y += g.v; // peso: acelera e tem limite, como água no vidro
    const rastro = ctx.createLinearGradient(g.x, g.y - g.r * 14, g.x, g.y);
    rastro.addColorStop(0, "rgba(255,255,255,0)"); rastro.addColorStop(1, "rgba(255,255,255,.35)");
    ctx.fillStyle = rastro; ctx.fillRect(g.x - g.r * 0.35, g.y - g.r * 14, g.r * 0.7, g.r * 14);   // o caminho limpo que ela deixa
    ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fill();                                          // a gota, com o brilho do lado da luz
    if (g.y > tela.height) Object.assign(g, novaGota());
  }
  requestAnimationFrame(quadro);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(quadro);
```
- **Celular:** a mesma peça, `height: 70svh`, no máximo 25 gotas no canvas.
- **Movimento reduzido:** a lata já suada (névoa e gotas em `opacity: 1`), parada, com a mesma legenda.
- **Teste de verdade:** amplie o print a 200% no meio do capítulo. Gota tem brilho do lado da luz e sombra do outro; se parecer bolinha branca chapada, troque a camada de gotas por foto (ChatGPT/Nim) e deixe no canvas só o rastro.
- **Com vídeo em vez de camadas** (Nim, quadro inicial = foto real da lata): só se o rótulo continuar idêntico a 200% em todos os quadros. Na dúvida, camadas.
- A mesma receita serve para outros estados: pão que doura (`filter: sepia() saturate()` crescendo + camada de crosta), fruta com orvalho, vidro de perfume que pega luz (camada de reflexo que corre com a rolagem), tecido que molha.

## 38. Filme do processo inteiro, sem corte: quadros-chave encadeados e vídeo leve preso à rolagem
A receita 31 faz **um** momento (quadro inicial → quadro final). Esta faz o **ofício inteiro** num filme só, que a rolagem toca para a frente e para trás: na Camocim, cereja no pé → cereja no terreiro → grão seco → grão torrado → café na xícara; no chocolate, fruto aberto → amêndoa → nibs → chocolate temperado → barra; na padaria, farinha → massa → massa crescida → pão dourado. Mecânica tirada da skill `scroll-film` (github.com/buildwithrekt/unsl0p, pasta `skills/scroll-film`), trocando a geração paga dela (fal.ai, com chave) pelo Nim e pelo ChatGPT da casa.
1. **Roteiro de 3 a 5 quadros-chave**, um por etapa real do processo do cliente (só etapas que a empresa confirma que faz). Cada passagem A→B é um clipe; o teste literal da receita 31 vale para cada uma.
2. **Um quadro de referência e os outros editados a partir dele.** Peça ao Lucas, na mesma conversa do ChatGPT, primeiro o quadro A (de preferência a foto real do cliente); depois "a mesma cena, mesma luz, lente e fundo #hex, agora com [etapa B]", e assim por diante. Abra todos em tamanho real antes de gastar vídeo: um detalhe diferente entre dois quadros parece outro produto, e um clipe custa umas dez fotos.
3. **A emenda é um quadro comum.** No Nim, cada clipe vai do quadro-chave N ao N+1. Se um clipe saiu bom e o próximo precisa começar exatamente onde ele terminou, tire o último quadro dele e use como quadro inicial do próximo:
```bash
ffmpeg -sseof -0.05 -i clipe1.mp4 -frames:v 1 -update 1 emenda-1.png   # vira o quadro inicial do clipe 2 no Nim
```
4. **Junte sem repetir a emenda e codifique para rolar** (quadro-chave a cada 8 quadros, sem quadro B: o navegador acha qualquer ponto sem decodificar segundos de vídeo):
```bash
ffmpeg -i clipe1.mp4 -i clipe2.mp4 -i clipe3.mp4 -filter_complex \
 "[1:v]trim=start_frame=1,setpts=PTS-STARTPTS[b];[2:v]trim=start_frame=1,setpts=PTS-STARTPTS[c];[0:v][b][c]concat=n=3:v=1:a=0[v]" \
 -map "[v]" -an -c:v libx264 -crf 20 -preset slow -g 8 -keyint_min 8 -sc_threshold 0 -bf 0 -pix_fmt yuv420p -movflags +faststart filme.mp4
ffmpeg -i filme.mp4 -an -c:v libx264 -crf 24 -preset slow -g 8 -keyint_min 8 -sc_threshold 0 -bf 0 -vf scale=720:-2 -pix_fmt yuv420p -movflags +faststart filme-celular.mp4
ffprobe -v error -select_streams v -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 filme.mp4 | head -3   # confira: 0, 0.333, 0.667
```
   Medido aqui (17/12/2026), 10 s em 1280 × 720 com duas fotos da Camocim: **4,7 MB** no vídeo assim, contra **14 MB** em 239 quadros WebP (receita 24) e 2,4 MB no vídeo comum (que trava ao rolar para trás). O Chromium achou cada ponto pedido e desenhou o quadro certo.
5. **No site**, o vídeo é o relógio: a rolagem diz o tempo, nunca o `play()`.
```html
<section class="filme-processo" style="height:500vh">
  <div class="palco"><video muted playsinline preload="auto" poster="/img/filme-inicio.webp"
     src="/video/filme.mp4" data-celular="/video/filme-celular.mp4" aria-label="Do pé à xícara: [etapas reais]"></video>
    <p class="etapa" data-de="0" data-ate=".25">Colhida madura, uma a uma</p> <!-- texto em HTML, nunca queimado no vídeo -->
  </div>
</section>
```
```css
.filme-processo .palco { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.filme-processo video { width: 100%; height: 100%; object-fit: cover; }
@media (prefers-reduced-motion: reduce) { .filme-processo { height: auto; } .filme-processo .palco { position: static; } }
```
```js
const secao = document.querySelector(".filme-processo"), v = secao.querySelector("video");
if (matchMedia("(max-width: 700px)").matches) v.src = v.dataset.celular;
let alvo = 0, pedido = -1, buscando = false;
function tempo() {                                   // uma busca por vez: rolagem rápida não enfileira buscas
  if (buscando || !v.duration) return;
  const t = Math.min(v.duration - 0.04, alvo * v.duration);
  if (Math.abs(t - pedido) < 1 / 48) return;         // compara com o último pedido, não com currentTime (evita busca em laço)
  buscando = true; pedido = t; v.currentTime = t;
}
v.addEventListener("seeked", () => { buscando = false; tempo(); });
function rolar() {
  const r = secao.getBoundingClientRect();
  alvo = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  secao.style.setProperty("--p", alvo);              // as legendas leem --p
  tempo();
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) addEventListener("scroll", () => requestAnimationFrame(rolar), { passive: true });
```
- **Comprimento:** cerca de 1 tela de rolagem por segundo de filme (10 s → ~1000 vh, dividido em capítulos com as legendas de cada etapa).
- **Celular em pé:** o filme vira uma faixa larga com a legenda em cima e embaixo; nunca "vire o aparelho".
- **Movimento reduzido:** o pôster parado (o quadro mais bonito) e as etapas em lista de texto.
- **O servidor precisa aceitar `Range`** (Vercel, Netlify e qualquer CDN aceitam). Servidor de teste que não aceita (o `python3 -m http.server`) faz toda busca voltar a 0: teste com `npx serve`.
- **Peso:** abertura em até 3 MB continua valendo; o filme carrega depois, com `preload="auto"` só quando a seção estiver a uma tela de distância (mesmo observador da receita 32).
- Cada quadro e clipe gerado entra na lista de peças ilustrativas, com o pedido da filmagem real de cada etapa.

## 39. O produto conduz a descida: ele viaja pela página e muda de estado a cada seção
O pedido do Lucas (17/12/2026), com a gravação de quatro sites: "quando eu falei da interface descer mais dinâmica, era dessa maneira". O produto real é o protagonista da página inteira. Ele não fica preso dentro de uma seção: sai da abertura, atravessa as seções e, em cada uma, chega num estado novo. O texto fica ao lado, pequeno.

**Os quatro sites da gravação** (só a mecânica):
- **Kebab:**
  - abertura: o pão flutua;
  - rolando: o pão dobra e vira um anel, e os ingredientes voam para dentro em espiral, com respingo de molho;
  - o pão se enrola e pousa já como kebab, na seção seguinte, ao lado do texto;
  - o fim leva ao cardápio.
- **Hambúrguer:**
  - abertura: o lanche inteiro;
  - rolando: ele se abre em camadas na vertical ("a pilha"), com o nome de cada camada ao lado;
  - depois entra na caixa do combo, com batata e bebida, e a caixa fecha com a marca;
  - no fim, a fileira do cardápio com o preço.
- **Lata de bebida:**
  - as latas ficam em arco sobre um pedestal com luz;
  - a rolagem gira o arco, e a lata da frente mostra o nome do sabor;
  - a lata escolhida cresce até ocupar a tela, e o fundo inteiro ganha a cor daquele sabor.
- **Ovos:**
  - a ave da marca bota os dois ovos;
  - os ovos rolam para a seção seguinte, que entra com borda de papel rasgado;
  - lá aparecem as legendas com seta desenhada à mão, uma para cada ovo;
  - no fim, "escolha a sua caixa".

**O que os quatro têm em comum** (é isto que se leva):
1. **Um produto só, do começo ao fim.** Ele não some entre as seções: passa de uma para a outra.
2. **Cada seção é um estado do produto**, em ordem de compra:
   - inteiro (desejo);
   - aberto ou explodido (prova do que tem dentro);
   - montado ou embalado (o que a pessoa recebe);
   - a fileira para escolher (o pedido).
3. **A vista explodida com legenda é a prova.** Cada camada ou ingrediente tem o nome real ao lado, ligado por um fio fino. Só entra o que o produto tem de verdade: a ficha, o cardápio ou a composição declarada pela empresa.
4. **A variante repinta a página.** Na troca de sabor, linha ou cor, o fundo muda junto (receita 34).
5. **O fim é sempre a escolha**: cardápio, "escolha a sua caixa", a fileira com preço. Nunca termina num efeito.

**Como montar** (do mais barato para o mais caro):
- **A. Camadas recortadas + GSAP.** Serve para comida montável, kit, peça com partes ou produto com embalagem.
  - Cada estado e cada camada é uma imagem recortada, com a mesma luz e a mesma lente.
  - Origem: foto real do cliente; na falta, gerada no Nim ou no ChatGPT a partir da foto real, com o prompt "same light, same lens, same background #hex, isolated layer".
  - O produto fica numa camada `position: fixed` (ou num palco sticky que cobre várias seções). Uma linha do tempo do ScrollTrigger leva o produto de um ponto de pouso a outro, cada pouso marcado no HTML de cada seção com `data-pouso`.
- **B. Filme de transformação preso à rolagem** (receita 38). Serve quando a matéria se deforma (o pão que dobra, a massa que cresce, a chapa que é cortada). Cada passagem de estado é um clipe do Nim, com o quadro inicial e o final tirados do estado real.
- **C. Fileira em arco** (latas, frascos, tênis, chapas). Lista horizontal num arco 3D com CSS (`rotateY` por item, `translateZ`). A rolagem ou o arrasto gira o arco. A peça da frente cresce, mostra o nome e troca a `--cor` da página.

```html
<img class="protagonista" src="/img/estado-inteiro.webp" alt="[produto real]" aria-hidden="true">
<section class="estado" data-pouso="direita" data-estado="/img/estado-inteiro.webp">…texto…</section>
<section class="estado" data-pouso="centro"  data-estado="/img/estado-explodido.webp">…legendas…</section>
<section class="estado" data-pouso="esquerda" data-estado="/img/estado-montado.webp">…texto…</section>
```
```js
// O produto viaja até o ponto de pouso de cada seção e troca de estado no meio do caminho
const peca = document.querySelector(".protagonista");
const pousos = { direita: { x: "22vw", y: 0, s: 1 }, centro: { x: 0, y: 0, s: 1.15 }, esquerda: { x: "-22vw", y: 0, s: .9 } };
document.querySelectorAll(".estado").forEach((secao) => {
  const p = pousos[secao.dataset.pouso];
  gsap.timeline({ scrollTrigger: { trigger: secao, start: "top bottom", end: "top top", scrub: .6 } })
    .to(peca, { x: p.x, y: p.y, scale: p.s, rotate: gsap.utils.random(-8, 8), ease: "power2.inOut" }, 0)
    .add(() => { peca.src = secao.dataset.estado; }, .5);   // troca o estado na metade da viagem
});
```
- **Camadas explodidas:** cada camada é um `<img>` próprio dentro do palco, e a rolagem afasta as camadas em `y` (`gsap.to(camada, { y: i * 70 })`). A legenda de cada uma entra com o fio desenhado (`stroke-dashoffset` de 100% a 0, uma vez).
- **Troca de estado sem piscar:** dois `<img>` sobrepostos, com `opacity` cruzada, e as imagens carregadas antes de a seção chegar (receita 24).
- **Borda entre seções no material da marca:** papel rasgado, onda de molho, fio da pedra, feita com `mask-image` de um SVG da borda. Vale como forma "cortina", então não repita em seguida.
- **Celular:** o protagonista fica no centro, acima do texto, e só sobe e desce, sem ir para os lados. No máximo 4 estados por aba.
- **Movimento reduzido:** cada seção mostra a foto parada do seu estado, e nada viaja.
- **Fidelidade:** só os estados e as camadas que o produto tem de verdade. Nada de ingrediente, peça ou embalagem que a empresa não vende. Cada estado gerado por IA entra na lista de peças ilustrativas.
- **Dose:** é a forma principal de UMA aba, normalmente o Início ou a aba do carro-chefe. Nas outras abas ela entra no máximo em um trecho, com respiro antes e depois.
