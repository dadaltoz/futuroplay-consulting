// Parte 3D da torre (carregada só quando o navegador desenha WebGL).
// Importações nomeadas: o build leva só estas peças do Three.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group,
  MeshStandardMaterial, Vector2, Mesh, LatheGeometry, BoxGeometry, TorusGeometry, SRGBColorSpace,
} from "three";
const THREE = { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, MeshStandardMaterial, Vector2, Mesh, LatheGeometry, BoxGeometry, TorusGeometry, SRGBColorSpace };

export function montarTorre3D(palco, { girar = true } = {}) {

  const largura = palco.clientWidth || 96;
  const altura = palco.clientHeight || 132;
  const render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  render.setPixelRatio(Math.min(2, devicePixelRatio));
  render.setSize(largura, altura);
  render.outputColorSpace = THREE.SRGBColorSpace;

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, largura / altura, 0.1, 50);
  camera.position.set(0, 2.1, 8.4);
  camera.lookAt(0, 1.3, 0);

  // Luz: céu claro por cima, chão petróleo por baixo, uma luz forte de lado
  cena.add(new THREE.HemisphereLight(0xffffff, 0x0b2a38, 1.4));
  const sol = new THREE.DirectionalLight(0xffffff, 2.4);
  sol.position.set(3, 5, 4);
  cena.add(sol);
  const contraluz = new THREE.DirectionalLight(0xff8a70, 1.1);
  contraluz.position.set(-4, 3, -3);
  cena.add(contraluz);

  const peca = new THREE.Group();
  const petroleo = new THREE.MeshStandardMaterial({ color: 0x0b4a63, roughness: 0.38, metalness: 0.18 });

  // Corpo da torre: um perfil girado (base larga, corpo, colar e topo)
  const perfil = [
    [0, 0], [1.0, 0], [1.02, 0.12], [0.9, 0.22], [0.88, 0.34], [0.7, 0.44], [0.58, 0.62],
    [0.52, 1.55], [0.6, 1.68], [0.72, 1.76], [0.72, 2.02], [0, 2.02],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  peca.add(new THREE.Mesh(new THREE.LatheGeometry(perfil, 48), petroleo));

  // Ameias do topo: seis blocos em volta, como na torre do símbolo
  for (let i = 0; i < 6; i++) {
    const bloco = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 0.22), petroleo);
    const ang = (i / 6) * Math.PI * 2;
    bloco.position.set(Math.sin(ang) * 0.6, 2.2, Math.cos(ang) * 0.6);
    bloco.rotation.y = ang;
    peca.add(bloco);
  }

  // A órbita vermelha em volta da base, como a elipse do símbolo
  const orbita = new THREE.Mesh(
    new THREE.TorusGeometry(1.32, 0.045, 12, 96),
    new THREE.MeshStandardMaterial({ color: 0xff3d24, roughness: 0.3, metalness: 0.1, emissive: 0x5a0d04 })
  );
  orbita.rotation.x = Math.PI / 2 - 0.32;
  orbita.rotation.z = 0.22;
  orbita.position.y = 0.42;
  peca.add(orbita);

  cena.add(peca);
  palco.appendChild(render.domElement);
  palco.classList.add("com-3d");
  palco.closest(".pedestal, .torre-guia")?.classList.add("com-3d");

  const estado = { altura: 0, inclinacao: 0, giro: 0 };
  let visivel = true;
  const observador = new IntersectionObserver(([e]) => (visivel = e.isIntersecting));
  observador.observe(palco);

  render.setAnimationLoop(() => {
    if (!visivel) return; // não desenha fora da tela
    if (girar) estado.giro += 0.006;
    peca.rotation.y = estado.giro;
    peca.position.y = estado.altura * 0.6;
    peca.rotation.z = estado.inclinacao;
    orbita.rotation.z = 0.22 + Math.sin(estado.giro * 2) * 0.05;
    render.render(cena, camera);
  });

  return {
    estado,
    parar() {
      render.setAnimationLoop(null);
      observador.disconnect();
    },
  };
}
