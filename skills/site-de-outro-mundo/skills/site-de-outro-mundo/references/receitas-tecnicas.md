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

## 8. Entradas com "mola"
```css
.entra{transition:transform .9s cubic-bezier(.34,1.5,.5,1),opacity .5s}
.entra.fora{transform:translateY(60px) scale(.9);opacity:0}
```
**O estado escondido nasce no JavaScript, nunca numa classe escrita no HTML:** se o script falhar, a página aparece inteira. Com GSAP, prefira `gsap.from(alvos, { autoAlpha: 0, y: 40 })` e `ScrollTrigger.batch()` no lugar do `IntersectionObserver`.

**Use em um momento por aba, não em toda seção.** "Surge e sobe" em tudo é marca de página feita por IA. O movimento que acontece sozinho fica para o momento que importa; o resto responde ao toque da pessoa. Para revelar esse momento na rolagem, use `IntersectionObserver` e tire a classe `fora` quando o elemento aparecer.

**Tempos:** microinteração de 150 a 300 ms, troca de aba de 300 a 400 ms. Anime só `transform` e `opacity`, nunca `transition: all`. Entrada com ease-out, saída com ease-in.

## 9. Desempenho
- Fotos em WebP; no herói, `fetchpriority="high"`; no resto, `loading="lazy"`.
- **Nunca mostre uma imagem maior que o tamanho original dela.** No CSS, `max-width` igual à largura real dividida por 2 (telas retina).
- Quadros de sequência: carregue os 10 primeiros logo e o resto depois que a página abrir.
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

## 13. Celular: polegar, alvos e tela cheia de verdade
```css
.heroi { min-height: 100dvh; }                 /* dvh: a barra do navegador não corta a abertura */
a, button { min-height: 44px; touch-action: manipulation; }
.acao-fixa { position: fixed; inset: auto 0 0; padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
```
Nunca `maximum-scale=1` no viewport: a pessoa precisa poder dar zoom.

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

