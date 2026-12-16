// O que toda aba usa: rolagem macia, palavra gigante medida, cor do topo, abertura com o logo
// e o painel de ajuste escondido (?ajuste). Sem JavaScript o site funciona inteiro: nada aqui esconde conteúdo.
import "./comum.css";
import "./paginas.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, CustomEase);
ScrollTrigger.config({ ignoreMobileResize: true });

// Curvas da casa (receita 27): as mesmas do CSS
CustomEase.create("entra", ".16,1,.3,1");
CustomEase.create("troca", ".76,0,.24,1");

export const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const celular = matchMedia("(max-width: 760px), (orientation: portrait) and (max-width: 1100px)").matches;
const ponteiroFino = matchMedia("(pointer: fine)").matches;

// Ritmo do movimento: o painel ?ajuste muda estes valores ao vivo
export const ritmo = { duracao: 1, rolagem: 1.1 };

// ---------- Rolagem macia só com mouse (no celular a rolagem é a do aparelho) ----------
export let lenis = null;
if (ponteiroFino && !movimentoReduzido) {
  lenis = new Lenis({ duration: ritmo.rolagem, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
export const rolarPara = (alvo) => (lenis ? lenis.scrollTo(alvo, { duration: 1.2 }) : window.scrollTo({ top: alvo, behavior: movimentoReduzido ? "auto" : "smooth" }));

// ---------- Palavra gigante medida pela tinta (receita 18) ----------
// Mede a largura real do texto e ajusta o tamanho para ocupar a largura da tela menos as margens.
function medirPalavras() {
  const largura = document.documentElement.clientWidth;
  const margem = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--margem")) || 0;
  document.querySelectorAll("[data-medir]").forEach((el) => {
    el.style.paddingLeft = "0";
    el.style.fontSize = "100px";
    el.style.display = "inline-block";
    const medida = el.getBoundingClientRect().width;
    el.style.display = "";
    const alvo = Math.max(48, ((largura - margem * 2) / medida) * 100);
    el.style.fontSize = alvo + "px";
    el.style.paddingLeft = margem + "px";
  });
}
document.fonts.ready.then(() => { medirPalavras(); ScrollTrigger.refresh(); });
let esperaMedir;
addEventListener("resize", () => { clearTimeout(esperaMedir); esperaMedir = setTimeout(medirPalavras, 120); });

// ---------- O topo começa logo abaixo da faixa de demonstração (que muda de altura no celular) ----------
const faixa = document.querySelector(".faixa-demo");
const medirFaixa = () => document.documentElement.style.setProperty("--topo-y", (faixa ? faixa.offsetHeight : 0) + "px");
medirFaixa();
addEventListener("resize", medirFaixa);

// ---------- Cor do topo: lê o fundo que está passando embaixo dele ----------
const raiz = document.documentElement;
function claridade(cor) {
  const m = cor.match(/\d+(\.\d+)?/g);
  if (!m) return 0;
  const [r, g, b, a = 1] = m.map(Number);
  if (a === 0) return null; // transparente: olha o de baixo
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
function fundoEm(x, y) {
  const topo = document.querySelector(".topo");
  topo.style.visibility = "hidden";
  let el = document.elementFromPoint(x, y);
  topo.style.visibility = "";
  while (el && el !== document.body) {
    // Foto ou vídeo cheio: conta como escuro (todas têm véu escuro no topo)
    if (el.matches(".cab-foto, .heroi, .passaro, .materia, .terreiro, .convite, .fundacao, .contato, .olho")) return 0.1;
    const fundo = getComputedStyle(el).backgroundColor;
    const c = claridade(fundo);
    if (c !== null) return c;
    el = el.parentElement;
  }
  return claridade(getComputedStyle(document.body).backgroundColor) ?? 1;
}
let ultimoTema = "";
function atualizarTopo() {
  // Lê o fundo embaixo do logo (canto esquerdo do topo), não da faixa de demonstração
  const topo = document.querySelector(".topo").getBoundingClientRect();
  const tema = fundoEm(Math.max(8, topo.left + 24), topo.top + topo.height / 2) > 0.55 ? "claro" : "escuro";
  if (tema !== ultimoTema) { raiz.dataset.topo = tema; ultimoTema = tema; }
  raiz.classList.toggle("rolou", scrollY > 30);
  // O topo some quando a pessoa desce e volta quando ela sobe (não fica por cima do texto)
  const desce = scrollY > ultimoY;
  if (Math.abs(scrollY - ultimoY) > 6) {
    raiz.classList.toggle("topo-some", desce && scrollY > innerHeight * 0.6 && !document.querySelector(".menu-celular[open]"));
    ultimoY = scrollY;
  }
  raiz.classList.toggle("topo-fundo", scrollY > innerHeight * 0.6);
}
let ultimoY = 0;
let pedidoTopo = 0;
addEventListener("scroll", () => { if (!pedidoTopo) pedidoTopo = requestAnimationFrame(() => { pedidoTopo = 0; atualizarTopo(); }); }, { passive: true });
addEventListener("load", atualizarTopo);
atualizarTopo();
export { atualizarTopo };

// ---------- Abertura com o logo: só na primeira visita da sessão, um clique pula (receita 7) ----------
// sessionStorage pode faltar (navegador privado, página embutida): sem ele, a abertura simplesmente toca
function jaAbriu() { try { return sessionStorage.getItem("camocim-abriu"); } catch { return null; } }
function marcarAbriu() { try { sessionStorage.setItem("camocim-abriu", "1"); } catch {} }
if (!jaAbriu() && !movimentoReduzido && document.body.classList.contains("pg-inicio")) {
  marcarAbriu();
  const capa = document.createElement("div");
  capa.className = "abertura";
  capa.setAttribute("aria-hidden", "true");
  capa.innerHTML = `<img src="${document.querySelector(".marca .logo").getAttribute("src")}" alt="">`;
  document.body.append(capa);
  const fechar = () => { capa.classList.add("sai"); setTimeout(() => capa.remove(), 420); };
  capa.addEventListener("click", fechar);
  setTimeout(fechar, 1400);
}

// ---------- Menu do celular: fecha ao escolher uma aba ----------
document.querySelectorAll(".menu-celular nav a").forEach((a) => a.addEventListener("click", () => a.closest("details").removeAttribute("open")));

// ---------- Entrada suave dos títulos e fotos ao rolar ----------
if (!movimentoReduzido) {
  gsap.utils.toArray(".exibe-media, .coluna-texto > p, .marco, .voz, .indice-item, .artigo, .galeria img, .metodo-foto").forEach((el) => {
    gsap.from(el, { y: 36, opacity: 0, duration: 1.1 * ritmo.duracao, ease: "entra", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
}

// ---------- "Hoje": o horário do dia de hoje, lido da tabela da própria página ----------
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
export function horarioDeHoje(tabela) {
  const hoje = new Date().getDay();
  for (const [dias, horas] of tabela) {
    const t = dias.toLowerCase();
    if (t.includes(DIAS[hoje])) return horas;
    if ((hoje === 0 || hoje === 6) && /sábado, domingo/.test(t)) return horas;
    const faixa = t.match(/(segunda|terça|quarta|quinta|sexta|sábado|domingo) a (segunda|terça|quarta|quinta|sexta|sábado|domingo)/);
    if (faixa) {
      const a = DIAS.indexOf(faixa[1]), b = DIAS.indexOf(faixa[2]);
      const dentro = a <= b ? hoje >= a && hoje <= b : hoje >= a || hoje <= b;
      if (dentro) return horas;
    }
  }
  return null;
}

// ---------- Painel de ajuste escondido: só existe com ?ajuste no endereço ----------
if (new URLSearchParams(location.search).has("ajuste")) {
  const painel = document.createElement("form");
  painel.className = "ajuste";
  painel.innerHTML = `<strong>Ajuste do movimento</strong>
    <label>Duração das entradas <input type="range" name="duracao" min="0.3" max="2" step="0.1" value="${ritmo.duracao}"></label>
    <label>Rolagem macia (s) <input type="range" name="rolagem" min="0.4" max="2" step="0.1" value="${ritmo.rolagem}"></label>
    <label>Velocidade geral <input type="range" name="escala" min="0.25" max="2" step="0.05" value="1"></label>
    <output name="valores"></output>`;
  document.body.append(painel);
  painel.addEventListener("input", () => {
    ritmo.duracao = +painel.duracao.value;
    ritmo.rolagem = +painel.rolagem.value;
    if (lenis) lenis.options.duration = ritmo.rolagem;
    gsap.globalTimeline.timeScale(+painel.escala.value);
    painel.valores.value = `duração ${ritmo.duracao} · rolagem ${ritmo.rolagem} · velocidade ${painel.escala.value}`;
  });
}
