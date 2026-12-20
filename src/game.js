// Saucer Strike 3D — designed by Harry, built with Claude.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// ============================================================
//  HELPERS
// ============================================================
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const TAU = Math.PI * 2, DEG = Math.PI / 180;
const touchy = matchMedia('(pointer: coarse)').matches;
const V = () => new THREE.Vector3();

// ============================================================
//  RENDERER, SCENE, CAMERA, BLOOM
// ============================================================
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: !touchy, powerPreference: 'high-performance' });
} catch (e) {
  $('loading').innerHTML = '<div style="text-align:center;padding:20px">Your browser can\'t do 3D graphics 😢<br><br><a style="color:#ffef5a" href="classic.html">Play the classic 2D version</a></div>';
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, touchy ? 1.35 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
$('stage').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020108);
scene.fog = new THREE.Fog(0x080416, 90, 260);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.4;

const FOV = 60, CAMZ = 15, FZ = -38;   // FZ = how far away the alien formation is
const camera = new THREE.PerspectiveCamera(FOV, innerWidth / innerHeight, 0.1, 3000);
camera.position.set(0, 3, CAMZ);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.55, 0.4, 1.0);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// ---- lights ----
scene.add(new THREE.HemisphereLight(0x8fa0ff, 0x2a0a3a, 0.45));
const key = new THREE.DirectionalLight(0xf2f5ff, 1.9); key.position.set(-30, 40, 40); scene.add(key);
const rimLight = new THREE.DirectionalLight(0xffc48a, 1.6); rimLight.position.set(300, 200, -600); scene.add(rimLight);
const flashLights = [];
for (let i = 0; i < 3; i++) { const l = new THREE.PointLight(0xff9a40, 0, 45, 1.6); scene.add(l); flashLights.push(l); }

// ============================================================
//  TEXTURES (all drawn with code)
// ============================================================
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const glowTex = canvasTex(128, 128, g => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.2, 'rgba(255,255,255,0.65)');
  r.addColorStop(0.5, 'rgba(255,255,255,0.15)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const planetTex = canvasTex(1024, 512, (g, w, h) => {
  const pal = ['#7a3a1e', '#b8693a', '#e3b07a', '#f6e3bf', '#c98552', '#9a4f2a', '#e8c595', '#d49a62'].map(hex);
  const ph = [rand(0, 9), rand(0, 9), rand(0, 9)];
  for (let y = 0; y < h; y++) {
    const v = y / h;
    let n = Math.sin(v * 31 + ph[0]) * 0.5 + Math.sin(v * 83 + ph[1]) * 0.25 + Math.sin(v * 11 + ph[2]) * 0.6;
    n = clamp((n + 1.35) / 2.7, 0, 0.999) * (pal.length - 1);
    const i = Math.floor(n), f = n - i, a = pal[i], b = pal[i + 1];
    g.fillStyle = `rgb(${a[0] + (b[0] - a[0]) * f | 0},${a[1] + (b[1] - a[1]) * f | 0},${a[2] + (b[2] - a[2]) * f | 0})`;
    g.fillRect(0, y, w, 1);
  }
  for (let i = 0; i < 900; i++) {
    const c = pick(pal);
    g.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${rand(0.05, 0.22)})`;
    g.beginPath(); g.ellipse(rand(0, w), rand(0, h), rand(20, 160), rand(0.8, 3.5), 0, 0, TAU); g.fill();
  }
  // a big storm
  g.fillStyle = 'rgba(160,60,30,0.85)'; g.beginPath(); g.ellipse(690, 320, 58, 24, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(230,140,90,0.7)'; g.beginPath(); g.ellipse(690, 320, 36, 13, 0, 0, TAU); g.fill();
});
const ringTex = canvasTex(512, 4, (g, w, h) => {
  for (let x = 0; x < w; x++) {
    const a = x < 12 || x > w - 8 ? 0 : clamp(0.25 + Math.sin(x * 0.09) * 0.25 + Math.sin(x * 0.53) * 0.2 + rand(-0.1, 0.1), 0, 0.9) * (x > 300 && x < 330 ? 0.1 : 1);
    g.fillStyle = `rgba(${220 + rand(-20, 20) | 0},${190 + rand(-20, 20) | 0},${150 + rand(-20, 20) | 0},${a})`;
    g.fillRect(x, 0, 1, h);
  }
});
const moonTex = canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = '#8d8a92'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const x = rand(0, w), y = rand(0, h), r = Math.pow(Math.random(), 3) * 26 + 2;
    g.fillStyle = `rgba(40,38,48,${rand(0.15, 0.4)})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.fillStyle = `rgba(220,220,230,${rand(0.08, 0.2)})`; g.beginPath(); g.arc(x - r * 0.25, y - r * 0.25, r * 0.8, 0, TAU); g.fill();
  }
});
const reticleTex = canvasTex(128, 128, g => {
  g.strokeStyle = '#9ff3ff'; g.lineWidth = 5;
  g.beginPath(); g.arc(64, 64, 40, 0, TAU); g.stroke();
  g.lineWidth = 6;
  for (const [x1, y1, x2, y2] of [[64, 6, 64, 34], [64, 94, 64, 122], [6, 64, 34, 64], [94, 64, 122, 64]]) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
  g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 5, 0, TAU); g.fill();
});

// ============================================================
//  SPACE BACKGROUND: planet with rings, moon, sun, nebula, stars
// ============================================================
const bg = new THREE.Group(); scene.add(bg);
const planet = new THREE.Mesh(new THREE.SphereGeometry(110, 96, 64),
  new THREE.MeshStandardMaterial({ map: planetTex, roughness: 1, metalness: 0, fog: false }));
planet.position.set(-330, -150, -760); planet.rotation.z = 0.35; bg.add(planet);
{
  const inner = 140, outer = 250, geo = new THREE.RingGeometry(inner, outer, 160, 1);
  const p = geo.attributes.position, uv = geo.attributes.uv, v = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5); }
  const ring = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: ringTex, transparent: true, opacity: 0.75, side: THREE.DoubleSide, roughness: 1, fog: false, depthWrite: false }));
  ring.position.copy(planet.position); ring.rotation.set(-Math.PI / 2 + 0.32, 0.25, 0.35); bg.add(ring);
  const atmo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(1.0, 0.6, 0.35), blending: THREE.AdditiveBlending, transparent: true, opacity: 0.35, fog: false, depthWrite: false }));
  atmo.scale.setScalar(330); atmo.position.copy(planet.position).add(new THREE.Vector3(0, 0, -60)); bg.add(atmo);
}
const moon = new THREE.Mesh(new THREE.SphereGeometry(16, 48, 32), new THREE.MeshStandardMaterial({ map: moonTex, roughness: 1, fog: false }));
moon.position.set(-120, 95, -420); bg.add(moon);
const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(2.6, 2, 1.4), blending: THREE.AdditiveBlending, transparent: true, fog: false, depthWrite: false }));
sunSprite.scale.setScalar(160); sunSprite.position.set(700, 420, -1000); bg.add(sunSprite);
for (const [x, y, s, c, o] of [[-300, 150, 900, [0.5, 0.15, 0.9], 0.16], [350, -160, 800, [0.1, 0.35, 0.9], 0.14],
                               [0, 320, 700, [0.9, 0.2, 0.6], 0.1], [-450, -250, 700, [0.2, 0.6, 0.9], 0.1], [550, 100, 600, [0.6, 0.2, 0.8], 0.12]]) {
  const n = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(...c), blending: THREE.AdditiveBlending, transparent: true, opacity: o, fog: false, depthWrite: false }));
  n.scale.setScalar(s); n.position.set(x, y, -1100); bg.add(n);
}
// far stars
{
  const N = 3500, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const v = V().randomDirection().multiplyScalar(rand(1300, 1600));
    if (v.z > 200) v.z *= -1;
    pos.set([v.x, v.y, v.z], i * 3);
    const t = Math.random(), b = rand(0.5, 1.6);
    col.set(t < 0.15 ? [b, b * 0.8, b * 0.6] : t < 0.35 ? [b * 0.7, b * 0.85, b * 1.2] : [b, b, b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  bg.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2 * renderer.getPixelRatio(), sizeAttenuation: false, vertexColors: true, map: glowTex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })));
}
// fast stars streaming past (makes it feel like we're flying)
const STREAM = 500;
const streamPos = new Float32Array(STREAM * 3);
for (let i = 0; i < STREAM; i++) streamPos.set([rand(-90, 90), rand(-60, 60), rand(-320, 20)], i * 3);
const streamGeo = new THREE.BufferGeometry(); streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
scene.add(new THREE.Points(streamGeo, new THREE.PointsMaterial({ size: 0.45, color: 0xcfe2ff, map: glowTex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })));

// ============================================================
//  SHARED GEOMETRY + MATERIALS
// ============================================================
const G = {
  sphere: new THREE.SphereGeometry(1, 40, 28),
  sphereLo: new THREE.SphereGeometry(1, 16, 12),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 14),
  taper: new THREE.CylinderGeometry(1, 0.55, 1, 12),
  cone: new THREE.ConeGeometry(1, 1, 18),
  dome: new THREE.SphereGeometry(1, 40, 24, 0, TAU, 0, Math.PI * 0.6),
  box: new THREE.BoxGeometry(1, 1, 1),
  torus: new THREE.TorusGeometry(1, 0.18, 10, 24, Math.PI),
  chunk: new THREE.IcosahedronGeometry(1, 0),
};
const bright = (r, g, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) });
const M = {
  eyeWhite: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1 }),
  pupil: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.05, metalness: 0.3 }),
  glowYellow: bright(5, 4.2, 0.8),
  glowOrange: bright(6, 1.8, 0.25),
  gold: new THREE.MeshStandardMaterial({ color: 0xffc94a, metalness: 1, roughness: 0.22 }),
  darkMetal: new THREE.MeshStandardMaterial({ color: 0x2b303c, metalness: 0.9, roughness: 0.35 }),
  tooth: new THREE.MeshStandardMaterial({ color: 0xfff6e0, roughness: 0.3 }),
  mouth: new THREE.MeshStandardMaterial({ color: 0x0a2a12, roughness: 0.6 }),
};
function mesh(geo, mat, p = [0, 0, 0], s = [1, 1, 1]) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(p[0], p[1], p[2]);
  if (typeof s === 'number') m.scale.setScalar(s); else m.scale.set(s[0], s[1], s[2]);
  return m;
}
function addEyes(g, xs, y, z, r) {
  for (const x of xs) {
    const ew = mesh(G.sphere, M.eyeWhite, [x, y, z], r);
    ew.add(mesh(G.sphereLo, M.pupil, [0, 0, 0.62], 0.5));
    g.add(ew);
  }
}

// ============================================================
//  THE ALIENS
// ============================================================
const KIND = {
  blob:  { r: 1.9, hp: 1, pts: 100, col: [0.25, 1, 0.35] },
  squid: { r: 2.1, hp: 2, pts: 200, col: [0.7, 0.3, 1] },
  brute: { r: 2.8, hp: 3, pts: 400, col: [1, 0.25, 0.15] },
};

function makeBlob() {
  const g = new THREE.Group();
  const body = new THREE.MeshPhysicalMaterial({ color: 0x1fd83a, roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.25, emissive: 0x052a0a, envMapIntensity: 0.5 });
  const dark = new THREE.MeshPhysicalMaterial({ color: 0x1c9a33, roughness: 0.35, clearcoat: 0.7 });
  const b = mesh(G.sphere, body, [0, 0, 0], [1.8, 1.7, 1.7]); g.add(b);
  const feet = [];
  for (let i = -1; i <= 1; i++) { const f = mesh(G.sphereLo, dark, [i * 0.9, -1.5, 0.3], 0.5); g.add(f); feet.push(f); }
  addEyes(g, [-0.62, 0.62], 0.35, 1.32, 0.5);
  const tips = [];
  for (const s of [-1, 1]) {
    const st = mesh(G.cyl, dark, [s * 0.8, 1.95, 0], [0.08, 1.1, 0.08]); st.rotation.z = -s * 0.35; g.add(st);
    const tip = mesh(G.sphereLo, M.glowYellow, [s * 1.0, 2.5, 0], 0.22); g.add(tip); tips.push(tip);
  }
  const m = mesh(G.torus, M.mouth, [0, -0.45, 1.55], [0.42, 0.42, 0.42]); m.rotation.z = Math.PI; g.add(m);
  g.userData = { mats: [body, dark], anim: (t) => {
    feet.forEach((f, i) => f.position.y = -1.5 + Math.sin(t * 10 + i * 2) * 0.18);
    const sq = 1 + Math.sin(t * 7) * 0.05; b.scale.set(1.8 * sq, 1.7 / sq, 1.7 * sq);
    tips.forEach((tp, i) => tp.position.y = 2.5 + Math.sin(t * 6 + i * 3) * 0.12);
  } };
  return g;
}

function makeSquid() {
  const g = new THREE.Group();
  const head = new THREE.MeshPhysicalMaterial({ color: 0x9a3cf0, roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.2, emissive: 0x1a0430, iridescence: 0.5, envMapIntensity: 0.5 });
  const dark = new THREE.MeshPhysicalMaterial({ color: 0x6a1fb0, roughness: 0.35, clearcoat: 0.6 });
  g.add(mesh(G.dome, head, [0, -0.2, 0], [1.9, 2.1, 1.9]));
  g.add(mesh(G.sphere, dark, [0, -0.85, 0], [1.82, 0.38, 1.82]));
  addEyes(g, [0], 0.45, 1.25, 0.78);
  for (const [x, y, z, r] of [[-1.1, 1.1, 0.9, 0.22], [1.0, 1.35, 0.8, 0.18], [0.2, 1.75, 0.6, 0.15], [-0.4, 1.6, -0.9, 0.2], [1.3, 0.6, -0.8, 0.2]]) g.add(mesh(G.sphereLo, dark, [x, y, z], r));
  const tents = [];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + 0.3;
    let parent = new THREE.Group(); parent.position.set(Math.cos(a) * 1.15, -0.95, Math.sin(a) * 1.15); g.add(parent);
    const chain = [];
    let w = 0.28;
    for (let k = 0; k < 3; k++) {
      const seg = mesh(G.taper, dark, [0, -0.45, 0], [w, 0.95, w]);
      const piv = new THREE.Group(); piv.add(seg); parent.add(piv); chain.push(piv);
      const next = new THREE.Group(); next.position.y = -0.9; piv.add(next); parent = next; w *= 0.72;
    }
    const tip = mesh(G.sphereLo, M.glowYellow, [0, -0.05, 0], 0.13); parent.add(tip);
    tents.push({ chain, a });
  }
  g.userData = { mats: [head, dark], anim: (t) => {
    tents.forEach((tn, i) => tn.chain.forEach((p, k) => {
      p.rotation.x = Math.sin(t * 4 + i + k * 0.9) * 0.35 * Math.sin(tn.a) + (k === 0 ? 0.3 * Math.sin(tn.a) : 0);
      p.rotation.z = Math.cos(t * 4 + i + k * 0.9) * 0.35 * Math.cos(tn.a) - (k === 0 ? 0.3 * Math.cos(tn.a) : 0);
    }));
  } };
  return g;
}

const bruteBodyGeo = new RoundedBoxGeometry(4.2, 3.2, 3, 5, 0.75);
const brutePlateGeo = new RoundedBoxGeometry(3.4, 0.9, 0.5, 3, 0.2);
function makeBrute() {
  const g = new THREE.Group();
  const body = new THREE.MeshPhysicalMaterial({ color: 0xd8262a, metalness: 0.5, roughness: 0.32, clearcoat: 0.8, emissive: 0x2a0000 });
  g.add(new THREE.Mesh(bruteBodyGeo, body));
  g.add(mesh(brutePlateGeo, M.darkMetal, [0, -0.85, 1.35]));
  for (const s of [-1, 1]) {
    g.add(mesh(G.sphereLo, M.glowOrange, [s * 0.85, 0.45, 1.42], 0.36));
    const brow = mesh(G.box, M.darkMetal, [s * 0.85, 1.0, 1.5], [1.15, 0.24, 0.35]); brow.rotation.z = -s * 0.42; g.add(brow);
    const horn = mesh(G.cone, M.gold, [s * 1.45, 2.15, 0], [0.42, 1.7, 0.42]); horn.rotation.z = -s * 0.5; g.add(horn);
  }
  for (let i = 0; i < 6; i++) { const t = mesh(G.cone, M.tooth, [-1.1 + i * 0.44, -0.12, 1.5], [0.17, 0.45, 0.17]); t.rotation.x = Math.PI; g.add(t); }
  const claws = [];
  for (const s of [-1, 1]) {
    const arm = new THREE.Group(); arm.position.set(s * 2.4, -0.2, 0.3); g.add(arm);
    arm.add(mesh(G.sphere, M.darkMetal, [s * 0.35, 0, 0], 0.75));
    for (const k of [-1, 1]) { const p = mesh(G.cone, M.gold, [s * 0.75, k * 0.35, 0.45], [0.22, 0.8, 0.22]); p.rotation.x = Math.PI / 2; p.rotation.z = k * 0.4; arm.add(p); }
    claws.push(arm);
  }
  g.userData = { mats: [body], anim: (t) => {
    claws.forEach((c, i) => { c.position.y = -0.2 + Math.sin(t * 4 + i * Math.PI) * 0.35; c.rotation.z = Math.sin(t * 4 + i) * 0.2; });
  } };
  return g;
}
const MAKERS = { blob: makeBlob, squid: makeSquid, brute: makeBrute };

// ============================================================
//  YOUR FLYING SAUCER
// ============================================================
function makeSaucer() {
  const g = new THREE.Group();
  const prof = [[0, -0.55], [0.9, -0.6], [1.7, -0.45], [2.45, -0.18], [2.85, 0], [2.45, 0.2], [1.6, 0.42], [0.9, 0.52], [0, 0.55]].map(([x, y]) => new THREE.Vector2(x, y));
  const hull = new THREE.MeshPhysicalMaterial({ color: 0xd5dbe6, metalness: 1, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.1 });
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 72), hull); g.add(body);
  const band = mesh(new THREE.TorusGeometry(2.82, 0.07, 10, 90), M.darkMetal); band.rotation.x = Math.PI / 2; g.add(band);
  const panel = mesh(new THREE.TorusGeometry(1.75, 0.05, 8, 72), M.darkMetal, [0, 0.4, 0]); panel.rotation.x = Math.PI / 2; g.add(panel);
  // pilot
  const pilot = new THREE.MeshPhysicalMaterial({ color: 0x4dff6a, roughness: 0.3, clearcoat: 1, emissive: 0x0a3010 });
  const head = mesh(G.sphere, pilot, [0, 0.95, 0], 0.48); g.add(head);
  for (const s of [-1, 1]) {
    g.add(mesh(G.sphereLo, M.pupil, [s * 0.18, 1.0, -0.4], [0.12, 0.16, 0.1]));
    const ant = mesh(G.cyl, pilot, [s * 0.18, 1.55, 0], [0.04, 0.5, 0.04]); ant.rotation.z = -s * 0.3; g.add(ant);
    g.add(mesh(G.sphereLo, M.glowYellow, [s * 0.27, 1.8, 0], 0.08));
  }
  // glass dome
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x9fe8ff, metalness: 0, roughness: 0.03, transparent: true, opacity: 0.28, clearcoat: 1, envMapIntensity: 2.5, depthWrite: false, side: THREE.DoubleSide });
  const dome = mesh(new THREE.SphereGeometry(1.2, 48, 24, 0, TAU, 0, Math.PI / 2), glass, [0, 0.48, 0]); dome.renderOrder = 2; g.add(dome);
  // spinning rim lights
  const rim = new THREE.Group(); g.add(rim);
  const lightCols = [[6, 0.5, 0.8], [6, 5, 0.5], [0.5, 6, 1.5], [0.5, 3, 6], [4, 0.6, 6]];
  const lamps = [];
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU, m = new THREE.MeshBasicMaterial({ color: new THREE.Color(...lightCols[i % 5]) });
    const l = mesh(G.sphereLo, m, [Math.cos(a) * 2.6, 0.06, Math.sin(a) * 2.6], 0.13); rim.add(l); lamps.push({ m, c: new THREE.Color(...lightCols[i % 5]) });
  }
  // engine glow underneath
  const engine = mesh(new THREE.TorusGeometry(0.9, 0.16, 10, 48), bright(0.6, 4, 5), [0, -0.58, 0]); engine.rotation.x = Math.PI / 2; g.add(engine);
  const under = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(0.3, 2.5, 3), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  under.scale.set(4, 2.2, 1); under.position.y = -0.9; g.add(under);
  const light = new THREE.PointLight(0x66ffee, 18, 9, 1.5); light.position.y = -1.2; g.add(light);
  g.userData = { anim: (t) => {
    rim.rotation.y = t * 1.6;
    lamps.forEach((l, i) => l.m.color.copy(l.c).multiplyScalar(Math.floor(t * 8 + i) % 3 === 0 ? 1 : 0.12));
    under.material.opacity = 0.7 + Math.sin(t * 14) * 0.2;
  } };
  g.scale.setScalar(0.72);
  return g;
}

// ============================================================
//  PARTICLES (fire, sparks, smoke)
// ============================================================
class Particles {
  constructor(max, additive, soft) {
    this.max = max; this.list = [];
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.size = new Float32Array(max); this.alpha = new Float32Array(max);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('pcolor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 1 }, uSoft: { value: soft } },
      vertexShader: `attribute float size; attribute float alpha; attribute vec3 pcolor; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC=pcolor; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=size*uScale/max(0.5,-mv.z); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA; uniform float uSoft;
        void main(){ float r=length(gl_PointCoord-0.5)*2.0; if(r>1.0) discard; gl_FragColor=vec4(vC, vA*pow(1.0-r,uSoft)); }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 4 : 3;
    this.geo = g; scene.add(this.points);
  }
  add(p) { if (this.list.length < this.max) { p.t = 0; this.list.push(p); } }
  update(dt) {
    const L = this.list;
    for (let i = L.length - 1; i >= 0; i--) {
      const p = L[i]; p.t += dt;
      if (p.t >= p.life) { L[i] = L[L.length - 1]; L.pop(); continue; }
      const d = Math.exp(-p.drag * dt);
      p.vx *= d; p.vy *= d; p.vz *= d; p.vy += (p.lift || 0) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    }
    for (let i = 0; i < L.length; i++) {
      const p = L[i], k = p.t / p.life;
      this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
      this.col[i * 3] = p.c0[0] + (p.c1[0] - p.c0[0]) * k; this.col[i * 3 + 1] = p.c0[1] + (p.c1[1] - p.c0[1]) * k; this.col[i * 3 + 2] = p.c0[2] + (p.c1[2] - p.c0[2]) * k;
      this.size[i] = p.s0 + (p.s1 - p.s0) * k;
      this.alpha[i] = p.a * (k < 0.1 && p.fadeIn ? k / 0.1 : 1 - k * k);
    }
    for (const n of ['position', 'pcolor', 'size', 'alpha']) this.geo.attributes[n].needsUpdate = true;
    this.geo.setDrawRange(0, L.length);
  }
  clear() { this.list.length = 0; }
}
const fire = new Particles(4000, true, 1.6);
const smoke = new Particles(900, false, 1.2);

// debris chunks + shockwave rings
const debris = [];
const debrisPool = [];
function getChunk(mat) {
  const m = debrisPool.pop() || new THREE.Mesh(G.chunk);
  m.material = mat; m.visible = true; scene.add(m); return m;
}
const rings = [];
const ringGeo = new THREE.RingGeometry(0.85, 1, 64);

function explode(p, col, size) {
  const [cr, cg, cb] = col;
  // explosions right next to the camera get smaller so they don't fill the whole screen
  size *= clamp((camera.position.z - p.z) / 40, 0.4, 1);
  const n = Math.floor(45 * size);
  for (let i = 0; i < n; i++) {
    const v = V().randomDirection().multiplyScalar(rand(3, 15) * size);
    const hot = Math.random() < 0.5;
    fire.add({ x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, drag: 3.2, life: rand(0.45, 1.1) * (0.8 + size * 0.2),
      c0: hot ? [4, 3.2, 2.2] : [3.5, 1.6, 0.4], c1: [0.6, 0.08, 0.02], s0: rand(1.4, 3.2) * size, s1: rand(0.3, 1) * size, a: 1 });
  }
  for (let i = 0; i < 22 * size; i++) {
    const v = V().randomDirection().multiplyScalar(rand(14, 32) * Math.sqrt(size));
    fire.add({ x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, drag: 1.4, life: rand(0.4, 0.9),
      c0: [cr * 5, cg * 5, cb * 5], c1: [cr, cg, cb], s0: 0.45, s1: 0.1, a: 1 });
  }
  for (let i = 0; i < 14 * size; i++) {
    const v = V().randomDirection().multiplyScalar(rand(1, 5) * size);
    smoke.add({ x: p.x + v.x * 0.2, y: p.y + v.y * 0.2, z: p.z + v.z * 0.2, vx: v.x, vy: v.y, vz: v.z, drag: 1.5, lift: 0.8, life: rand(1.3, 2.4),
      c0: [0.16, 0.13, 0.17], c1: [0.05, 0.05, 0.07], s0: rand(1.5, 2.5) * size, s1: rand(4, 7) * size, a: 0.55, fadeIn: true });
  }
  const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.8, 0.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  r.position.copy(p); r.lookAt(camera.position); scene.add(r);
  rings.push({ m: r, t: 0, life: 0.5, max: 9 * size });
  const l = flashLights.reduce((a, b) => a.intensity < b.intensity ? a : b);
  l.position.copy(p); l.intensity = Math.min(450, 350 * size * size); l.color.setRGB(1, 0.6, 0.3);
}
function blast(p, kindName, size) {
  explode(p, KIND[kindName] ? KIND[kindName].col : [0.4, 1, 1], size);
}
function sparks(p, col) {
  for (let i = 0; i < 10; i++) {
    const v = V().randomDirection().multiplyScalar(rand(6, 16));
    v.z = Math.abs(v.z);
    fire.add({ x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, drag: 3, life: 0.3, c0: [col[0] * 5, col[1] * 5, col[2] * 5], c1: [1, 0.5, 0.2], s0: 0.5, s1: 0.1, a: 1 });
  }
}
function throwDebris(p, mats, n) {
  for (let i = 0; i < n; i++) {
    const m = getChunk(pick(mats));
    m.position.copy(p); m.scale.setScalar(rand(0.2, 0.55));
    const v = V().randomDirection().multiplyScalar(rand(6, 16));
    debris.push({ m, v, spin: V().set(rand(-8, 8), rand(-8, 8), rand(-8, 8)), t: 0, life: rand(1, 1.8), s: m.scale.x });
  }
}

// ============================================================
//  SOUND (all made with code)
// ============================================================
let AC = null, muted = localStorage.getItem('saucerMuted') === '1', noiseBuf = null;
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } }
  if (AC.state === 'suspended') AC.resume();
}
function tone(f1, f2, dur, type, vol, delay = 0) {
  if (!AC || muted) return;
  const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(1, f2), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, vol, freq) {
  if (!AC || muted) return;
  if (!noiseBuf) {
    noiseBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = AC.currentTime, s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(50, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(AC.destination); s.start(t); s.stop(t + dur + 0.05);
}
const SFX = {
  shoot() { tone(1300, 240, 0.13, 'sawtooth', 0.025); tone(700, 120, 0.1, 'square', 0.02); },
  hit()   { tone(500, 160, 0.07, 'sawtooth', 0.05); },
  boom()  { noise(0.7, 0.4, 2600); tone(160, 35, 0.5, 'sine', 0.3); },
  big()   { noise(1.4, 0.55, 3400); tone(120, 22, 1.1, 'sine', 0.4); tone(70, 18, 1.2, 'triangle', 0.25); },
  zap()   { tone(240, 640, 0.14, 'triangle', 0.025); },
  dive()  { tone(1500, 260, 0.6, 'sine', 0.035); },
  hurt()  { noise(0.9, 0.55, 1600); tone(700, 55, 0.8, 'sawtooth', 0.15); },
  wave()  { [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.16, 'square', 0.05, i * 0.1)); },
  power() { [660, 880, 1320, 1760].forEach((f, i) => tone(f, f * 1.02, 0.12, 'triangle', 0.07, i * 0.07)); },
  launch() { noise(1.0, 0.35, 1400); tone(180, 900, 0.7, 'sawtooth', 0.05); },
  over()  { [392, 330, 262, 196].forEach((f, i) => tone(f, f * 0.97, 0.4, 'triangle', 0.12, i * 0.28)); },
};

// ============================================================
//  GAME STATE
// ============================================================
let state = 'title', time = 0, score = 0, best = +(localStorage.getItem('saucerBest3d') || 0);
let wave = 0, lives = 3, shake = 0, overT = 0, paused = false, newBest = false;
let bullets = [], shots = [], enemies = [];
let diveT = 0, formT = 0, waveDelay = 0, spawned = false, formCols = 4, formRows = 2;
// rockets: earn one for every KILLS_PER_ROCKET aliens you zap with lasers
const KILLS_PER_ROCKET = 10, MAX_ROCKETS = 3;
let rockets = 0, rocketCharge = 0, rocketsLive = [], everUnlocked = false;

const saucer = makeSaucer(); scene.add(saucer);
const player = { pos: V(), prev: V(), vel: V(), inv: 0, cool: 0, dead: 0 };
const reticle = new THREE.Sprite(new THREE.SpriteMaterial({ map: reticleTex, color: new THREE.Color(1.3, 1.3, 1.3), transparent: true, opacity: 0.75, depthTest: false, depthWrite: false, fog: false }));
reticle.scale.setScalar(5); reticle.renderOrder = 10; scene.add(reticle);

const boltGeo = new THREE.CylinderGeometry(0.13, 0.13, 3.2, 8);
const boltMat = bright(0.5, 3.5, 4);
const boltGlowMat = new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(0.3, 2, 2.5), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
const shotGeo = new THREE.SphereGeometry(0.38, 16, 12);
const shotMats = { pink: bright(5, 0.8, 3.5), orange: bright(6, 2, 0.4) };
const shotGlow = { pink: new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(2.5, 0.3, 1.8), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }),
                   orange: new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(3, 1, 0.2), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }) };

// title screen showcase aliens
let demo = [];
function buildDemo() {
  demo.forEach(d => scene.remove(d));
  const tall = camera.aspect < 0.8, gap = tall ? 4.9 : 5.7;
  demo = ['blob', 'squid', 'brute', 'blob'].map((k, i) => { const g = MAKERS[k](); g.position.set((i - 1.5) * gap, 1.4, tall ? -20 : -10); scene.add(g); return g; });
}

// ---- view-size helpers ----
const halfH = d => Math.tan(camera.fov / 2 * DEG) * d;
const halfW = d => halfH(d) * camera.aspect;
function limits() {
  const pxMax = Math.min(15, halfW(CAMZ) * 1.5);
  return { pxMax, pyMin: -4.5, pyMax: 5.5, kx: (halfW(CAMZ - FZ) * 0.85) / pxMax };
}
function clampPlayer() {
  const L = limits();
  player.pos.x = clamp(player.pos.x, -L.pxMax, L.pxMax);
  player.pos.y = clamp(player.pos.y, L.pyMin, L.pyMax);
}
const aim = V();
function aimPoint() {
  const L = limits();
  return aim.set(player.pos.x * L.kx, -5 + (player.pos.y - L.pyMin) / (L.pyMax - L.pyMin) * 23, FZ);
}

// ============================================================
//  HUD (HTML on top of the 3D view)
// ============================================================
function show(id, on) { $(id).classList.toggle('show', on); }
function hud() {
  $('score').textContent = 'SCORE ' + score;
  $('best').textContent = 'BEST ' + Math.max(best, score);
  $('lives').textContent = '🛸'.repeat(Math.max(0, lives));
  $('rocketCount').textContent = '🚀 × ' + rockets;
  $('rocketFill').style.width = (rockets >= MAX_ROCKETS ? 100 : rocketCharge / KILLS_PER_ROCKET * 100) + '%';
  $('rocketBtnN').textContent = rockets;
  $('rocketBtn').classList.toggle('ready', rockets > 0);
  $('wave').textContent = 'WAVE ' + wave;
}
function setMuteIcon() { $('muteBtn').textContent = muted ? '🔇' : '🔊'; }
function toggleMute() { muted = !muted; localStorage.setItem('saucerMuted', muted ? '1' : '0'); setMuteIcon(); }
function setPaused(p) {
  paused = p; show('paused', p && state === 'play');
  $('pauseBtn').textContent = p ? '▶' : '❚❚';
}
function bannerShow(a, b) {
  const el = $('banner');
  el.querySelector('.b1').textContent = a; el.querySelector('.b2').textContent = b || '';
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
}
const proj = V();
function floatText(p, text, col) {
  proj.copy(p).project(camera);
  if (proj.z > 1) return;
  const d = document.createElement('div');
  d.className = 'float'; d.textContent = text; d.style.color = col || '#fff';
  d.style.left = ((proj.x + 1) / 2 * innerWidth) + 'px'; d.style.top = ((1 - proj.y) / 2 * innerHeight) + 'px';
  document.body.appendChild(d); setTimeout(() => d.remove(), 950);
}
function hurtFlash() { const h = $('hurt'); h.style.transition = 'none'; h.style.opacity = 1; requestAnimationFrame(() => { h.style.transition = 'opacity .6s'; h.style.opacity = 0; }); }

$('howto').innerHTML = touchy
  ? 'Drag your finger to fly • Fires automatically!<br><small>Zap 10 aliens to earn a 🚀 rocket! Blast the aliens! Hit divers for DOUBLE points!</small>'
  : 'Arrow keys / WASD to fly • Hold SPACE to fire • R = rocket<br><small>Zap 10 aliens to earn a 🚀 rocket! &nbsp;P = pause, M = mute</small>';
$('goText').textContent = touchy ? 'TAP TO START' : 'PRESS SPACE OR CLICK TO START';
$('againText').textContent = touchy ? 'TAP TO PLAY AGAIN' : 'PRESS SPACE OR CLICK TO PLAY AGAIN';
$('resumeText').textContent = touchy ? 'Tap to keep playing' : 'Press SPACE or P to keep playing';

function titleScreen() {
  state = 'title';
  $('bestTitle').textContent = best > 0 ? 'Best score: ' + best : '';
  show('title', true); show('over', false);
  $('hud').classList.add('hidden'); $('wave').classList.add('hidden'); $('pauseBtn').classList.add('hidden'); $('rocketBtn').classList.add('hidden');
  reticle.visible = false; saucer.visible = true;
  buildDemo();
}

// ============================================================
//  GAME FLOW
// ============================================================
function clearWorld() {
  enemies.forEach(e => scene.remove(e.g)); enemies = [];
  bullets.forEach(b => scene.remove(b.m)); bullets = [];
  shots.forEach(s => scene.remove(s.m)); shots = [];
  rocketsLive.forEach(r => scene.remove(r.g)); rocketsLive = [];
}
function start() {
  audio();
  demo.forEach(d => scene.remove(d)); demo = [];
  clearWorld();
  score = 0; wave = 0; lives = 3; newBest = false;
  rockets = 0; rocketCharge = 0; everUnlocked = false;
  player.pos.set(0, -2, 0); player.inv = 2.2; player.cool = 0; player.dead = 0;
  saucer.visible = true; saucer.rotation.set(0, 0, 0);
  state = 'play'; setPaused(false); drag = null;
  show('title', false); show('over', false);
  $('hud').classList.remove('hidden'); $('wave').classList.remove('hidden'); $('pauseBtn').classList.remove('hidden'); $('rocketBtn').classList.remove('hidden');
  reticle.visible = true;
  nextWave();
}
function nextWave() {
  wave++;
  const msgs = [];
  if (wave === 4) msgs.push('DOUBLE SHOT UNLOCKED!');
  if (wave === 8) msgs.push('TRIPLE SHOT UNLOCKED!');
  if (wave > 1 && (wave - 1) % 4 === 0 && lives < 6) { lives++; msgs.push('+1 EXTRA LIFE!'); }
  bannerShow('WAVE ' + wave, msgs.join('   '));
  if (msgs.length) SFX.power(); else SFX.wave();
  waveDelay = 1.7; spawned = false; diveT = 3.5;
  shots.forEach(s => scene.remove(s.m)); shots = [];
  hud();
}
function gunLevel() { return wave >= 8 ? 3 : wave >= 4 ? 2 : 1; }

function formation() {
  const avail = halfW(CAMZ - FZ) * 1.7;
  const sx = Math.min(5.4, avail / Math.max(1, formCols - 1));
  const width = (formCols - 1) * sx;
  const amp = Math.max(0, (avail - width) / 2);
  return { sx, sy: 5.3, left: Math.sin(formT * 0.5) * amp - width / 2 };
}
const tmpHome = V();
function homeOf(e, f) {
  return tmpHome.set(f.left + e.c * f.sx, 6.5 + ((formRows - 1) / 2 - e.r) * f.sy + Math.sin(formT * 2 + e.c * 0.8) * 0.4, FZ + Math.sin(formT * 1.3 + e.r + e.c) * 0.8);
}
function spawnWave() {
  const maxCols = Math.max(4, Math.floor(halfW(CAMZ - FZ) * 1.7 / 4.3) + 1);
  formCols = Math.min(9, 4 + Math.floor(wave / 2), maxCols);
  formRows = Math.min(5, 2 + Math.floor((wave - 1) / 2));
  const f = formation();
  for (let r = 0; r < formRows; r++) for (let c = 0; c < formCols; c++) {
    let type = 'blob';
    if (r === 0) type = wave >= 3 ? 'brute' : wave >= 2 ? 'squid' : 'blob';
    else if (r === 1 && wave >= 2) type = 'squid';
    else if (r === 2 && wave >= 6) type = 'squid';
    const k = KIND[type], hp = k.hp + (type === 'brute' ? Math.floor(wave / 6) : 0);
    const g = MAKERS[type](); scene.add(g);
    const e = { type, g, c, r, hp, max: hp, state: 'enter', t: Math.random() * 10, flash: 0, shootT: rand(1.5, 5),
                delay: (r * formCols + c) * 0.05, vel: V(), pos: g.position };
    homeOf(e, f);
    g.position.set(tmpHome.x + rand(-30, 30), tmpHome.y + rand(5, 25), -170 - rand(0, 40));
    enemies.push(e);
  }
  spawned = true;
}
function gameOver() {
  state = 'over'; overT = 0;
  if (score > best) { best = score; newBest = true; localStorage.setItem('saucerBest3d', best); }
  $('finalScore').textContent = 'Score: ' + score;
  $('finalWave').textContent = 'You reached wave ' + wave;
  $('newBest').classList.toggle('hidden', !newBest);
  $('againText').classList.add('hidden');
  show('over', true); $('pauseBtn').classList.add('hidden'); $('rocketBtn').classList.add('hidden');
  reticle.visible = false;
  SFX.over();
}

function playerHit() {
  blast(player.pos, null, 2);
  throwDebris(player.pos, [M.darkMetal, saucer.children[0].material], 14);
  SFX.hurt(); SFX.big(); hurtFlash();
  shake = 1.6; lives--; hud();
  player.dead = 1.8; saucer.visible = false; reticle.visible = false;
  shots.forEach(s => scene.remove(s.m)); shots = [];
}
function killEnemy(e, byRocket) {
  const k = KIND[e.type], mult = e.state === 'dive' ? 2 : 1, pts = k.pts * mult;
  score += pts;
  if (!byRocket) chargeRocket();
  hud();
  floatText(e.pos, (mult > 1 ? 'x2 ' : '') + pts, mult > 1 ? '#ffef5a' : '#fff');
  e.g.userData.mats.forEach(m => m.emissive && m.emissive.setRGB(0, 0, 0));
  const big = e.type === 'brute';
  blast(e.pos, e.type, (big ? 1.8 : 1) * (byRocket ? 0.5 : 1));
  throwDebris(e.pos, e.g.userData.mats, big ? 12 : 7);
  if (big) { SFX.big(); shake = Math.max(shake, 0.8); } else { SFX.boom(); shake = Math.max(shake, 0.35); }
  scene.remove(e.g);
}

// ============================================================
//  ROCKETS 🚀
// ============================================================
function chargeRocket() {
  if (rockets >= MAX_ROCKETS) return;
  rocketCharge++;
  if (rocketCharge >= KILLS_PER_ROCKET) {
    rocketCharge = 0; rockets++;
    SFX.power();
    bannerShow(everUnlocked ? 'ROCKET READY!' : 'ROCKET UNLOCKED!', touchy ? 'Tap the 🚀 button to fire it!' : 'Press R to fire it!');
    everUnlocked = true;
  }
}
const rocketWhite = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, metalness: 0.35, roughness: 0.3 });
const rocketRed = new THREE.MeshStandardMaterial({ color: 0xe0201c, metalness: 0.35, roughness: 0.3 });
const flameMat = new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(5, 2.2, 0.5), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
function makeRocket() {
  // built pointing up (+y); we turn it to face where it's flying
  const g = new THREE.Group();
  g.add(mesh(G.cyl, rocketWhite, [0, 0, 0], [0.32, 2.2, 0.32]));
  g.add(mesh(G.cone, rocketRed, [0, 1.5, 0], [0.32, 0.8, 0.32]));
  g.add(mesh(G.cyl, rocketRed, [0, 0.45, 0], [0.335, 0.22, 0.335]));
  g.add(mesh(G.cyl, M.darkMetal, [0, -1.2, 0], [0.22, 0.25, 0.22]));
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * TAU, f = mesh(G.box, rocketRed, [Math.cos(a) * 0.45, -0.8, Math.sin(a) * 0.45], [0.5, 0.65, 0.06]);
    f.rotation.y = -a; g.add(f);
  }
  const flame = new THREE.Sprite(flameMat); flame.scale.set(1.3, 2.6, 1); flame.position.y = -1.9; g.add(flame);
  g.userData.flame = flame;
  g.scale.setScalar(1.15);
  return g;
}
function pickTarget() {
  const A = aimPoint(); let best = null, bd = 1e9;
  for (const e of enemies) {
    if (e.hp <= 0 || e.pos.z < -120) continue;
    const d = e.pos.distanceTo(A);
    if (d < bd) { bd = d; best = e; }
  }
  return best;
}
function launchRocket() {
  if (rockets <= 0 || state !== 'play' || paused || player.dead > 0) return;
  rockets--; hud();
  const g = makeRocket();
  g.position.copy(player.pos).add({ x: 0, y: 0.8, z: -1 }); scene.add(g);
  rocketsLive.push({ g, v: V().set(0, 8, -18), t: 0, target: pickTarget() });
  SFX.launch();
}
function rocketBoom(p) {
  explode(p, [1, 0.6, 0.15], 2.4);
  explode(p, [1, 0.95, 0.4], 1.2);
  SFX.big(); SFX.boom(); shake = Math.max(shake, 1.5);
  floatText(p, 'KABOOM!', '#ff9a2e');
  const R = 11;
  for (const e of enemies) {
    if (e.hp > 0 && e.pos.distanceTo(p) < R + KIND[e.type].r) {
      e.hp -= 5; e.flash = 0.12;
      if (e.hp <= 0) killEnemy(e, true);
    }
  }
  enemies = enemies.filter(e => e.hp > 0);
}
const rdir = V();
function updateRockets(dt) {
  for (let i = rocketsLive.length - 1; i >= 0; i--) {
    const r = rocketsLive[i]; r.t += dt;
    if (!r.target || r.target.hp <= 0 || !enemies.includes(r.target)) r.target = pickTarget();
    const speed = Math.min(80, 22 + r.t * 70);
    if (r.target && r.t > 0.15) {
      const want = rdir.copy(r.target.pos).sub(r.g.position).normalize().multiplyScalar(speed);
      r.v.lerp(want, Math.min(1, dt * 5));
    }
    r.v.setLength(speed);
    r.g.position.addScaledVector(r.v, dt);
    rdir.copy(r.v).normalize();
    r.g.quaternion.setFromUnitVectors(UP, rdir);
    r.g.userData.flame.scale.set(1.2 + Math.random() * 0.4, 2.2 + Math.random() * 1.2, 1);
    // fiery smoke trail
    const p = r.g.position, bx = p.x - rdir.x * 2.2, by = p.y - rdir.y * 2.2, bz = p.z - rdir.z * 2.2;
    for (let k = 0; k < 3; k++) {
      fire.add({ x: bx, y: by, z: bz, vx: rand(-2, 2) - rdir.x * 6, vy: rand(-2, 2) - rdir.y * 6, vz: rand(-2, 2) - rdir.z * 6, drag: 4, life: rand(0.15, 0.35),
        c0: [5, 3, 1], c1: [1.2, 0.2, 0.05], s0: rand(0.8, 1.4), s1: 0.3, a: 1 });
    }
    smoke.add({ x: bx, y: by, z: bz, vx: rand(-1, 1), vy: rand(-1, 1), vz: rand(-1, 1), drag: 1.5, lift: 0.5, life: rand(1, 1.6),
      c0: [0.55, 0.52, 0.55], c1: [0.12, 0.11, 0.14], s0: 0.8, s1: rand(3, 4.5), a: 0.45, fadeIn: true });
    const hit = r.target && p.distanceTo(r.target.pos) < KIND[r.target.type].r + 1.2;
    if (hit || r.t > 4 || p.z < -200) {
      rocketBoom(p.clone());
      scene.remove(r.g); rocketsLive.splice(i, 1);
    }
  }
}

// ============================================================
//  INPUT
// ============================================================
const keys = {};
let drag = null;
addEventListener('keydown', e => {
  keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  audio();
  if (e.code === 'KeyM') toggleMute();
  if ((e.code === 'KeyR' || e.code === 'KeyE') && !e.repeat) launchRocket();
  if ((e.code === 'KeyP' || e.code === 'Escape') && state === 'play') setPaused(!paused);
  if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
    if (state === 'title' || (state === 'over' && overT > 1.2)) start();
    else if (paused) setPaused(false);
  }
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; drag = null; if (state === 'play') setPaused(true); });
document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') setPaused(true); });

$('rocketBtn').addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); audio(); launchRocket(); });
$('muteBtn').addEventListener('pointerdown', e => { e.stopPropagation(); audio(); toggleMute(); });
$('pauseBtn').addEventListener('pointerdown', e => { e.stopPropagation(); if (state === 'play') setPaused(!paused); });
for (const id of ['title', 'over']) $(id).addEventListener('pointerdown', e => {
  if (e.target.closest('a')) return;
  e.preventDefault();
  if (state === 'title' || (state === 'over' && overT > 1.2)) { start(); beginDrag(e); }
});
$('paused').addEventListener('pointerdown', e => { e.preventDefault(); setPaused(false); });
function beginDrag(e) { drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; }
renderer.domElement.addEventListener('pointerdown', e => {
  e.preventDefault(); audio();
  if (state !== 'play' || paused) return;
  beginDrag(e);
  try { renderer.domElement.setPointerCapture(e.pointerId); } catch (_) {}
});
addEventListener('pointermove', e => {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  drag.x = e.clientX; drag.y = e.clientY;
  if (state === 'play' && !paused && player.dead <= 0) {
    const s = (halfW(CAMZ) * 2 / innerWidth) * 2.4;
    player.pos.x += dx * s; player.pos.y -= dy * s; clampPlayer();
  }
});
const endDrag = e => { if (drag && drag.id === e.pointerId) drag = null; };
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);
addEventListener('contextmenu', e => e.preventDefault());

// ============================================================
//  UPDATE
// ============================================================
const tmp = V(), tmp2 = V(), UP = new THREE.Vector3(0, 1, 0);

function fireBolt(from, to) {
  const dir = tmp2.copy(to).sub(from).normalize();
  const m = new THREE.Mesh(boltGeo, boltMat);
  m.quaternion.setFromUnitVectors(UP, dir);
  const gl = new THREE.Sprite(boltGlowMat); gl.scale.set(1.4, 1.4, 1); m.add(gl);
  m.position.copy(from); scene.add(m);
  bullets.push({ m, v: dir.clone().multiplyScalar(130), prev: from.clone() });
}

function update(dt) {
  time += dt;
  // streaming stars
  const sp = (state === 'play' ? 70 : 22) * dt;
  for (let i = 0; i < STREAM; i++) {
    let z = streamPos[i * 3 + 2] + sp;
    if (z > 22) { z -= 340; streamPos[i * 3] = rand(-90, 90); streamPos[i * 3 + 1] = rand(-60, 60); }
    streamPos[i * 3 + 2] = z;
  }
  streamGeo.attributes.position.needsUpdate = true;
  planet.rotation.y += dt * 0.01; moon.rotation.y += dt * 0.03;
  shake = Math.max(0, shake - dt * 2.5);

  // effects
  fire.update(dt); smoke.update(dt);
  for (let i = debris.length - 1; i >= 0; i--) {
    const d = debris[i]; d.t += dt;
    d.m.position.addScaledVector(d.v, dt); d.v.multiplyScalar(Math.exp(-0.8 * dt));
    d.m.rotation.x += d.spin.x * dt; d.m.rotation.y += d.spin.y * dt; d.m.rotation.z += d.spin.z * dt;
    d.m.scale.setScalar(d.s * clamp((d.life - d.t) / 0.4, 0, 1));
    if (Math.random() < dt * 12) smoke.add({ x: d.m.position.x, y: d.m.position.y, z: d.m.position.z, vx: 0, vy: 0, vz: 0, drag: 1, life: 0.6, c0: [0.25, 0.2, 0.2], c1: [0.06, 0.06, 0.08], s0: 0.5, s1: 1.4, a: 0.4 });
    if (d.t > d.life) { scene.remove(d.m); debrisPool.push(d.m); debris.splice(i, 1); }
  }
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i]; r.t += dt; const k = r.t / r.life;
    r.m.scale.setScalar(0.5 + r.max * k); r.m.material.opacity = 1 - k;
    if (k >= 1) { scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1); }
  }
  for (const l of flashLights) l.intensity *= Math.exp(-dt * 9);

  saucer.userData.anim(time);
  if (state === 'title') {
    saucer.position.set(0, -2.2 + Math.sin(time * 1.6) * 0.35, 2);
    saucer.rotation.set(0.18 + Math.sin(time * 0.9) * 0.05, 0, Math.sin(time * 1.1) * 0.08);
    demo.forEach((d, i) => { d.userData.anim(time + i); d.position.y = 1.4 + Math.sin(time * 2 + i) * 0.5; d.rotation.y = Math.sin(time * 0.8 + i) * 0.5; });
    return;
  }
  if (state === 'over') {
    overT += dt;
    if (overT > 1.2) $('againText').classList.remove('hidden');
    updateEnemies(dt, false);
    return;
  }

  // ---------------- playing ----------------
  formT += dt;
  if (player.dead > 0) {
    player.dead -= dt;
    if (player.dead <= 0) {
      if (lives <= 0) { gameOver(); return; }
      player.pos.set(0, -2, 0); player.inv = 2.4; saucer.visible = true; reticle.visible = true;
    }
  } else {
    player.prev.copy(player.pos);
    const mx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0);
    const my = (keys.ArrowUp || keys.KeyW ? 1 : 0) - (keys.ArrowDown || keys.KeyS ? 1 : 0);
    player.pos.x += mx * 16 * dt; player.pos.y += my * 11 * dt;
    clampPlayer();
    player.vel.copy(player.pos).sub(player.prev).divideScalar(Math.max(dt, 1e-4));
    player.inv -= dt; player.cool -= dt;
    // fly animation: bank into turns
    saucer.position.copy(player.pos);
    saucer.rotation.z += (clamp(-player.vel.x * 0.035, -0.6, 0.6) - saucer.rotation.z) * Math.min(1, dt * 8);
    saucer.rotation.x += (0.22 + clamp(-player.vel.y * 0.03, -0.4, 0.4) - saucer.rotation.x) * Math.min(1, dt * 8);
    saucer.visible = !(player.inv > 0 && Math.floor(time * 14) % 2 === 0);
    reticle.position.copy(aimPoint());
    reticle.material.rotation = time * 0.8;

    const firing = keys.Space || keys.KeyJ || keys.KeyK || drag;
    if (firing && player.cool <= 0) {
      player.cool = 0.17;
      const g = gunLevel(), from = tmp.copy(player.pos).add({ x: 0, y: 0.2, z: -1.5 }), A = aimPoint().clone();
      if (g === 1) fireBolt(from, A);
      else if (g === 2) { for (const s of [-1, 1]) fireBolt(from.clone().add({ x: s * 0.9, y: 0, z: 0 }), A.clone().add({ x: s * 1.6, y: 0, z: 0 })); }
      else { fireBolt(from, A); for (const s of [-1, 1]) fireBolt(from.clone().add({ x: s * 0.9, y: 0, z: 0 }), A.clone().add({ x: s * 6, y: 0, z: 0 })); }
      SFX.shoot();
    }
  }

  // bullets
  for (const b of bullets) { b.prev.copy(b.m.position); b.m.position.addScaledVector(b.v, dt); }
  updateRockets(dt);
  // alien shots
  for (const s of shots) { s.m.position.addScaledVector(s.v, dt); s.m.rotation.y += dt * 5; }

  if (!spawned) { waveDelay -= dt; if (waveDelay <= 0) spawnWave(); }
  else if (enemies.length === 0) nextWave();

  updateEnemies(dt, true);

  // my lasers vs aliens (check two points per frame so fast lasers can't skip through)
  for (const b of bullets) {
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const R = KIND[e.type].r + 0.4;
      const mid = tmp.copy(b.prev).add(b.m.position).multiplyScalar(0.5);
      if (b.m.position.distanceTo(e.pos) < R || mid.distanceTo(e.pos) < R) {
        b.dead = true; e.hp--; e.flash = 0.09;
        sparks(b.m.position, KIND[e.type].col);
        if (e.hp <= 0) killEnemy(e); else SFX.hit();
        break;
      }
    }
    if (b.m.position.z < -230) b.dead = true;
  }
  bullets = bullets.filter(b => { if (b.dead) scene.remove(b.m); return !b.dead; });
  enemies = enemies.filter(e => e.hp > 0);

  // things that hurt me
  if (player.dead <= 0 && player.inv <= 0) {
    for (const s of shots) if (s.m.position.distanceTo(player.pos) < 1.45 + s.r) { playerHit(); break; }
    if (player.dead <= 0) for (const e of enemies) {
      if (e.pos.distanceTo(player.pos) < KIND[e.type].r * 0.8 + 1.6) { e.hp = 0; killEnemy(e); playerHit(); break; }
    }
    enemies = enemies.filter(e => e.hp > 0);
  }
  shots = shots.filter(s => { const p = s.m.position; const ok = p.z < CAMZ + 5 && p.z > -260 && Math.abs(p.x) < 120 && Math.abs(p.y) < 80; if (!ok) scene.remove(s.m); return ok; });
}

function updateEnemies(dt, active) {
  const f = formation();
  const speedUp = 1 + (wave - 1) * 0.08;
  if (active) {
    diveT -= dt;
    if (diveT <= 0) {
      diveT = Math.max(0.45, 2.8 - wave * 0.22) * rand(0.7, 1.3);
      const ready = enemies.filter(e => e.state === 'form');
      if (ready.length) { const e = pick(ready); e.state = 'dive'; e.vel.set(0, 0, 0); SFX.dive(); }
    }
  }
  const target = player.dead <= 0 ? player.pos : tmp2.set(0, -2, 0);
  for (const e of enemies) {
    e.t += dt; e.flash -= dt;
    e.g.userData.anim(e.t);
    for (const m of e.g.userData.mats) if (m.emissive) {
      if (!m.userData.base) m.userData.base = m.emissive.clone();
      if (e.flash > 0) m.emissive.setRGB(2.5, 2.5, 2.5); else m.emissive.copy(m.userData.base);
    }
    const h = homeOf(e, f);
    if (e.state === 'enter') {
      if (e.delay > 0) { e.delay -= dt; continue; }
      e.pos.lerp(h, Math.min(1, dt * 2.4));
      e.enterT = (e.enterT || 0) + dt;
      if (e.pos.distanceTo(h) < 3 || e.enterT > 4) { e.state = 'form'; e.enterT = 0; }
    } else if (e.state === 'form') {
      e.pos.lerp(h, Math.min(1, dt * 10));
    } else if (e.state === 'dive') {
      const slow = e.type === 'brute' ? 0.6 : 1;
      const spd = Math.min(42, 17 + wave * 1.6) * slow;
      if (e.pos.z < target.z - 4) {
        e.vel.x += clamp(target.x - e.pos.x, -1, 1) * 30 * dt;
        e.vel.y += clamp(target.y - e.pos.y, -1, 1) * 22 * dt;
      }
      e.vel.x = clamp(e.vel.x, -14, 14); e.vel.y = clamp(e.vel.y, -10, 10); e.vel.z = spd;
      e.pos.addScaledVector(e.vel, dt);
      e.pos.x += Math.sin(e.t * 5) * 6 * dt;
      if (e.pos.z > CAMZ + 6) { e.pos.set(h.x, h.y + 15, -175); e.state = 'enter'; e.enterT = 0; }
    }
    // face the player like they mean it
    if (e.state !== 'enter' || e.pos.z > -100) e.g.lookAt(target.x, target.y, CAMZ);
    if (e.state === 'dive') e.g.rotateZ(Math.sin(e.t * 5) * 0.3);

    // shooting
    if (active && player.dead <= 0 && e.state !== 'enter' && e.pos.z < -12) {
      e.shootT -= dt;
      if (e.shootT <= 0) {
        const canShoot = e.type !== 'blob' || wave >= 5;
        e.shootT = (e.type === 'brute' ? rand(1.8, 3.8) : rand(2.5, 6)) / speedUp;
        if (canShoot) {
          const spd = Math.min(32, 15 + wave * 1.2);
          const dir = V().copy(player.pos).sub(e.pos).normalize();
          const kind = e.type === 'brute' ? 'orange' : 'pink';
          const dirs = e.type === 'brute' ? [-0.12, 0, 0.12].map(a => dir.clone().applyAxisAngle(UP, a)) : [dir];
          for (const d of dirs) {
            const m = new THREE.Mesh(shotGeo, shotMats[kind]);
            const gl = new THREE.Sprite(shotGlow[kind]); gl.scale.setScalar(3); m.add(gl);
            m.position.copy(e.pos).addScaledVector(d, KIND[e.type].r); scene.add(m);
            shots.push({ m, v: d.multiplyScalar(spd), r: 0.38 });
          }
          SFX.zap();
        }
      }
    }
  }
}

// ============================================================
//  CAMERA + RENDER LOOP
// ============================================================
const look = V();
function updateCamera(dt) {
  if (state === 'title') {
    camera.position.set(Math.sin(time * 0.25) * 5, 2.6 + Math.sin(time * 0.4) * 0.8, 13);
    look.set(0, 0.6, -6);
  } else {
    const px = player.pos.x, py = player.pos.y;
    tmp.set(px * 0.6, py * 0.5 + 3, CAMZ);
    camera.position.lerp(tmp, Math.min(1, dt * 6));
    look.lerp(tmp2.set(px * 0.35, py * 0.35 + 1.5, -30), Math.min(1, dt * 6));
  }
  camera.lookAt(look);
  if (shake > 0) {
    camera.position.x += rand(-shake, shake) * 0.5; camera.position.y += rand(-shake, shake) * 0.5;
    camera.rotation.z += rand(-shake, shake) * 0.02;
  }
}
function resize() {
  camera.aspect = innerWidth / innerHeight;
  // on tall phone screens, widen the view so you can still see the sides
  camera.fov = camera.aspect >= 1.2 ? FOV : Math.min(72, 2 * Math.atan(Math.tan(FOV / 2 * DEG) * 1.2 / camera.aspect) / DEG);
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
  const s = innerHeight * renderer.getPixelRatio() / (2 * Math.tan(camera.fov / 2 * DEG));
  fire.mat.uniforms.uScale.value = s; smoke.mat.uniforms.uScale.value = s;
  saucer.scale.setScalar(camera.aspect < 0.8 ? 0.6 : 0.72);
  if (state === 'play') clampPlayer();
}
addEventListener('resize', resize);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!paused) update(dt);
  updateCamera(dt);
  composer.render();
  requestAnimationFrame(frame);
}

resize(); setMuteIcon(); hud(); titleScreen();
// tiny hook used by automated tests
window.__ss = { player, limits, get enemies() { return enemies; }, get state() { return state; }, get score() { return score; }, setWave(w) { wave = w - 1; enemies.forEach(e => scene.remove(e.g)); enemies = []; nextWave(); }, get lives() { return lives; }, set lives(v) { lives = v; }, set inv(v) { player.inv = v; }, get rockets() { return rockets; }, get charge() { return rocketCharge; }, get flying() { return rocketsLive.length; } };
look.set(0, 1, -6);
$('loading').style.display = 'none';
requestAnimationFrame(frame);
