// Aba Início: o olho do jacu (a lavoura perde a cor e só o maduro fica vermelho)
// e os cafés um por tela. Sem JavaScript, as mesmas seções aparecem empilhadas.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { movimentoReduzido, celular, rolarPara, ritmo, atualizarTopo } from "./comum.js";

// ---------- Vídeo da abertura (o filme em pé do celular é escolhido no próprio HTML, pelo atributo media) ----------
const video = document.querySelector(".heroi-video");
if (video) {
  if (movimentoReduzido) { video.removeAttribute("autoplay"); video.pause(); }
  video.play?.().catch(() => {});
}

// ---------- O olho do jacu ----------
// O círculo mostra a lavoura como o jacu vê: só o fruto maduro tem cor. Ele nasce no cursor
// (no celular, no centro) e cresce com a rolagem até tomar a tela. Três frases, uma por passo.
const olho = document.querySelector(".olho");
if (olho) {
  const palco = olho.querySelector(".olho-palco");
  const passos = [...olho.querySelectorAll(".olho-passo")];
  const rotulo = olho.querySelector(".olho-lente-rotulo");
  olho.classList.add("vivo");
  passos[0].classList.add("ativo");

  const estado = { x: 0.5, y: 0.5, lente: 0, rolagem: 0 };
  const LENTE = 110; // raio do olho parado no cursor, em px

  function desenhar() {
    const { width, height } = palco.getBoundingClientRect();
    const diagonal = Math.hypot(width, height);
    // Da metade do caminho em diante o círculo cresce até cobrir a tela
    const cresce = gsap.utils.clamp(0, 1, (estado.rolagem - 0.18) / 0.5);
    const raio = Math.max(estado.lente * LENTE, gsap.parseEase("entra")(cresce) * diagonal);
    palco.style.setProperty("--r", raio.toFixed(1) + "px");
    palco.style.setProperty("--x", (estado.x * 100).toFixed(2) + "%");
    palco.style.setProperty("--y", (estado.y * 100).toFixed(2) + "%");
  }
  if (movimentoReduzido) {
    // Movimento reduzido: a história continua, sem o círculo animado (cada passo troca inteiro)
    estado.lente = 0;
  }

  ScrollTrigger.create({
    trigger: olho, start: "top top", end: "bottom bottom",
    onUpdate: (st) => {
      estado.rolagem = movimentoReduzido ? (st.progress > 0.3 ? 1 : 0) : st.progress;
      const atual = st.progress < 0.3 ? 0 : st.progress < 0.62 ? 1 : 2;
      passos.forEach((p, i) => p.classList.toggle("ativo", i === atual));
      desenhar();
    },
  });

  // No computador o olho segue o mouse; no celular fica no centro
  if (!celular && !movimentoReduzido) {
    const segue = { x: gsap.quickTo(estado, "x", { duration: 0.6, ease: "entra", onUpdate: desenhar }), y: gsap.quickTo(estado, "y", { duration: 0.6, ease: "entra", onUpdate: desenhar }) };
    palco.addEventListener("pointermove", (e) => {
      const r = palco.getBoundingClientRect();
      segue.x((e.clientX - r.left) / r.width);
      segue.y((e.clientY - r.top) / r.height);
      rotulo.style.setProperty("--lx", e.clientX - r.left + 18 + "px");
      rotulo.style.setProperty("--ly", e.clientY - r.top + LENTE * 0.72 + "px");
    });
    palco.addEventListener("pointerenter", () => { olho.classList.add("lente"); gsap.to(estado, { lente: 1, duration: 0.7 * ritmo.duracao, ease: "entra", onUpdate: desenhar }); });
    palco.addEventListener("pointerleave", () => { olho.classList.remove("lente"); gsap.to(estado, { lente: 0, duration: 0.5, ease: "power2.in", onUpdate: desenhar }); });
  }
  desenhar();
  addEventListener("resize", desenhar);
}

// ---------- A vitrine do Jacu: a lata pousa na palavra ----------
const vitrine = document.querySelector(".vitrine-jacu");
if (vitrine && !movimentoReduzido) {
  gsap.from(vitrine.querySelector(".vitrine-peca"), {
    yPercent: 14, opacity: 0, scale: 0.94, duration: 1.4 * ritmo.duracao, ease: "entra",
    scrollTrigger: { trigger: vitrine, start: "top 55%", once: true },
  });
  gsap.from(vitrine.querySelector(".palavra"), { xPercent: -6, opacity: 0, duration: 1.4, ease: "entra", scrollTrigger: { trigger: vitrine, start: "top 60%", once: true } });
}

// ---------- Os cafés um por tela (receita 22: um gesto = um passo) ----------
// Um palco preso na tela; cada trecho de rolagem troca o café: o fundo muda de cor,
// o nome gigante sai por cima e o novo entra por baixo, a embalagem abre num círculo.
const passo = document.querySelector(".cafes-passo");
if (passo) {
  const telas = [...passo.querySelectorAll(".cafe-tela")];
  const pontos = passo.querySelector(".cafes-pontos");
  const botoes = [...pontos.querySelectorAll("button")];
  const palco = document.createElement("div");
  palco.className = "cafes-palco";
  telas.forEach((t) => palco.append(t));
  palco.append(pontos);
  passo.append(palco);
  passo.classList.add("vivo");
  passo.style.setProperty("--n", telas.length);

  let atual = -1;
  function mostrar(i, imediato = false) {
    if (i === atual) return;
    const anterior = telas[atual];
    const nova = telas[i];
    const desce = i > atual;
    atual = i;
    palco.style.setProperty("--fundo-atual", nova.style.getPropertyValue("--fundo"));
    palco.style.setProperty("--tinta-atual", nova.style.getPropertyValue("--tinta"));
    botoes.forEach((b, j) => b.setAttribute("aria-current", j === i ? "true" : "false"));
    telas.forEach((t) => t.setAttribute("aria-hidden", t === nova ? "false" : "true"));
    nova.classList.add("ativa");
    if (imediato || movimentoReduzido) {
      if (anterior) anterior.classList.remove("ativa");
      setTimeout(atualizarTopo, 50);
      return;
    }
    const d = ritmo.duracao;
    if (anterior) {
      gsap.to(anterior.querySelector(".palavra"), { yPercent: desce ? -40 : 40, opacity: 0, duration: 0.5 * d, ease: "power2.in" });
      gsap.to(anterior.querySelector(".cafe-peca"), { yPercent: desce ? -8 : 8, opacity: 0, duration: 0.45 * d, ease: "power2.in" });
      gsap.to(anterior.querySelectorAll(".nota, .cafe-acao"), { opacity: 0, duration: 0.3 * d, onComplete: () => anterior !== telas[atual] && anterior.classList.remove("ativa") });
    }
    gsap.fromTo(nova.querySelector(".palavra"), { yPercent: desce ? 40 : -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9 * d, delay: 0.18 * d, ease: "entra" });
    gsap.fromTo(nova.querySelector(".cafe-peca"), { clipPath: "circle(0% at 50% 60%)", yPercent: desce ? 6 : -6, opacity: 1 }, { clipPath: "circle(75% at 50% 50%)", yPercent: 0, duration: 1.05 * d, delay: 0.26 * d, ease: "entra", clearProps: "clipPath" });
    gsap.fromTo(nova.querySelectorAll(".nota, .cafe-acao"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 * d, delay: 0.45 * d, ease: "entra", stagger: 0.06 });
    setTimeout(atualizarTopo, 500);
  }

  const gatilho = ScrollTrigger.create({
    trigger: passo, start: "top top", end: "bottom bottom",
    onUpdate: (st) => mostrar(Math.min(telas.length - 1, Math.floor(st.progress * telas.length * 0.999))),
  });
  mostrar(0, true);

  // Bolinhas ao lado: levam direto ao café
  botoes.forEach((b, i) => b.addEventListener("click", () => {
    const alvo = gatilho.start + ((i + 0.5) / telas.length) * (gatilho.end - gatilho.start);
    rolarPara(alvo);
  }));
}

// ---------- Matéria: as cerejas assentam e o título sobe ----------
const materia = document.querySelector(".materia .foto-cheia");
if (materia && !movimentoReduzido) {
  gsap.fromTo(materia, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".materia", start: "top bottom", end: "bottom top", scrub: true } });
}

// ---------- Terreiro: a foto assenta enquanto passa ----------
const terreiro = document.querySelector(".terreiro-foto img");
if (terreiro && !movimentoReduzido) {
  gsap.fromTo(terreiro, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".terreiro", start: "top bottom", end: "bottom top", scrub: true } });
}
