// Player 3D do buquê Lírios Azuis. Fundo transparente; depende só do pacote "three".
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { DURACAO } from './etapas';

/**
 * @param {HTMLElement} el  elemento que recebe o canvas (precisa ter largura e altura)
 * @param {object} o
 * @param {string} o.src        caminho do .glb
 * @param {boolean} [o.autoplay=true]  começa quando o elemento aparece na tela
 * @param {(t:number)=>void} [o.onTempo]  chamado a cada quadro com o tempo da animação
 */
export async function montarBuque(el, { src, autoplay = true, onTempo } = {}) {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pequeno = matchMedia('(max-width: 767px)').matches;

  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(src);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, pequeno ? 1.75 : 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  Object.assign(canvas.style, { display: 'block', width: '100%', height: '100%', touchAction: 'pan-y', cursor: 'grab' });
  el.append(canvas);

  const cena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04);
  cena.environment = ambiente.texture;
  cena.environmentIntensity = 0.8;

  const luz = new THREE.DirectionalLight('#fff4ea', 2);
  luz.position.set(-4, 7, 8);
  luz.target.position.set(0, 1, 0);
  luz.castShadow = true;
  luz.shadow.mapSize.setScalar(pequeno ? 1024 : 2048);
  Object.assign(luz.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, far: 25 });
  luz.shadow.normalBias = 0.03;
  luz.shadow.radius = 5;
  luz.shadow.intensity = 0.7;
  const contraluz = new THREE.DirectionalLight('#ffd9ee', 1.8);
  contraluz.position.set(3, 5, -8);
  cena.add(luz, luz.target, contraluz);

  const giro = new THREE.Group();
  giro.add(gltf.scene);
  cena.add(giro);
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.frustumCulled = false; // as peças mudam de forma durante a animação
    o.castShadow = !o.material.transparent;
    o.receiveShadow = true;
    if (o.material.alphaTest) o.material.alphaToCoverage = true;
  });

  const mixer = new THREE.AnimationMixer(gltf.scene);
  const acao = mixer.clipAction(gltf.animations[0]);
  acao.setLoop(THREE.LoopOnce);
  acao.clampWhenFinished = true;
  acao.play();

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  const suave = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  let t = calmo ? DURACAO : 0, tocando = autoplay && !calmo, visivel = false, descartado = false;
  let angulo = 0, alvo = 0, arrasto = null, quadro = 0, ultimo = 0, repouso = 0;

  function desenhar() {
    acao.paused = false;
    mixer.setTime(Math.min(t, DURACAO - 1e-3));
    const balanco = calmo ? 0 : Math.sin(repouso * 0.7) * 0.16 * suave(repouso / 2);
    giro.rotation.y = angulo + balanco;
    // o quadro abre aos poucos, à medida que o buquê cresce
    const abre = suave((t - 9.5) / 3.5);
    const meiaAltura = 2.9 + 0.4 * abre, meiaLargura = 2.75 + 0.3 * abre;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const d = Math.max(meiaAltura / tan, meiaLargura / (tan * camera.aspect)) + 1;
    const y = 1.0 + 0.05 * abre;
    camera.position.set(0, y + d * 0.1, d);
    camera.lookAt(0, y, 0);
    renderer.render(cena, camera);
    onTempo?.(t);
  }
  function laco(agora) {
    quadro = 0;
    if (descartado) return;
    const dt = Math.min(0.1, Math.max(0, agora - ultimo) / 1000);
    ultimo = agora;
    if (tocando) { t += dt; if (t >= DURACAO) { t = DURACAO; tocando = false; repouso = 0; } }
    else if (t >= DURACAO && !arrasto) repouso += dt;
    if (!arrasto && t < DURACAO) alvo *= 1 - dt;
    angulo += (alvo - angulo) * Math.min(1, dt * 8);
    desenhar();
    const parado = !tocando && Math.abs(alvo - angulo) < 1e-3 && (calmo || t < DURACAO);
    if (visivel && !document.hidden && !parado) pedir();
  }
  function pedir() {
    if (quadro || descartado) return;
    // depois de uma pausa, o relógio recomeça do quadro atual
    if (performance.now() - ultimo > 100) ultimo = performance.now();
    quadro = requestAnimationFrame(laco);
  }
  function medir() {
    const { clientWidth: w, clientHeight: h } = el;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    desenhar();
  }

  const aoDescer = (e) => { arrasto = { x: e.clientX, a: alvo }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; };
  const aoMover = (e) => { if (arrasto) { alvo = arrasto.a + (e.clientX - arrasto.x) * 0.009; pedir(); } };
  const aoSoltar = () => { arrasto = null; canvas.style.cursor = 'grab'; pedir(); };
  canvas.addEventListener('pointerdown', aoDescer);
  canvas.addEventListener('pointermove', aoMover);
  canvas.addEventListener('pointerup', aoSoltar);
  canvas.addEventListener('pointercancel', aoSoltar);
  document.addEventListener('visibilitychange', pedir);
  const tamanho = new ResizeObserver(medir);
  tamanho.observe(el);
  const olho = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) pedir(); }, { threshold: 0.15 });
  olho.observe(el);
  medir();

  return {
    get tempo() { return t; },
    get tocando() { return tocando; },
    tocar() { if (t >= DURACAO) t = 0; alvo = 0; tocando = true; pedir(); },
    pausar() { tocando = false; },
    irPara(s) { t = Math.min(DURACAO, Math.max(0, s)); repouso = 0; desenhar(); pedir(); },
    remover() {
      descartado = true;
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      olho.disconnect();
      document.removeEventListener('visibilitychange', pedir);
      gltf.scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } });
      ambiente.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
