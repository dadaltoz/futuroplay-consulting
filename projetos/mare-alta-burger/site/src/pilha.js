// Motor da pilha do lanche: cada ingrediente cai do alto, quica, assenta e escorrega um pouco.
// Física simples feita à mão (gravidade, quique e mola), sem biblioteca.
// Quem usa: inicio.js (abertura) e monte.js (Monte o seu).
import { ingredientes } from "../conteudo/cardapio.mjs";
import { movimentoReduzido } from "./comum.js";

// Ajustes do movimento (mexa aqui se quiser a queda mais rápida ou mais mole)
const GRAVIDADE = 5200;        // px por segundo ao quadrado
const QUIQUE = 0.28;           // quanto da velocidade volta no quique (0 = não quica)
const VELOCIDADE_PARA = 140;   // abaixo disso a camada para de quicar
const MOLA = 120;              // força que puxa a camada de volta para o centro
const AMORTECE = 14;           // quanto o escorregão perde força

export class Pilha {
  // palco: elemento onde a pilha aparece. opcoes.larguraMax: largura máxima do pão em px.
  constructor(palco, { larguraMax = 440, proporcao = 0.62, chao = 0.16, boiar = false, aoMudar = () => {} } = {}) {
    this.palco = palco;
    this.larguraMax = larguraMax;
    this.proporcao = proporcao;
    this.chao = chao;
    this.aoMudar = aoMudar;
    this.camadas = [];
    this.rodando = false;

    // "mundo" fica no chão, no centro do palco; é ele que encolhe quando a pilha cresce
    this.mundo = document.createElement("div");
    this.mundo.className = "pilha-mundo";
    this.boia = document.createElement("div");
    this.boia.className = "pilha-boia" + (boiar && !movimentoReduzido ? " boiando" : "");
    this.mundo.appendChild(this.boia);
    palco.appendChild(this.mundo);

    this.medir();
    window.addEventListener("resize", () => { this.medir(); this.reorganizar(); });
  }

  // Largura do pão conforme o tamanho do palco (nunca maior que larguraMax, para não ampliar a foto)
  medir() {
    this.larguraBase = Math.min(this.larguraMax, this.palco.clientWidth * this.proporcao);
    this.mundo.style.bottom = `calc(${this.chao * 100}% - 10px)`; // pão encosta na chapa
  }

  // Altura onde a próxima camada pousa (soma do "assenta" de cada camada de baixo)
  alturaDoTopo() {
    const ultima = this.camadas[this.camadas.length - 1];
    if (!ultima) return 0;
    return ultima.base + ingredientes[ultima.id].assenta * ultima.h;
  }

  get ids() { return this.camadas.map((c) => c.id); }

  // Solta um ingrediente do alto. Com movimento reduzido, ele aparece direto no lugar.
  soltar(id, { direto = false } = {}) {
    const dado = ingredientes[id];
    const w = this.larguraBase * dado.largura;
    const h = w * dado.tam[1] / dado.tam[0];
    const el = document.createElement("img");
    el.src = `img/camadas/${id}.webp`;
    el.alt = "";
    el.className = "camada";
    el.width = Math.round(w);
    el.height = Math.round(h);
    el.style.width = `${w}px`;
    el.style.zIndex = String(this.camadas.length + 1);

    const base = this.alturaDoTopo();
    const imediato = direto || movimentoReduzido;
    const camada = {
      id, el, w, h, base,
      y: imediato ? base : base + this.palco.clientHeight / this.escalaAtual() + h,
      v: 0,
      x: imediato ? 0 : (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 16),
      vx: 0,
      r: imediato ? 0 : (Math.random() - 0.5) * 7,
      vr: 0,
      pousou: imediato,
    };
    this.boia.appendChild(el);
    this.camadas.push(camada);
    this.desenhar(camada);
    this.ajustarEscala();
    if (!imediato) this.ligar();
    this.aoMudar(this);
    return camada;
  }

  // Tira a camada de cima (ela sobe e some)
  tirarUltima() {
    const camada = this.camadas.pop();
    if (!camada) return null;
    if (movimentoReduzido) camada.el.remove();
    else {
      camada.el.classList.add("saindo");
      setTimeout(() => camada.el.remove(), 380);
    }
    this.ajustarEscala();
    this.aoMudar(this);
    return camada.id;
  }

  limpar() {
    this.camadas.forEach((c) => c.el.remove());
    this.camadas = [];
    this.ajustarEscala();
    this.aoMudar(this);
  }

  // Termina na hora todas as quedas (usado pelo "pular a montagem")
  assentarTudo() {
    this.camadas.forEach((c) => { c.y = c.base; c.v = 0; c.x = 0; c.vx = 0; c.r = 0; c.vr = 0; c.pousou = true; this.desenhar(c); });
  }

  // Recalcula tamanhos e posições (quando a janela muda de tamanho)
  reorganizar() {
    let base = 0;
    this.camadas.forEach((c) => {
      const dado = ingredientes[c.id];
      c.w = this.larguraBase * dado.largura;
      c.h = c.w * dado.tam[1] / dado.tam[0];
      c.el.style.width = `${c.w}px`;
      c.base = base;
      if (c.pousou) c.y = base;
      base += dado.assenta * c.h;
      this.desenhar(c);
    });
    this.ajustarEscala();
  }

  // Quando a pilha passa da altura do palco, o mundo encolhe (a "câmera" se afasta)
  escalaAtual() { return this._escala || 1; }
  ajustarEscala() {
    const ultima = this.camadas[this.camadas.length - 1];
    const topo = ultima ? ultima.base + ultima.h : 0;
    const espaco = this.palco.clientHeight * (1 - this.chao) * 0.8; // sobra espaço no alto para o recado
    this._escala = topo > espaco ? espaco / topo : 1;
    this.mundo.style.scale = String(this._escala);
    this.topo = topo;
  }

  desenhar(c) {
    c.el.style.left = `${-c.w / 2}px`;
    c.el.style.bottom = `${c.y}px`;
    c.el.style.transform = `translateX(${c.x}px) rotate(${c.r}deg)`;
  }

  ligar() {
    if (this.rodando) return;
    this.rodando = true;
    let antes = performance.now();
    const passo = (agora) => {
      const dt = Math.min(0.033, (agora - antes) / 1000);
      antes = agora;
      let alguemMexendo = false;
      this.camadas.forEach((c, i) => {
        if (!c.pousou) {
          // Queda com gravidade
          c.v -= GRAVIDADE * dt;
          c.y += c.v * dt;
          if (c.y <= c.base) {
            c.y = c.base;
            const forca = Math.abs(c.v);
            if (forca > VELOCIDADE_PARA) {
              c.v = forca * QUIQUE;
              // A camada de baixo afunda um tiquinho com a pancada
              const debaixo = this.camadas[i - 1];
              if (debaixo && forca > 600) { debaixo.el.classList.remove("apertou"); void debaixo.el.offsetWidth; debaixo.el.classList.add("apertou"); }
            } else {
              c.v = 0;
              c.pousou = true;
            }
          }
        }
        // Escorregão: uma mola puxa a camada de volta ao centro e endireita
        if (c.y <= c.base + 40) {
          c.vx += (-MOLA * c.x - AMORTECE * c.vx) * dt;
          c.x += c.vx * dt;
          c.vr += (-MOLA * c.r - AMORTECE * c.vr) * dt;
          c.r += c.vr * dt;
        }
        const parado = c.pousou && Math.abs(c.x) < 0.2 && Math.abs(c.vx) < 0.5 && Math.abs(c.r) < 0.05;
        if (parado) { c.x = 0; c.r = 0; }
        else alguemMexendo = true;
        this.desenhar(c);
      });
      if (alguemMexendo) requestAnimationFrame(passo);
      else this.rodando = false;
    };
    requestAnimationFrame(passo);
  }
}
