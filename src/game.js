// Saucer Strike 3D — designed by Harry, built with Claude.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { audio, SFX, Music, setMuted, setEar, audioDebug, audioTap } from './audio.js';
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
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
$('stage').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020108);
// dusty haze: far-away things fade into the air, like on a real planet
const HAZE = new THREE.Color(0x3b3238);
scene.fog = new THREE.FogExp2(HAZE, 0.0019);
// where the sun is (low in the sky, so the shadows are long)
const SUN_DIR = new THREE.Vector3(700, 420, -1000).normalize();

const FOV = 60;
const camera = new THREE.PerspectiveCamera(FOV, innerWidth / innerHeight, 0.1, 3000);
camera.position.set(0, 3, 15);

// smooth edges (multisampling) on computers; phones skip it to stay fast
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(innerWidth * renderer.getPixelRatio(), innerHeight * renderer.getPixelRatio(), { type: THREE.HalfFloatType, samples: touchy ? 0 : 4 }));
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.42, 0.45, 1.0);
composer.addPass(bloom);
composer.addPass(new OutputPass());
// "real camera" look: darker corners, a tiny bit of lens colour fringing and film grain
const filmPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uSlow: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uSlow; varying vec2 vUv;
    void main(){
      vec2 c = vUv - 0.5; float r2 = dot(c, c); vec2 off = c * r2 * 0.012;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      col *= mix(1.0, 0.6, smoothstep(0.08, 0.5, r2));
      float g = fract(sin(dot(vUv * 1000.0 + fract(uTime) * 61.7, vec2(12.9898, 78.233))) * 43758.5453);
      col += (g - 0.5) * 0.03;
      float lum = dot(col, vec3(0.3, 0.59, 0.11));
      col = mix(col, lum * vec3(0.7, 0.95, 1.35) + vec3(0.0, 0.02, 0.06) * smoothstep(0.1, 0.5, r2), uSlow * 0.6);
      gl_FragColor = vec4(col, 1.0);
    }`,
});
composer.addPass(filmPass);

// ---- lights ----
const hemi = new THREE.HemisphereLight(0x9aa6d0, 0x6a5646, 1.15); scene.add(hemi);
// the sun: one strong warm light that casts real shadows. The shadow box follows you around.
const sun = new THREE.DirectionalLight(0xffeedd, 3.4);
sun.castShadow = true;
sun.shadow.mapSize.set(touchy ? 1024 : 2048, touchy ? 1024 : 2048);
{ const c = sun.shadow.camera, S = touchy ? 80 : 110; c.left = -S; c.right = S; c.top = S; c.bottom = -S; c.near = 50; c.far = 900; }
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.12;
scene.add(sun); scene.add(sun.target);
function moveSun(p) { sun.position.copy(p).addScaledVector(SUN_DIR, 420); sun.target.position.copy(p); }
moveSun(V());
// soft blue light bouncing back from the other side of the sky
const fill = new THREE.DirectionalLight(0x8f9fd0, 0.7); fill.position.copy(SUN_DIR).multiplyScalar(-100).setY(60); scene.add(fill);

// ---- detail shader: adds tiny bumps, cracks and colour patches to rock, ground and alien skin,
//      worked out for every pixel so it stays sharp however close you get ----
const OCT = touchy ? 3 : 5;
const DETAIL_GLSL = `
varying vec3 vRockP; uniform float uFreq, uBump, uVar, uCrack, uTime; uniform vec3 uVein;
float rh3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rvn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rh3(i), rh3(i + vec3(1,0,0)), f.x), mix(rh3(i + vec3(0,1,0)), rh3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(rh3(i + vec3(0,0,1)), rh3(i + vec3(1,0,1)), f.x), mix(rh3(i + vec3(0,1,1)), rh3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float rfbm(vec3 p, float fp){ float a = 0.5, s = 0.0, f = 1.0;
  for (int i = 0; i < ${OCT}; i++){ s += a * clamp(1.5 - fp * f * 3.0, 0.0, 1.0) * rvn(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); f *= 2.03; a *= 0.5; }
  return s; }
// thin wiggly lines: cracks in rock, veins in skin
float rline(vec3 p){ return 1.0 - abs(rvn(p) * 2.0 - 1.0); }
float rridge(vec3 p, float fp){
  float a = pow(rline(p + vec3(rvn(p * 3.1) * 0.35)), 40.0), b = pow(rline(p * 2.7 + 5.1), 40.0);
  return (a * clamp(1.5 - fp * 6.0, 0.0, 1.0) + b * 0.6 * clamp(1.5 - fp * 16.0, 0.0, 1.0)); }
vec3 rPerturb(vec3 sp, vec3 n, vec2 dH, float fd){
  vec3 sx = normalize(dFdx(sp)), sy = normalize(dFdy(sp));
  vec3 r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1) * fd;
  return normalize(abs(det) * n - sign(det) * (dH.x * r1 + dH.y * r2)); }
`;
const U_TIME = { value: 0 };
function detailShader(shader) {
  const d = this.userData.detail;
  shader.uniforms.uFreq = { value: d[0] }; shader.uniforms.uBump = { value: d[1] }; shader.uniforms.uVar = { value: d[2] };
  shader.uniforms.uCrack = { value: d[3] }; shader.uniforms.uVein = { value: d[4] }; shader.uniforms.uTime = U_TIME;
  shader.vertexShader = 'varying vec3 vRockP;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRockP = position;');
  shader.fragmentShader = DETAIL_GLSL + shader.fragmentShader
    .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 rdx = dFdx(-vViewPosition), rdy = dFdy(-vViewPosition);
      float rlx = max(length(rdx), 1e-5), rly = max(length(rdy), 1e-5), rfp = max(rlx, rly) * uFreq;
      vec3 rp = vRockP * uFreq;
      float rh = rfbm(rp, rfp);
      float rc = rfbm(rp * 0.21 + vec3(5.3, 1.1, 7.7), rfp * 0.21);
      diffuseColor.rgb *= mix(1.0 - uVar, 1.0 + uVar, rc) * (0.82 + 0.36 * rh);
      float rv = rridge(rp * 1.6 + vec3(2.0, 7.0, 1.0), rfp * 1.6);
      diffuseColor.rgb *= 1.0 - uCrack * rv;`)
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance += uVein * rv * (0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * 3.2 - rp.y * 0.9 + rp.x * 0.6), 2.0));`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      normal = rPerturb(-vViewPosition, normal, vec2(dFdx(rh) / rlx, dFdy(rh) / rly) * uBump, faceDirection);`);
}
// freq = how small the bumps are, bump = how deep, vary = how patchy the colour is
// crack = how dark the cracks are, vein = colour of glowing veins in the cracks (or null)
function detail(mat, freq, bump, vary, crack = 0.35, vein = null) {
  mat.userData.detail = [freq, bump, vary, crack, vein ? new THREE.Color(...vein) : new THREE.Color(0, 0, 0)]; mat.onBeforeCompile = detailShader; return mat;
}
const shadowy = g => { g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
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
  boss:  { r: 9.5, hp: 60, pts: 5000, col: [1, 0.3, 0.9] },
};

// ---- parts for building creepy, realistic creatures ----
const onoise = (x, y, z) => Math.sin(x * 1.7 + y * 0.3) * Math.sin(y * 1.9 + z * 0.7) * Math.sin(z * 1.3 + x * 0.5)
  + 0.5 * Math.sin(x * 3.1 + z * 2.3 + y * 1.1) * Math.sin(y * 2.7 - x * 1.3) + 0.25 * Math.sin(x * 6.3 - y * 5.1 + z * 4.7);
// lumpy, fleshy version of a shape
function organic(geo, amp, f, seed) {
  const p = geo.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + amp * onoise(v.x * f + seed, v.y * f + seed * 0.7, v.z * f - seed)); p.setXYZ(i, v.x, v.y, v.z); }
  geo.computeVertexNormals(); return geo;
}
const skin = (color, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.5, clearcoat: 0.9, clearcoatRoughness: 0.22, sheen: 0.4, sheenColor: 0x887080 }, o));
Object.assign(M, {
  fang: new THREE.MeshPhysicalMaterial({ color: 0xe6dab4, roughness: 0.3, clearcoat: 0.7 }),
  bone: new THREE.MeshPhysicalMaterial({ color: 0xbfb08a, roughness: 0.45, clearcoat: 0.4 }),
  gum: new THREE.MeshPhysicalMaterial({ color: 0x4a0c12, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.05 }),
  throat: new THREE.MeshBasicMaterial({ color: 0x080002 }),
  redEye: bright(7, 0.45, 0.12),
  amberEye: bright(6, 2.4, 0.15),
  slitEye: new THREE.MeshPhysicalMaterial({ color: 0x3a3000, emissive: new THREE.Color(1.6, 1.15, 0.1), roughness: 0.1, clearcoat: 1 }),
  pod: bright(4.5, 1.6, 0.25),
});
const G2 = {
  lump: organic(new THREE.SphereGeometry(1, 48, 32), 0.07, 3.2, 1),
  lump2: organic(new THREE.SphereGeometry(1, 48, 32), 0.06, 2.2, 7),
  dome: organic(new THREE.SphereGeometry(1, 48, 28, 0, TAU, 0, Math.PI * 0.62), 0.06, 2.6, 4),
  ring: new THREE.TorusGeometry(1, 0.28, 12, 32),
};
// a row of fangs along a curved jaw line. dir -1 = pointing down, 1 = up
function fangRow(parent, n, w, y, z, len, dir, bend = 0.35) {
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1), x = (t - 0.5) * 2 * w;
    const l = len * (0.65 + 0.7 * Math.sin(t * Math.PI)) * rand(0.8, 1.15);
    const f = mesh(G.cone, M.fang, [x, y + dir * l * 0.45, z - (x / w) * (x / w) * w * bend], [len * 0.2, l, len * 0.2]);
    if (dir < 0) f.rotation.x = Math.PI;
    f.rotation.x += dir * 0.15; parent.add(f);
  }
}
// a jointed leg / arm: returns the two pivots so it can be animated
function limb(parent, mat, pos, len1, len2, w, tipMat, tipLen) {
  const hip = new THREE.Group(); hip.position.set(...pos); parent.add(hip);
  hip.add(mesh(G.taper, mat, [0, -len1 / 2, 0], [w, len1, w]));
  const knee = new THREE.Group(); knee.position.y = -len1; hip.add(knee);
  knee.add(mesh(G.sphereLo, mat, [0, 0, 0], w * 1.15));
  knee.add(mesh(G.taper, mat, [0, -len2 / 2, 0], [w * 0.8, len2, w * 0.8]));
  if (tipMat) { const tip = mesh(G.cone, tipMat, [0, -len2 - tipLen / 2 + 0.05, 0], [w * 0.7, tipLen, w * 0.7]); tip.rotation.x = Math.PI; knee.add(tip); }
  return { hip, knee };
}

// CRAWLER: a six-legged spider-beast with a cluster of red eyes and a snapping jaw full of fangs
function makeBlob() {
  const g = new THREE.Group();
  const body = detail(skin(0x5a6248, { emissive: 0x040602, sheenColor: 0xa0a878 }), 3.5, 0.08, 0.45, 0.5, [2.2, 0.25, 0.05]);
  const dark = detail(skin(0x2c2822, { roughness: 0.38 }), 4, 0.05, 0.3);
  const torso = mesh(G2.lump, body, [0, 0.15, -0.45], [1.3, 1.0, 1.55]); g.add(torso);
  const head = new THREE.Group(); head.position.set(0, 0.2, 0.95); g.add(head);
  head.add(mesh(G2.lump, body, [0, 0.22, 0.1], [0.92, 0.6, 0.85]));
  head.add(mesh(G.sphere, M.gum, [0, -0.12, 0.35], [0.7, 0.32, 0.55]));
  head.add(mesh(G.sphereLo, M.throat, [0, -0.12, 0.62], [0.42, 0.2, 0.15]));
  fangRow(head, 8, 0.6, -0.02, 0.85, 0.42, -1);
  const jaw = new THREE.Group(); jaw.position.set(0, -0.1, -0.1); head.add(jaw);
  jaw.add(mesh(G2.lump, dark, [0, -0.22, 0.5], [0.78, 0.26, 0.72]));
  fangRow(jaw, 7, 0.5, -0.08, 1.02, 0.36, 1);
  const eyes = [];
  for (const [x, y, z, r] of [[-0.32, 0.55, 0.72, 0.15], [0.32, 0.55, 0.72, 0.15], [-0.6, 0.42, 0.55, 0.1], [0.6, 0.42, 0.55, 0.1],
                              [-0.16, 0.76, 0.6, 0.08], [0.16, 0.76, 0.6, 0.08], [-0.45, 0.68, 0.45, 0.07], [0.45, 0.68, 0.45, 0.07]]) {
    const e = mesh(G.sphereLo, M.redEye, [x, y, z], r); head.add(e); eyes.push(e);
  }
  for (let i = 0; i < 6; i++) { const sp = mesh(G.cone, dark, [0, 1.05 - i * 0.06, 0.5 - i * 0.42], [0.14, 0.75 - i * 0.07, 0.14]); sp.rotation.x = -0.55; g.add(sp); }
  const legs = [];
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const L = limb(g, dark, [s * 0.95, 0.05, 0.5 - k * 0.7], 1.1, 1.9, 0.12, M.bone, 0.35);
    L.base = -s * (1 - k) * 0.55; L.s = s; L.ph = k * 2.1 + (s > 0 ? 0 : Math.PI);
    L.hip.rotation.order = 'YXZ'; legs.push(L);
  }
  g.userData = { mats: [body, dark], anim: (t) => {
    jaw.rotation.x = 0.12 + Math.max(0, Math.sin(t * 3.2)) * 0.55;
    const br = 1 + Math.sin(t * 4) * 0.04; torso.scale.set(1.3 * br, 1.0 * br, 1.55);
    legs.forEach(L => { const w = Math.sin(t * 11 + L.ph);
      L.hip.rotation.y = L.base + w * 0.22; L.hip.rotation.z = L.s * (2.15 + Math.max(0, w) * 0.25); L.knee.rotation.z = -L.s * (1.85 + Math.max(0, w) * 0.2); });
    eyes.forEach((e, i) => e.visible = Math.sin(t * 1.3 + i * 1.7) > -0.97);
  } };
  return g;
}

// STALKER: a floating brain-creature with slit eyes, a round mouth of spinning fangs and hooked tentacles
function makeSquid() {
  const g = new THREE.Group();
  const head = detail(skin(0x4c3a52, { emissive: 0x0a0208, sheenColor: 0xb07090, iridescence: 0.25, roughness: 0.42 }), 2.8, 0.14, 0.6, 0.5, [0.35, 0.9, 2.6]);
  const dark = detail(skin(0x34263a, { roughness: 0.4 }), 3, 0.06, 0.35);
  g.add(mesh(G2.dome, head, [0, -0.2, 0], [1.9, 2.15, 1.9]));
  for (let i = 0; i < 4; i++) g.add(mesh(G2.lump, head, [(i - 1.5) * 0.5, 1.5 - Math.abs(i - 1.5) * 0.18, -0.15], [0.3, 0.34, 1.15]));
  g.add(mesh(G2.lump, dark, [0, -0.85, 0], [1.85, 0.4, 1.85]));
  for (const s of [-1, 1]) {
    const eye = mesh(G.sphere, M.slitEye, [s * 0.68, 0.4, 1.5], [0.4, 0.26, 0.2]); eye.rotation.z = s * 0.4;
    eye.add(mesh(G.box, M.pupil, [0, 0, 0.85], [0.16, 0.95, 0.3])); g.add(eye);
    const brow = mesh(G2.lump, dark, [s * 0.68, 0.7, 1.45], [0.55, 0.16, 0.3]); brow.rotation.z = -s * 0.45; g.add(brow);
  }
  const mouth = new THREE.Group(); mouth.position.set(0, -0.45, 1.45); mouth.rotation.x = 0.35; g.add(mouth);
  mouth.add(mesh(G2.ring, M.gum, [0, 0, 0], [0.52, 0.52, 0.7]));
  mouth.add(mesh(G.sphereLo, M.throat, [0, 0, -0.08], [0.45, 0.45, 0.12]));
  const fangs = new THREE.Group(); mouth.add(fangs);
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * TAU, f = mesh(G.cone, M.fang, [Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0.06], [0.06, 0.3, 0.06]);
    f.rotation.z = a + Math.PI / 2; fangs.add(f);
  }
  const tents = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU + 0.2;
    let parent = new THREE.Group(); parent.position.set(Math.cos(a) * 1.1, -0.95, Math.sin(a) * 1.1); g.add(parent);
    const chain = []; let w = 0.26;
    for (let k = 0; k < 4; k++) {
      const piv = new THREE.Group(); piv.add(mesh(G.taper, dark, [0, -0.42, 0], [w, 0.9, w])); parent.add(piv); chain.push(piv);
      const next = new THREE.Group(); next.position.y = -0.85; piv.add(next); parent = next; w *= 0.75;
    }
    const hook = mesh(G.cone, M.bone, [0, -0.15, 0.08], [0.07, 0.4, 0.07]); hook.rotation.x = Math.PI - 0.6; parent.add(hook);
    tents.push({ chain, a });
  }
  g.userData = { mats: [head, dark], anim: (t) => {
    fangs.rotation.z = t * 1.5;
    const m = 1 + Math.sin(t * 5) * 0.12; mouth.scale.set(m, m, 1);
    tents.forEach((tn, i) => tn.chain.forEach((p, k) => {
      p.rotation.x = Math.sin(t * 5.5 + i + k * 1.1) * 0.4 * Math.sin(tn.a) + (k === 0 ? 0.35 * Math.sin(tn.a) : 0);
      p.rotation.z = Math.cos(t * 5.5 + i + k * 1.1) * 0.4 * Math.cos(tn.a) - (k === 0 ? 0.35 * Math.cos(tn.a) : 0);
    }));
  } };
  return g;
}

// RAVAGER: an armoured monster with glowing eye-slits, snapping pincers, bone horns and blade arms
function makeBrute() {
  const g = new THREE.Group();
  const chitin = detail(new THREE.MeshPhysicalMaterial({ color: 0x3a2622, metalness: 0.15, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0x080000 }), 1.6, 0.06, 0.3, 0.6, [1.2, 0.3, 0.05]);
  const flesh = detail(skin(0x6e3a30, { emissive: 0x0a0202 }), 3, 0.06, 0.4, 0.5, [2.6, 0.8, 0.1]);
  g.add(mesh(G2.lump, flesh, [0, -0.1, -0.2], [1.9, 1.4, 1.7]));
  for (let i = 0; i < 4; i++) { const pl = mesh(G.dome, chitin, [0, 0.35 - i * 0.05, -1.0 + i * 0.6], [2.05 - i * 0.12, 1.45 - i * 0.1, 0.95]); pl.rotation.x = -0.25; g.add(pl); }
  for (let i = 0; i < 4; i++) { const sp = mesh(G.cone, chitin, [0, 1.6 - i * 0.05, -0.9 + i * 0.55], [0.2, 0.9, 0.2]); sp.rotation.x = -0.5; g.add(sp); }
  const head = new THREE.Group(); head.position.set(0, 0.25, 1.45); g.add(head);
  head.add(mesh(G2.lump, chitin, [0, 0.1, 0.25], [1.15, 0.85, 0.95]));
  head.add(mesh(G.sphere, M.gum, [0, -0.35, 0.75], [0.7, 0.3, 0.4]));
  fangRow(head, 9, 0.6, -0.25, 1.08, 0.38, -1, 0.5);
  fangRow(head, 8, 0.52, -0.55, 1.0, 0.3, 1, 0.5);
  for (const [x, r] of [[-0.62, -0.4], [-0.25, -0.15], [0.25, 0.15], [0.62, 0.4]]) { const e = mesh(G.sphereLo, M.amberEye, [x, 0.42, 1.08 - Math.abs(x) * 0.25], [0.2, 0.06, 0.08]); e.rotation.z = r; head.add(e); }
  const pincers = [];
  for (const s of [-1, 1]) {
    const pv = new THREE.Group(); pv.position.set(s * 0.65, -0.35, 1.0); head.add(pv);
    const p1 = mesh(G.cone, M.bone, [0, 0, 0.75], [0.2, 1.6, 0.2]); p1.rotation.x = Math.PI / 2; p1.rotation.z = -s * 0.25; pv.add(p1);
    pincers.push({ pv, s });
    const horn = mesh(G.cone, M.bone, [s * 0.7, 1.15, -0.1], [0.28, 1.9, 0.28]); horn.rotation.set(-0.75, 0, -s * 0.45); head.add(horn);
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const L = limb(g, chitin, [s * 1.9, 0.6, 0.6], 1.4, 1.6, 0.2, M.bone, 1.3);
    L.s = s; arms.push(L);
  }
  g.userData = { mats: [chitin, flesh], anim: (t) => {
    pincers.forEach(p => p.pv.rotation.y = p.s * (0.15 + Math.max(0, Math.sin(t * 4)) * 0.45));
    arms.forEach((L, i) => { const w = Math.sin(t * 2.5 + i * Math.PI);
      L.hip.rotation.z = L.s * (2.5 + w * 0.15); L.hip.rotation.x = -0.4; L.knee.rotation.x = 1.2 + Math.max(0, w) * 0.9; });
  } };
  return g;
}

// THE BOSS: a giant armoured Alien Queen with a crest of huge spikes, eight red eyes, a massive jaw and blade arms
function makeBoss() {
  const g = new THREE.Group();
  const body = detail(skin(0x2c1f2c, { emissive: 0x0a0208, sheenColor: 0x905070, iridescence: 0.3, clearcoat: 1 }), 0.7, 0.14, 0.45, 0.5, [2.8, 0.2, 1.8]);
  const chitin = detail(new THREE.MeshPhysicalMaterial({ color: 0x1c1618, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08, metalness: 0.3, emissive: 0x050002 }), 0.9, 0.09, 0.3, 0.6, [2.2, 0.15, 0.08]);
  g.add(mesh(G2.lump2, body, [0, -0.6, -2.2], [5.0, 4.0, 5.8]));
  for (let i = 0; i < 5; i++) { const pl = mesh(G.dome, chitin, [0, 1.2 - i * 0.2, -5.2 + i * 1.5], [5.0 - i * 0.3, 3.6 - i * 0.25, 2.4]); pl.rotation.x = -0.25; g.add(pl); }
  const pods = [];
  for (let i = 0; i < 14; i++) { const a = rand(0.3, 2.8) * (i % 2 ? 1 : -1), z = rand(-6, 0.5);
    const p = mesh(G.sphereLo, M.pod, [Math.sin(a) * 4.9, -1.2 + Math.cos(a) * 1.5, z], rand(0.25, 0.5)); g.add(p); pods.push(p); }
  const head = new THREE.Group(); head.position.set(0, 1.0, 3.2); g.add(head);
  head.add(mesh(G2.lump2, chitin, [0, 0.4, 0.6], [3.4, 2.6, 3.0]));
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.85, sp = mesh(G.cone, chitin, [x, 3.2 - Math.abs(i - 3) * 0.3, -1.2], [0.55, 6.5 - Math.abs(i - 3) * 1.1, 0.55]);
    sp.rotation.set(-1.05, 0, -x * 0.12); head.add(sp);
  }
  const eyes = [];
  for (const [x, y, r] of [[-1.0, 1.7, 0.42], [1.0, 1.7, 0.42], [-1.9, 1.3, 0.32], [1.9, 1.3, 0.32], [-0.45, 2.3, 0.26], [0.45, 2.3, 0.26], [-1.45, 2.1, 0.22], [1.45, 2.1, 0.22]]) {
    const e = mesh(G.sphereLo, M.redEye, [x, y, 3.3 - Math.abs(x) * 0.35], r); head.add(e); eyes.push(e);
  }
  head.add(mesh(G.sphere, M.gum, [0, -0.5, 2.2], [2.2, 1.0, 1.3]));
  head.add(mesh(G.sphereLo, M.throat, [0, -0.5, 3.1], [1.3, 0.6, 0.4]));
  fangRow(head, 12, 2.0, 0.2, 3.35, 1.3, -1, 0.35);
  const jaw = new THREE.Group(); jaw.position.set(0, -0.6, 0.4); head.add(jaw);
  jaw.add(mesh(G2.lump2, chitin, [0, -0.7, 1.6], [2.3, 0.8, 2.1]));
  fangRow(jaw, 11, 1.8, -0.4, 3.45, 1.1, 1, 0.35);
  const pincers = [];
  for (const s of [-1, 1]) {
    const pv = new THREE.Group(); pv.position.set(s * 2.4, -0.6, 2.4); head.add(pv);
    const p1 = mesh(G.cone, M.bone, [0, 0, 1.4], [0.45, 3.0, 0.45]); p1.rotation.x = Math.PI / 2; p1.rotation.z = -s * 0.3; pv.add(p1);
    pincers.push({ pv, s });
  }
  const arms = [];
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) {
    const L = limb(g, chitin, [s * 4.4, 1.0 - k * 1.2, 1.5 - k * 2.8], 4.5, 5.0, 0.55, M.bone, 3.5);
    L.s = s; L.ph = k * 1.7 + (s > 0 ? 0 : 0.8); arms.push(L);
  }
  const tents = [];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + 0.3;
    let parent = new THREE.Group(); parent.position.set(Math.cos(a) * 3.0, -4.0, Math.sin(a) * 3.0 - 2); g.add(parent);
    const chain = []; let w = 0.7;
    for (let k = 0; k < 4; k++) {
      const piv = new THREE.Group(); piv.add(mesh(G.taper, body, [0, -1.1, 0], [w, 2.3, w])); parent.add(piv); chain.push(piv);
      const next = new THREE.Group(); next.position.y = -2.2; piv.add(next); parent = next; w *= 0.75;
    }
    const tip = mesh(G.cone, M.bone, [0, -0.5, 0], [0.25, 1.2, 0.25]); tip.rotation.x = Math.PI; parent.add(tip);
    tents.push({ chain, a });
  }
  g.userData = { mats: [body, chitin], anim: (t) => {
    jaw.rotation.x = 0.1 + Math.pow(Math.max(0, Math.sin(t * 1.3)), 3) * 0.6;
    pincers.forEach(p => p.pv.rotation.y = p.s * (0.1 + Math.max(0, Math.sin(t * 2.6)) * 0.35));
    arms.forEach(L => { const w = Math.sin(t * 1.6 + L.ph);
      L.hip.rotation.z = L.s * (2.4 + w * 0.12); L.hip.rotation.x = -0.5 + w * 0.15; L.knee.rotation.x = 1.3 + Math.max(0, w) * 0.8; });
    pods.forEach((p, i) => p.scale.setScalar(0.35 + 0.1 * Math.sin(t * 3 + i)));
    eyes.forEach((e, i) => e.visible = Math.sin(t * 0.9 + i * 2.3) > -0.98);
    tents.forEach((tn, i) => tn.chain.forEach((p, k) => {
      p.rotation.x = Math.sin(t * 2.2 + i + k * 0.8) * 0.3 * Math.sin(tn.a) + (k === 0 ? 0.35 * Math.sin(tn.a) : 0);
      p.rotation.z = Math.cos(t * 2.2 + i + k * 0.8) * 0.3 * Math.cos(tn.a) - (k === 0 ? 0.35 * Math.cos(tn.a) : 0);
    }));
  } };
  return g;
}
const MAKERS = { blob: makeBlob, squid: makeSquid, brute: makeBrute, boss: makeBoss };
for (const k in MAKERS) { const f = MAKERS[k]; MAKERS[k] = () => shadowy(f()); }

// ============================================================
//  YOUR FLYING SAUCER
// ============================================================
function makeSaucer() {
  const g = new THREE.Group();
  const prof = [[0, -0.55], [0.9, -0.6], [1.7, -0.45], [2.45, -0.18], [2.85, 0], [2.45, 0.2], [1.6, 0.42], [0.9, 0.52], [0, 0.55]].map(([x, y]) => new THREE.Vector2(x, y));
  const hull = detail(new THREE.MeshPhysicalMaterial({ color: 0xd5dbe6, metalness: 1, roughness: 0.24, clearcoat: 0.8, clearcoatRoughness: 0.06, anisotropy: 0.8 }), 2.5, 0.004, 0.08, 0.25);
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 72), hull); g.add(body);
  const band = mesh(new THREE.TorusGeometry(2.82, 0.07, 10, 90), M.darkMetal); band.rotation.x = Math.PI / 2; g.add(band);
  // spinning outer energy ring with little fins
  const spinner = new THREE.Group(); g.add(spinner);
  spinner.add(mesh(new THREE.TorusGeometry(3.05, 0.02, 6, 90), bright(0.15, 0.8, 1.1)).rotateX(Math.PI / 2));
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, f = mesh(G.box, M.darkMetal, [Math.cos(a) * 3.05, 0, Math.sin(a) * 3.05], [0.32, 0.08, 0.1]); f.rotation.y = -a; spinner.add(f); }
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
    rim.rotation.y = t * 1.6; spinner.rotation.y = -t * 4.5;
    engine.scale.setScalar(1 + Math.sin(t * 22) * 0.08); light.intensity = 16 + Math.sin(t * 22) * 5;
    head.position.y = 0.95 + Math.sin(t * 3) * 0.04;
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
const smoke = new Particles(2400, false, 1.2);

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
  size *= clamp(camera.position.distanceTo(p) / 40, 0.4, 1);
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
// alien arriving through a little portal: a ring and a burst of sparks
function warpIn(p, col) {
  const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(col[0] * 3, col[1] * 3, col[2] * 3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  r.position.copy(p); r.lookAt(camera.position); scene.add(r);
  rings.push({ m: r, t: 0, life: 0.6, max: 7 });
  for (let i = 0; i < 18; i++) {
    const v = V().randomDirection().multiplyScalar(rand(4, 10));
    fire.add({ x: p.x + v.x * 0.5, y: p.y + v.y * 0.5, z: p.z + v.z * 0.5, vx: -v.x, vy: -v.y, vz: -v.z, drag: 2, life: 0.45, c0: [col[0] * 5, col[1] * 5, col[2] * 5], c1: [1, 1, 1], s0: 0.7, s1: 0.1, a: 1 });
  }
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
let muted = localStorage.getItem('saucerMuted2') === '1';
setMuted(muted);
// left/right and near/far for sounds, worked out from where the camera is looking
const _ear = new THREE.Vector3(), _earR = new THREE.Vector3();
setEar(p => {
  _ear.copy(p).sub(camera.position); const d = _ear.length();
  _earR.set(1, 0, 0).applyQuaternion(camera.quaternion);
  return { pan: d > 0.1 ? clamp(_ear.dot(_earR) / d, -1, 1) * 0.85 : 0, gain: Math.max(0.06, 1 / (1 + Math.max(0, d - 25) / 45)) };
});

// ============================================================
//  SKY: planet with rings, moon, sun, nebula, stars
//  (it follows the camera, so it always looks really far away)
// ============================================================
const sky = new THREE.Group(); scene.add(sky);
// the sky itself: hazy glow along the horizon, a bright patch around the sun, dark space above
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { uHaze: { value: HAZE }, uTop: { value: new THREE.Color(0x020108) }, uSun: { value: SUN_DIR }, uGlow: { value: new THREE.Color(1.6, 0.95, 0.55) },
              uGround: { value: new THREE.Color(0x6a5a4c) } },
  vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform vec3 uHaze, uTop, uSun, uGlow, uGround; varying vec3 vDir;
    void main(){
      vec3 d = normalize(vDir); float y = d.y, s = max(dot(d, uSun), 0.0);
      vec3 col = mix(uHaze * 1.25, uTop, smoothstep(-0.02, 0.42, y));
      col += uGlow * (pow(s, 6.0) * 0.55 + pow(s, 60.0) * 1.5) * (1.0 - smoothstep(0.3, 0.9, y));
      col = mix(col, uGround, smoothstep(0.0, -0.08, y));
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(2400, 48, 24), skyMat); skyDome.renderOrder = -10; sky.add(skyDome);
// shimmering aurora curtains rippling across the sky (on the side away from the sun)
const auroraMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
  vertexShader: `uniform float uTime; attribute float aBand; varying vec2 vUv; varying float vBand;
    void main(){ vUv = uv; vBand = aBand;
      float a = mix(-0.9, 0.9, uv.x) + aBand * 0.7 + 1.35;
      float R = 1500.0 + aBand * 120.0 + sin(uv.x * 7.0 + uTime * 0.35 + aBand) * 90.0;
      vec3 p = vec3(cos(a) * R, 260.0 + aBand * 70.0 + uv.y * (260.0 + 60.0 * sin(uv.x * 5.0 + uTime * 0.5)), sin(a) * R);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
  fragmentShader: `uniform float uTime; varying vec2 vUv; varying float vBand;
    void main(){
      float x = vUv.x, y = vUv.y;
      float rays = 0.55 + 0.45 * sin(x * 160.0 + sin(x * 23.0 + uTime * 0.9) * 4.0 + uTime * 1.3);
      rays *= 0.6 + 0.4 * sin(x * 47.0 - uTime * 0.7 + vBand * 3.0);
      float fade = smoothstep(0.0, 0.18, y) * pow(1.0 - y, 1.6) * smoothstep(0.0, 0.12, x) * smoothstep(1.0, 0.88, x);
      vec3 col = mix(vec3(0.15, 1.6, 0.7), vec3(1.1, 0.25, 1.4), smoothstep(0.35, 1.0, y));
      gl_FragColor = vec4(col * rays * fade * 0.55, 1.0);
    }`,
});
{
  const geos = [];
  for (let b = 0; b < 3; b++) {
    const geo = new THREE.PlaneGeometry(1, 1, 160, 1); const p = geo.attributes.position, uv = geo.attributes.uv, band = new Float32Array(p.count).fill(b);
    geo.setAttribute('aBand', new THREE.BufferAttribute(band, 1));
    const m = new THREE.Mesh(geo, auroraMat); m.frustumCulled = false; m.renderOrder = -9; sky.add(m);
  }
}
// reflections: shiny things (like your saucer) reflect this sky, the ground and the sun
{
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), skyMat));
  const sunBall = new THREE.Mesh(new THREE.SphereGeometry(4, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(60, 50, 38) }));
  sunBall.position.copy(SUN_DIR).multiplyScalar(90); envScene.add(sunBall);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(envScene, 0.02).texture;
  scene.environmentIntensity = 0.9;
  pmrem.dispose();
}
const planet = new THREE.Mesh(new THREE.SphereGeometry(110, 96, 64),
  new THREE.MeshStandardMaterial({ map: planetTex, roughness: 1, metalness: 0, fog: false }));
planet.position.set(-330, 170, -760); planet.rotation.z = 0.35; sky.add(planet);
{
  const inner = 140, outer = 250, geo = new THREE.RingGeometry(inner, outer, 160, 1);
  const p = geo.attributes.position, uv = geo.attributes.uv, v = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5); }
  const ring = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: ringTex, transparent: true, opacity: 0.75, side: THREE.DoubleSide, roughness: 1, fog: false, depthWrite: false }));
  ring.position.copy(planet.position); ring.rotation.set(-Math.PI / 2 + 0.32, 0.25, 0.35); sky.add(ring);
  const atmo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(1.0, 0.6, 0.35), blending: THREE.AdditiveBlending, transparent: true, opacity: 0.35, fog: false, depthWrite: false }));
  atmo.scale.setScalar(330); atmo.position.copy(planet.position).add(new THREE.Vector3(0, 0, -60)); sky.add(atmo);
}
const moon = new THREE.Mesh(new THREE.SphereGeometry(16, 48, 32), new THREE.MeshStandardMaterial({ map: moonTex, roughness: 1, fog: false }));
moon.position.set(260, 190, -420); sky.add(moon);
const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(2.6, 2, 1.4), blending: THREE.AdditiveBlending, transparent: true, fog: false, depthWrite: false }));
sunSprite.scale.setScalar(160); sunSprite.position.copy(SUN_DIR).multiplyScalar(1290); sky.add(sunSprite);
const sunCore = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(12, 10, 8), blending: THREE.AdditiveBlending, transparent: true, fog: false, depthWrite: false }));
sunCore.scale.setScalar(34); sunCore.position.copy(SUN_DIR).multiplyScalar(1280); sky.add(sunCore);
for (const [x, y, z, s, c, o] of [[-300, 300, -1100, 900, [0.5, 0.15, 0.9], 0.16], [350, 200, -1100, 800, [0.1, 0.35, 0.9], 0.14],
                                  [900, 300, 300, 800, [0.9, 0.2, 0.6], 0.12], [-1000, 250, 200, 800, [0.2, 0.6, 0.9], 0.12], [0, 350, 1100, 900, [0.6, 0.2, 0.8], 0.14]]) {
  const n = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(...c), blending: THREE.AdditiveBlending, transparent: true, opacity: o * 0.45, fog: false, depthWrite: false }));
  n.scale.setScalar(s); n.position.set(x, y, z); sky.add(n);
}
{
  const N = 3500, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const v = V().randomDirection().multiplyScalar(rand(1300, 1600));
    v.y = Math.abs(v.y) * 0.9 + 20;
    pos.set([v.x, v.y, v.z], i * 3);
    const t = Math.random(), b = rand(0.5, 1.6);
    col.set(t < 0.15 ? [b, b * 0.8, b * 0.6] : t < 0.35 ? [b * 0.7, b * 0.85, b * 1.2] : [b, b, b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  sky.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2 * renderer.getPixelRatio(), sizeAttenuation: false, vertexColors: true, map: glowTex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })));
}

// ============================================================
//  THE ARENA: alien planet ground, rocks, glowing crystals,
//  mountains, and a force-field dome around the edge
// ============================================================
const GROUND_Y = -40, ARENA_R = 165;
const ARENA_C = new THREE.Vector3(0, GROUND_Y, 0);
// ---- noise helpers for building the landscape ----
const hash2 = (i, j) => { const q = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return q - Math.floor(q); };
function vnoise2(x, z) {
  const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  const a = hash2(i, j), b = hash2(i + 1, j), c = hash2(i, j + 1), d = hash2(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm2(x, z, o) { let t = 0, a = 0.5; for (let k = 0; k < o; k++) { t += a * vnoise2(x, z); x = x * 2.02 + 3.1; z = z * 2.02 + 7.7; a *= 0.5; } return t; }
function ridged(x, z) {
  let t = 0, a = 0.5, w = 1;
  for (let k = 0; k < 6; k++) { let n = 1 - Math.abs(vnoise2(x, z) * 2 - 1); n *= n * w; w = clamp(n * 2, 0, 1); t += n * a; x = x * 2.03 + 1.3; z = z * 2.03 + 4.1; a *= 0.5; }
  return t;
}
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// craters: [x, z, radius, depth]
const CRATERS = [[-20, 40, 16, 4], [70, 10, 11, 3], [-95, -20, 20, 5], [30, -70, 9, 2.5], [-40, -120, 14, 3.5], [120, 110, 18, 4], [-140, 100, 12, 3],
                 [150, -20, 10, 2.5], [5, 140, 13, 3], [240, -200, 40, 9], [-260, 180, 35, 8], [-230, -240, 30, 7], [260, 230, 28, 6]];
// height of the ground above GROUND_Y. Inside the play area it stays low (never above about +1.6) so nothing gets stuck in it;
// further out it rises into big rocky mountains.
function terrainH(x, z) {
  const r = Math.hypot(x, z);
  let h = (fbm2(x * 0.012, z * 0.012, 4) - 0.5) * 2.2 + (fbm2(x * 0.08 + 9, z * 0.08, 3) - 0.5) * 0.5;
  for (const [cx, cz, cr, cd] of CRATERS) {
    const d = Math.hypot(x - cx, z - cz) / cr;
    if (d < 1.8) h += d < 1 ? -cd * (1 - d * d) + 0.9 * d ** 6 : 0.9 * Math.exp(-(d - 1) * 4);
  }
  const m = smooth(330, 620, r);
  if (m > 0) h += m * (ridged(x * 0.0045 + 7, z * 0.0045) * 300 + fbm2(x * 0.02, z * 0.02, 3) * 30);
  return Math.min(h, r < 200 ? 1.6 : 1e9);
}
const groundMat = detail(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0 }), 0.32, 0.55, 0.35, 0.45);
const ground = (() => {
  const SIZE = 1900, SEG = touchy ? 220 : 330;
  const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, terrainH(p.getX(i), p.getZ(i)));
  geo.computeVertexNormals();
  const n = geo.attributes.normal, col = new Float32Array(p.count * 3);
  const dust = new THREE.Color(0x8c8076), rock = new THREE.Color(0x4e4844), dark = new THREE.Color(0x5d554f), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), steep = smooth(0.92, 0.7, n.getY(i));
    c.copy(dust).lerp(dark, clamp(-p.getY(i) * 0.25, 0, 0.7)).lerp(rock, steep);
    c.multiplyScalar(0.85 + 0.3 * fbm2(x * 0.03 + 50, z * 0.03, 3));
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.Mesh(geo, groundMat); m.position.y = GROUND_Y; m.receiveShadow = true; scene.add(m);
  return m;
})();
const pulsing = [];   // glowing things that throb
const pulseMat = m => { pulsing.push(m); return m; };
const GROUND_TINTS = [0xffffff, 0xffd6c4, 0xd4e2ff, 0xfff0c8, 0xe8ddd6, 0xdcd2ee];
{
  // loose rocks and pebbles lying around (a few rock shapes, copied lots of times)
  const rockMat = detail(new THREE.MeshStandardMaterial({ color: 0x6a625c, roughness: 0.93 }), 0.9, 0.18, 0.3, 0.55);
  const shapes = [];
  for (let k = 0; k < 4; k++) {
    const geo = new THREE.IcosahedronGeometry(1, 3), p = geo.attributes.position, v = V(), o = rand(0, 99);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.22 * (fbm2(v.x * 1.6 + o, v.z * 1.6 + v.y * 1.3, 3) - 0.5) * 2); v.y *= 0.62; p.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals(); shapes.push(geo);
  }
  const N = touchy ? 140 : 260, dummy = new THREE.Object3D();
  for (const geo of shapes) {
    const im = new THREE.InstancedMesh(geo, rockMat, N / 4);
    for (let i = 0; i < N / 4; i++) {
      const a = rand(0, TAU), r = rand(8, 420), sz = Math.pow(Math.random(), 2.5) * 5 + 0.3;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      dummy.position.set(x, GROUND_Y + terrainH(x, z) + sz * 0.15, z);
      dummy.scale.set(sz * rand(0.8, 1.3), sz * rand(0.7, 1.1), sz * rand(0.8, 1.3));
      dummy.rotation.set(rand(-0.3, 0.3), rand(0, TAU), rand(-0.3, 0.3)); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
    }
    im.castShadow = true; im.receiveShadow = true; scene.add(im);
  }
  // glowing alien crystals poking out of the ground
  const crystalMats = [[0.2, 1.6, 2.2], [1.9, 0.35, 1.6], [0.35, 1.9, 0.7]].map(c => pulseMat({ color: 0x223040, emissive: new THREE.Color(...c), emissiveIntensity: 1.4, roughness: 0.08, clearcoat: 1, flatShading: true }));
  const crystalGeo = new THREE.ConeGeometry(1, 1, 6);
  for (let i = 0; i < 26; i++) {
    const a = rand(0, TAU), r = rand(20, 320), mat = pick(crystalMats);
    for (let k = 0; k < 3; k++) {
      const h = rand(3, 8), m = new THREE.Mesh(crystalGeo, mat);
      const x = Math.cos(a) * r + rand(-2.5, 2.5), z = Math.sin(a) * r + rand(-2.5, 2.5);
      m.scale.set(rand(0.6, 1.1), h, rand(0.6, 1.1));
      m.position.set(x, GROUND_Y + terrainH(x, z) + h * 0.4, z);
      m.rotation.set(rand(-0.35, 0.35), rand(0, TAU), rand(-0.35, 0.35)); m.castShadow = true; scene.add(m);
    }
  }
}
const domeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.15, 0.7, 0.95), wireframe: true, transparent: true, opacity: 0.03, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const dome = new THREE.Mesh(new THREE.SphereGeometry(ARENA_R + 6, 40, 20, 0, TAU, 0, Math.PI / 2), domeMat);
dome.position.copy(ARENA_C); dome.visible = false; scene.add(dome);   // the barrier is invisible (Harry's request)
const edgeRing = new THREE.Mesh(new THREE.TorusGeometry(ARENA_R + 6, 0.5, 8, 160), bright(0.4, 2.2, 2.8));
edgeRing.rotation.x = Math.PI / 2; edgeRing.position.y = GROUND_Y + 0.3; edgeRing.visible = false; scene.add(edgeRing);

// ============================================================
//  GIANT ROCKS + TUNNELS
// ============================================================
const rnoise = (x, y, z) => Math.sin(x * 1.7 + y * 0.3) * Math.sin(y * 1.9 + z * 0.7) * Math.sin(z * 1.3 + x * 0.5)
  + 0.5 * Math.sin(x * 3.1 + z * 2.3 + y * 1.1) * Math.sin(y * 2.7 - x * 1.3);
const bigRockMat = detail(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, metalness: 0 }), 0.22, 1.1, 0.3, 0.6);
const lavaRockMat = detail(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0 }), 0.3, 1.0, 0.3, 0.8, [5, 1.3, 0.15]);
function colorRock(geo, base, sc) {
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(base);
  for (let i = 0; i < p.count; i++) {
    const k = 0.68 + 0.2 * rnoise(p.getX(i) * sc, p.getY(i) * sc, p.getZ(i) * sc) + Math.random() * 0.07;
    col[i * 3] = c.r * k; col[i * 3 + 1] = c.g * k; col[i * 3 + 2] = c.b * k;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
}
const boulders = [];   // giant round rocks: { c: centre, r: radius }
function addBoulder(x, y, z, r, floating) {
  const geo = new THREE.IcosahedronGeometry(1, touchy ? 5 : 6), p = geo.attributes.position, v = V();
  const ox = rand(0, 50), oz = rand(0, 50);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(r * (1 + 0.12 * rnoise(v.x * 2.2 + ox, v.y * 2.2, v.z * 2.2 + oz) + 0.04 * rnoise(v.x * 7, v.y * 7 + ox, v.z * 7)
                          + 0.05 * (ridged(v.x * 3 + v.y * 1.7 + ox, v.z * 3 - v.y * 1.3 + oz) - 0.35)));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals(); colorRock(geo, floating ? 0x968d85 : 0x8a8178, 0.12);
  const m = new THREE.Mesh(geo, floating ? lavaRockMat : bigRockMat); m.castShadow = m.receiveShadow = true;
  m.position.set(x, floating ? y : GROUND_Y + r * 0.55, z);
  if (floating) { const gl = new THREE.PointLight(0xff7a2a, 220, r * 3.2, 2); m.add(gl); }
  m.rotation.set(rand(0, TAU), rand(0, TAU), rand(0, TAU)); scene.add(m);
  boulders.push({ c: m.position, r: r * 1.02, m, spin: floating ? V().set(rand(-0.06, 0.06), rand(-0.1, 0.1), rand(-0.06, 0.06)) : null });
}
const tunnels = [];    // rocks with a tunnel bored through them
const T_IN = 8, T_OUT = 21, T_Y = GROUND_Y + 13;
const crystalLight = [[0.4, 3, 4], [3.5, 0.6, 3], [0.6, 3.5, 1.2], [4, 3, 0.5]].map(c => { const m = bright(...c); m.userData.base = m.color.clone(); return pulseMat(m); });
function addTunnel(x, z, yaw, L) {
  const outer = new THREE.Shape(), hole = new THREE.Path();
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * TAU, rr = 19 + rand(-1.2, 1.2);
    i ? outer.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : outer.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  outer.closePath();
  for (let i = 0; i < 22; i++) {
    const a = i / 22 * TAU, rr = 9.3 + rand(0, 0.7);
    i ? hole.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : hole.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  hole.closePath(); outer.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(outer, { depth: L, steps: Math.ceil(L / 4), bevelEnabled: true, bevelThickness: 2.5, bevelSize: 1.5, bevelSegments: 2, curveSegments: 4 });
  geo.translate(0, 0, -L / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x0 = p.getX(i), y0 = p.getY(i), z0 = p.getZ(i);
    p.setXYZ(i, x0 + rnoise(x0 * 0.22, y0 * 0.22 + 3, z0 * 0.22) * 1.1, y0 + rnoise(z0 * 0.22 + 1, x0 * 0.22, y0 * 0.22) * 1.1, z0 + rnoise(y0 * 0.2, z0 * 0.2 + 2, x0 * 0.2) * 0.8);
  }
  geo.computeVertexNormals(); colorRock(geo, 0x847b73, 0.1);
  const m = new THREE.Mesh(geo, bigRockMat); m.castShadow = m.receiveShadow = true;
  m.position.set(x, T_Y, z); m.rotation.y = yaw; scene.add(m);
  // a coloured glow from the crystals lights up the inside of the tunnel
  const tl = new THREE.PointLight(pick([0x66ccff, 0xff66dd, 0x77ff99]), 160, 45, 2); m.add(tl);
  // glowing crystals light up the inside of the tunnel
  const cg = new THREE.ConeGeometry(0.7, 3.2, 6);
  for (let k = 0; k < 7; k++) {
    const a = rand(0.2, Math.PI - 0.2) + (k % 2 ? Math.PI : 0), lz = -L / 2 + 4 + k * (L - 8) / 6;
    const cr = new THREE.Mesh(cg, pick(crystalLight));
    cr.position.set(Math.cos(a) * 8.6, Math.sin(a) * 8.6, lz);
    cr.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-Math.cos(a), -Math.sin(a), 0));
    m.add(cr);
  }
  tunnels.push({ pos: m.position, yaw, L, cos: Math.cos(yaw), sin: Math.sin(yaw) });
}
addTunnel(62, -42, 0.4, 50);
addTunnel(-82, 28, 1.9, 46);
addTunnel(8, -112, 1.2, 40);
for (const [x, z, r] of [[-42, -58, 17], [104, 38, 22], [-112, -62, 19], [34, 92, 15], [-62, 100, 23], [118, -84, 17], [-134, 8, 14]]) addBoulder(x, 0, z, r, false);
for (const [x, y, z, r] of [[0, 58, -24, 13], [-72, 62, -82, 11], [84, 48, 60, 12], [-32, 74, 72, 9]]) addBoulder(x, y, z, r, true);

// pushOut: if point p is inside a rock, move it to just outside. m = how big the thing is.
const _d = V();
function pushOut(p, m) {
  let hit = false;
  for (const b of boulders) {
    _d.copy(p).sub(b.c);
    const d = _d.length(), R = b.r + m;
    if (d < R) { if (d < 1e-3) _d.set(0, 1, 0); p.copy(b.c).addScaledVector(_d.normalize(), R); hit = true; }
  }
  for (const t of tunnels) {
    const dx = p.x - t.pos.x, dy = p.y - t.pos.y, dz = p.z - t.pos.z;
    let lx = dx * t.cos - dz * t.sin, lz = dx * t.sin + dz * t.cos, ly = dy;
    const half = t.L / 2 + 2.5 + m;
    if (Math.abs(lz) >= half) continue;
    const r = Math.hypot(lx, ly), inner = T_IN - m, outer = T_OUT + m;
    if (r <= inner || r >= outer) continue;
    const toIn = r - inner, toOut = outer - r, toEnd = half - Math.abs(lz);
    if (toEnd < toIn && toEnd < toOut) lz = Math.sign(lz || 1) * half;
    else {
      const nr = toIn < toOut ? Math.max(inner, 0) : outer, s = r < 1e-3 ? 0 : nr / r;
      lx *= s; ly = r < 1e-3 ? nr : ly * s;
    }
    p.x = t.pos.x + lx * t.cos + lz * t.sin;
    p.z = t.pos.z - lx * t.sin + lz * t.cos;
    p.y = t.pos.y + ly;
    hit = true;
  }
  return hit;
}
const _probe = V();
const solidAt = (p, m = 0) => pushOut(_probe.copy(p), m);

// space dust floating around you, so you can feel yourself moving
const DUST = 700, DUSTBOX = 120;
const dustBase = new Float32Array(DUST * 3), dustPos = new Float32Array(DUST * 3);
for (let i = 0; i < DUST * 3; i++) dustBase[i] = rand(0, DUSTBOX);
const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 0.32, color: 0xc8d8ff, map: glowTex, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
dust.frustumCulled = false; scene.add(dust);

// ============================================================
//  GAME STATE
// ============================================================
let state = 'title', time = 0, score = 0, best = +(localStorage.getItem('saucerBestArena') || 0);
let area = 0, lives = 3, shake = 0, overT = 0, paused = false, newBest = false;
let bullets = [], shots = [], enemies = [];
let chargeT = 0, spawned = false, clearT = 0;
let bossPhase = false, boss = null;   // a boss arrives when every normal alien in the area is gone
// rockets: earn one for every KILLS_PER_ROCKET aliens you zap with lasers
const KILLS_PER_ROCKET = 10, MAX_ROCKETS = 3;
let rockets = 0, rocketCharge = 0, rocketsLive = [], everUnlocked = false;

const saucer = shadowy(makeSaucer()); saucer.rotation.order = 'YXZ'; scene.add(saucer);
const player = { pos: V(), vel: V(), yaw: 0, bank: 0, inv: 0, cool: 0, dead: 0 };
const fwdV = V(), rightV = V();
function updateBasis() {
  fwdV.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  rightV.set(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
}
let lock = null;
const lockRing = new THREE.Sprite(new THREE.SpriteMaterial({ map: reticleTex, color: new THREE.Color(2.2, 0.5, 0.4), transparent: true, opacity: 0.9, depthTest: false, depthWrite: false, fog: false }));
lockRing.renderOrder = 10; scene.add(lockRing);
const aimDot = new THREE.Sprite(new THREE.SpriteMaterial({ map: reticleTex, color: new THREE.Color(1, 1.3, 1.3), transparent: true, opacity: 0.35, depthTest: false, depthWrite: false, fog: false }));
aimDot.renderOrder = 10; aimDot.scale.setScalar(3); scene.add(aimDot);

const boltGeo = new THREE.CylinderGeometry(0.13, 0.13, 3.2, 8);
const boltMat = bright(0.5, 3.5, 4);
const pelletMat = bright(6, 2.4, 0.5);
const pelletGlow = new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(3, 1.2, 0.2), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
const boltGlowMat = new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(0.3, 2, 2.5), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
const shotGeo = new THREE.SphereGeometry(0.42, 16, 12);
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

function clampArena(p) {
  if (p.y < GROUND_Y + 6) p.y = GROUND_Y + 6;
  if (p.y > 100) p.y = 100;
  tmpC.copy(p).sub(ARENA_C);
  if (tmpC.length() > ARENA_R) p.copy(ARENA_C).add(tmpC.setLength(ARENA_R));
}
const tmpC = V();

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
  let ph = '';
  if (weapon) { const P = POWERS[weapon]; ph += `<div class="pw wpn" style="--c:${cssCol(P.col)}">${P.emoji} ${P.name} <b>${Math.ceil(weaponT)}</b><i style="width:${clamp(weaponT / P.time, 0, 1) * 100}%"></i></div>`; }
  for (const k in buffs) if (buffs[k] > 0) { const P = POWERS[k]; ph += `<span class="pw" style="--c:${cssCol(P.col)}">${P.emoji} ${Math.ceil(buffs[k])}</span>`; }
  const pe = $('pwHud'); if (pe.innerHTML !== ph) pe.innerHTML = ph;
  $('wave').textContent = !spawned ? 'AREA ' + area : boss ? 'AREA ' + area + ' • ⚠ BOSS!' : 'AREA ' + area + ' • 👾 ' + enemies.length + ' LEFT';
  const showBoss = !!boss && state === 'play';
  $('bossBar').classList.toggle('hidden', !showBoss);
  if (showBoss) $('bossFill').style.width = Math.max(0, boss.hp / boss.max * 100) + '%';
}
function setMuteIcon() { $('muteBtn').textContent = muted ? '🔇' : '🔊'; }
function toggleMute() { muted = !muted; localStorage.setItem('saucerMuted2', muted ? '1' : '0'); setMuted(muted); setMuteIcon(); }
function setPaused(p) {
  paused = p; show('paused', p && state === 'play'); Music.pause(p && state === 'play');
  if (p) SFX.beam(false);
  $('pauseBtn').textContent = p ? '▶' : '❚❚';
  if (p) { for (const k in keys) keys[k] = false; stick.id = null; stick.x = stick.y = 0; $('knob').style.transform = ''; upHeld = downHeld = false; }
}
function bannerShow(a, b) {
  const el = $('banner');
  el.querySelector('.b1').textContent = a; el.querySelector('.b2').textContent = b || '';
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
}
const proj = V();
function floatText(p, text, col) {
  proj.copy(p).project(camera);
  if (proj.z > 1 || Math.abs(proj.x) > 1.1 || Math.abs(proj.y) > 1.1) return;
  const d = document.createElement('div');
  d.className = 'float'; d.textContent = text; d.style.color = col || '#fff';
  d.style.left = ((proj.x + 1) / 2 * innerWidth) + 'px'; d.style.top = ((1 - proj.y) / 2 * innerHeight) + 'px';
  document.body.appendChild(d); setTimeout(() => d.remove(), 950);
}
function hurtFlash() { const h = $('hurt'); h.style.transition = 'none'; h.style.opacity = 1; requestAnimationFrame(() => { h.style.transition = 'opacity .6s'; h.style.opacity = 0; }); }
function playUI(on) {
  for (const id of ['hud', 'wave', 'pauseBtn', 'rocketBtn', 'radar']) $(id).classList.toggle('hidden', !on);
  if (!on) $('bossBar').classList.add('hidden');
  $('ver').classList.toggle('hidden', on);
  $('touchCtl').classList.toggle('hidden', !(on && touchy));
}

// ---- radar ----
const radar = $('radar'), rctx = radar.getContext('2d');
const RADAR_RANGE = 200;
const BLIP = { blob: '#54ff6a', squid: '#c77bff', brute: '#ff5b4d', boss: '#ff3df0' };
function drawRadar() {
  const dpr = Math.min(devicePixelRatio || 1, 2), size = radar.clientWidth;
  if (radar.width !== Math.round(size * dpr)) { radar.width = radar.height = Math.round(size * dpr); }
  const c = rctx, R = size / 2;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, size, size);
  c.fillStyle = 'rgba(0,25,40,0.6)'; c.beginPath(); c.arc(R, R, R - 1, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(120,230,255,0.35)'; c.lineWidth = 1;
  for (const k of [0.33, 0.66, 1]) { c.beginPath(); c.arc(R, R, (R - 2) * k, 0, TAU); c.stroke(); }
  c.beginPath(); c.moveTo(R, 2); c.lineTo(R, size - 2); c.moveTo(2, R); c.lineTo(size - 2, R); c.stroke();
  // sweep
  const sw = time * 2.2;
  c.fillStyle = 'rgba(120,230,255,0.12)'; c.beginPath(); c.moveTo(R, R); c.arc(R, R, R - 2, sw, sw + 0.5); c.fill();
  const sn = Math.sin(player.yaw), cs = Math.cos(player.yaw), px = player.pos.x, pz = player.pos.z, sc = (R - 6) / RADAR_RANGE;
  const toScreen = (x, z) => {
    const dx = x - px, dz = z - pz;
    let lx = dx * cs - dz * sn, lf = -dx * sn - dz * cs;
    const d = Math.hypot(lx, lf) * sc;
    if (d > R - 6) { lx *= (R - 6) / d; lf *= (R - 6) / d; }
    return [R + lx * sc, R - lf * sc];
  };
  // arena edge
  c.strokeStyle = 'rgba(80,220,255,0.6)'; c.lineWidth = 1.5; c.beginPath();
  for (let i = 0; i <= 48; i++) {
    const a = i / 48 * TAU, [x, y] = toScreen(Math.cos(a) * ARENA_R, Math.sin(a) * ARENA_R);
    const ex = x - R, ey = y - R; if (Math.hypot(ex, ey) > R - 3) { c.moveTo(x, y); continue; }
    i === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
  }
  c.stroke();
  // rocks and tunnels (grey)
  c.fillStyle = 'rgba(170,160,185,0.45)';
  for (const b of boulders) {
    if (Math.hypot(b.c.x - px, b.c.z - pz) > RADAR_RANGE) continue;
    const [x, y] = toScreen(b.c.x, b.c.z); c.beginPath(); c.arc(x, y, Math.max(2, b.r * sc), 0, TAU); c.fill();
  }
  c.lineCap = 'butt';
  for (const t of tunnels) {
    if (Math.hypot(t.pos.x - px, t.pos.z - pz) > RADAR_RANGE) continue;
    const [x1, y1] = toScreen(t.pos.x - t.sin * t.L / 2, t.pos.z - t.cos * t.L / 2), [x2, y2] = toScreen(t.pos.x + t.sin * t.L / 2, t.pos.z + t.cos * t.L / 2);
    c.strokeStyle = 'rgba(170,160,185,0.5)'; c.lineWidth = T_OUT * 2 * sc; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.strokeStyle = 'rgba(255,230,120,0.7)'; c.lineWidth = 1.5; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]);
  }
  for (const e of enemies) {
    const [x, y] = toScreen(e.pos.x, e.pos.z), dy = e.pos.y - player.pos.y;
    c.fillStyle = BLIP[e.type];
    c.beginPath();
    if (dy > 10) { c.moveTo(x, y - 5); c.lineTo(x + 4.5, y + 3); c.lineTo(x - 4.5, y + 3); }
    else if (dy < -10) { c.moveTo(x, y + 5); c.lineTo(x + 4.5, y - 3); c.lineTo(x - 4.5, y - 3); }
    else c.arc(x, y, e.type === 'boss' ? 7 : e.type === 'brute' ? 4.5 : 3.5, 0, TAU);
    c.fill();
  }
  // power-ups: little flashing diamonds
  for (const pk of pickups) {
    if (Math.hypot(pk.pos.x - px, pk.pos.z - pz) > RADAR_RANGE) continue;
    const [x, y] = toScreen(pk.pos.x, pk.pos.z), z = 3.5 + Math.sin(time * 6) * 1;
    c.fillStyle = cssCol(POWERS[pk.id].col); c.beginPath(); c.moveTo(x, y - z); c.lineTo(x + z, y); c.lineTo(x, y + z); c.lineTo(x - z, y); c.fill();
  }
  if (boss) {
    const [x, y] = toScreen(boss.pos.x, boss.pos.z);
    c.strokeStyle = 'rgba(255,61,240,' + (0.5 + Math.sin(time * 8) * 0.4) + ')'; c.lineWidth = 2;
    c.beginPath(); c.arc(x, y, 10 + Math.sin(time * 8) * 2, 0, TAU); c.stroke();
  }
  // you
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(R, R - 7); c.lineTo(R + 5, R + 5); c.lineTo(R - 5, R + 5); c.fill();
}

$('howto').innerHTML = touchy
  ? 'Left stick: fly &amp; turn • ▲ ▼ buttons: up &amp; down<br>Fires by itself when an alien is in your sights!<br><small>Find and blast ALL the aliens in each area — use the radar! Zap 10 aliens to earn a 🚀 • Grab glowing power-ups for super weapons!</small>'
  : '↑ ↓ or W S: forward &amp; back • ← → or A D: turn • E / Q: up &amp; down<br>Hold SPACE to fire (it locks on to aliens!) • R = rocket<br><small>Find and blast ALL the aliens in each area — use the radar! Zap 10 aliens to earn a 🚀 • Fly into glowing power-ups for super weapons! &nbsp;P = pause, M = mute</small>';
$('goText').textContent = touchy ? 'TAP TO START' : 'PRESS SPACE OR CLICK TO START';
$('againText').textContent = touchy ? 'TAP TO PLAY AGAIN' : 'PRESS SPACE OR CLICK TO PLAY AGAIN';
$('resumeText').textContent = touchy ? 'Tap to keep playing' : 'Press SPACE or P to keep playing';

function titleScreen() {
  state = 'title'; Music.setLevel(0);
  $('bestTitle').textContent = best > 0 ? 'Best score: ' + best : '';
  show('title', true); show('over', false);
  playUI(false);
  lockRing.visible = false; aimDot.visible = false; saucer.visible = true;
  player.pos.set(0, 0, 0); player.yaw = 0;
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
  boss = null; bossPhase = false; bossBeam.visible = false;
}
function start() {
  audio(); Music.setLevel(1); Music.start();
  demo.forEach(d => scene.remove(d)); demo = [];
  clearWorld();
  score = 0; area = 0; lives = 3; newBest = false;
  rockets = 0; rocketCharge = 0; everUnlocked = false;
  resetPowers();
  player.pos.set(0, 0, 40); player.vel.set(0, 0, 0); player.yaw = 0; player.bank = 0;
  player.inv = 2.5; player.cool = 0; player.dead = 0;
  updateBasis();
  camera.position.set(0, 6, 55); look.set(0, 1.5, 28);
  saucer.visible = true;
  state = 'play'; setPaused(false);
  show('title', false); show('over', false);
  playUI(true);
  nextArea();
}
function gunLevel() { return area >= 6 ? 3 : area >= 3 ? 2 : 1; }
function pickType() {
  const r = Math.random();
  if (area >= 3 && r < 0.12 + area * 0.02) return 'brute';
  if (r < (area === 1 ? 0.25 : 0.5)) return 'squid';
  return 'blob';
}
function nextArea() {
  area++;
  const msgs = [];
  if (area === 3) msgs.push('DOUBLE SHOT UNLOCKED!');
  if (area === 6) msgs.push('TRIPLE SHOT UNLOCKED!');
  if (area > 1 && area % 2 === 1 && lives < 6) { lives++; msgs.push('+1 EXTRA LIFE!'); }
  bannerShow('AREA ' + area, msgs.length ? msgs.join('   ') : 'Find and destroy every alien!');
  if (msgs.length) SFX.power(); else SFX.wave();
  groundMat.color.setHex(GROUND_TINTS[(area - 1) % GROUND_TINTS.length]);
  shots.forEach(s => scene.remove(s.m)); shots = [];
  bossPhase = false; boss = null;
  spawnArea();
  spawnPickups();
  chargeT = 6;
  hud();
}
function spawnArea() {
  const count = Math.min(40, 8 + area * 4);
  let made = 0;
  // a few sneaky aliens hide inside the tunnels!
  for (const t of tunnels) {
    if (Math.random() < 0.35) continue;
    const type = pickType(), k = KIND[type], hp = k.hp + (type === 'brute' ? Math.floor(area / 5) : 0);
    const g = MAKERS[type](); g.position.set(t.pos.x + t.sin * rand(-t.L / 4, t.L / 4), T_Y - 1, t.pos.z + t.cos * rand(-t.L / 4, t.L / 4));
    g.scale.setScalar(0.01); scene.add(g);
    enemies.push({ type, g, pos: g.position, home: g.position.clone(), hp, max: hp, state: 'idle', t: rand(0, 10), age: -made * 0.1,
                   ph: rand(0, TAU), flash: 0, shootT: rand(2, 6), vel: V(), chargeT: 0, small: true });
    made++;
  }
  while (made < count) {
    const n = Math.min(count - made, 2 + Math.floor(Math.random() * 4));
    const c = V();
    for (let tries = 0; tries < 40; tries++) {
      const a = rand(0, TAU), r = rand(20, 135);
      c.set(Math.cos(a) * r, rand(-18, 65), Math.sin(a) * r);
      if (c.distanceTo(ARENA_C) < ARENA_R - 15 && c.distanceTo(player.pos) > 55 && !solidAt(c, 12)) break;
    }
    for (let i = 0; i < n; i++) {
      const type = pickType(), k = KIND[type];
      const hp = k.hp + (type === 'brute' ? Math.floor(area / 5) : 0);
      const g = MAKERS[type](); g.position.copy(c).add({ x: rand(-9, 9), y: rand(-4, 4), z: rand(-9, 9) }); pushOut(g.position, k.r + 1.5);
      g.scale.setScalar(0.01); scene.add(g);
      enemies.push({ type, g, pos: g.position, home: g.position.clone(), hp, max: hp, state: 'idle', t: rand(0, 10), age: -i * 0.15 - made * 0.03,
                     ph: rand(0, TAU), flash: 0, shootT: rand(2, 6), vel: V(), chargeT: 0 });
      made++;
    }
  }
  spawned = true;
}
const bossBeam = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 32, 1, true),
  new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.5, 2.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
bossBeam.scale.set(7, 300, 7); bossBeam.visible = false; scene.add(bossBeam);
function bossHP() { return 40 + area * 20; }
function spawnBoss() {
  bossPhase = true;
  const k = KIND.boss, c = V();
  // appear in front of you, a good way off, somewhere not inside a rock
  for (let tries = 0; tries < 60; tries++) {
    const a = player.yaw + rand(-0.6, 0.6), r = rand(60, 80);
    c.set(player.pos.x - Math.sin(a) * r, clamp(player.pos.y + rand(5, 15), GROUND_Y + 14, 70), player.pos.z - Math.cos(a) * r);
    if (c.distanceTo(ARENA_C) > ARENA_R - 20) c.sub(ARENA_C).setLength(ARENA_R - 20).add(ARENA_C);
    if (!solidAt(c, k.r + 3)) break;
  }
  const g = makeBoss(); g.position.copy(c); g.position.y += 110; g.scale.setScalar(0.01); scene.add(g);
  const hp = bossHP();
  bossBeam.position.set(c.x, GROUND_Y + 150, c.z); bossBeam.visible = true; bossBeam.material.opacity = 1;
  boss = { type: 'boss', g, pos: g.position, home: g.position.clone(), hp, max: hp, state: 'boss', t: 0, age: 0, entry: 2.4, land: c.clone(),
           ph: rand(0, TAU), flash: 0, shootT: 3, ringT: 7, minionT: 10, vel: V(), chargeT: 0, orbit: rand(0, TAU) };
  enemies.push(boss);
  bannerShow('⚠ BOSS ALIEN! ⚠', 'The Alien Queen is here — blast her!');
  SFX.braam(); Music.setLevel(2); shake = Math.max(shake, 1);
  chargeT = 5;
  hud();
}
const FW_COLS = [[3, 0.4, 0.4], [0.4, 3, 0.6], [0.5, 1.2, 3.5], [3, 2.6, 0.4], [3, 0.4, 2.8], [0.4, 3, 3]];
function firework() {
  if (state !== 'play') return;
  const a = player.yaw + rand(-1.2, 1.2), r = rand(45, 90);
  const p = V().set(player.pos.x - Math.sin(a) * r, player.pos.y + rand(18, 45), player.pos.z - Math.cos(a) * r);
  const c = pick(FW_COLS), c2 = pick(FW_COLS);
  for (let i = 0; i < 110; i++) {
    const v = V().randomDirection().multiplyScalar(rand(14, 20)), cc = i % 3 ? c : c2;
    fire.add({ x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, drag: 1.6, lift: -5, life: rand(1.2, 2), c0: [cc[0] * 2, cc[1] * 2, cc[2] * 2], c1: [cc[0] * 0.3, cc[1] * 0.3, cc[2] * 0.3], s0: 1.3, s1: 0.3, a: 1 });
  }
  const l = flashLights.reduce((x, y) => x.intensity < y.intensity ? x : y); l.position.copy(p); l.intensity = 300; l.color.setRGB(c[0] / 3, c[1] / 3, c[2] / 3);
  SFX.firework(p);
}
function areaCleared() {
  const bonus = 1000 * area;
  score += bonus;
  const extraRocket = rockets < MAX_ROCKETS;
  if (extraRocket) rockets++;
  bannerShow('AREA CLEARED!', '+' + bonus + ' BONUS' + (extraRocket ? '   +1 🚀' : ''));
  for (let i = 0; i < 10; i++) setTimeout(firework, 150 + i * 260 + rand(0, 150));
  SFX.power();
  spawned = false; clearT = 3;
  hud();
}
function gameOver() {
  state = 'over'; overT = 0;
  if (score > best) { best = score; newBest = true; localStorage.setItem('saucerBestArena', best); }
  $('finalScore').textContent = 'Score: ' + score;
  $('finalWave').textContent = 'You reached area ' + area;
  $('newBest').classList.toggle('hidden', !newBest);
  $('againText').classList.add('hidden');
  show('over', true); playUI(false);
  lockRing.visible = false; aimDot.visible = false;
  SFX.over(); Music.setLevel(0);
  beamOn = false; SFX.beam(false); beamGroup.visible = beamTip.visible = beamMuzzle.visible = false; shieldBubble.visible = false;
}
function playerHit() {
  blast(player.pos, null, 2);
  throwDebris(player.pos, [M.darkMetal, saucer.children[0].material], 14);
  SFX.hurt(); SFX.big(); hurtFlash();
  shake = 1.6; lives--; hud();
  player.dead = 1.8; saucer.visible = false; lockRing.visible = false; aimDot.visible = false;
  shots.forEach(s => scene.remove(s.m)); shots = [];
  for (const e of enemies) if (e.state === 'charge') e.state = 'return';
}
function killEnemy(e, byRocket) {
  const k = KIND[e.type], mult = (e.state === 'charge' ? 2 : 1) * (buffs.double > 0 ? 2 : 1), pts = k.pts * mult;
  score += pts;
  if (e.type !== 'boss') dropPickup(e);
  if (!byRocket) chargeRocket();
  floatText(e.pos, (mult > 1 ? 'x' + mult + ' ' : '') + pts, mult > 1 ? '#ffef5a' : '#fff');
  if (e.type !== 'boss') hitStop = Math.max(hitStop, e.type === 'brute' ? 0.09 : 0.05);
  e.g.userData.mats.forEach(m => m.emissive && m.emissive.setRGB(0, 0, 0));
  if (e.type === 'boss') { bossDown(e); return; }
  const big = e.type === 'brute';
  blast(e.pos, e.type, (big ? 1.8 : 1) * (byRocket ? 0.5 : 1));
  throwDebris(e.pos, e.g.userData.mats, big ? 12 : 7);
  if (big) { SFX.big(e.pos); shake = Math.max(shake, 0.8); } else { SFX.boom(e.pos); shake = Math.max(shake, 0.35); }
  scene.remove(e.g);
  if (lock === e) lock = null;
  setTimeout(hud, 0);
}

// the boss goes out with a series of HUGE explosions, and takes her helpers with her
function bossDown(e) {
  const p = e.pos.clone();
  slowMo = 1.1; Music.setLevel(1);
  floatText(p, 'BOSS DEFEATED!', '#ff3df0');
  for (let i = 0; i < 6; i++) setTimeout(() => {
    const q = p.clone().add({ x: rand(-6, 6), y: rand(-5, 5), z: rand(-6, 6) });
    blast(q, 'boss', i === 5 ? 2 : 1.1); SFX.big(q); shake = Math.max(shake, 1.2);
  }, i * 180);
  throwDebris(p, e.g.userData.mats.concat([M.gold, M.darkMetal]), 26);
  for (let i = 0; i < 4; i++) { const q = p.clone().add({ x: rand(-8, 8), y: rand(-3, 4), z: rand(-8, 8) }); pushOut(q, 4); makePickup(randomPower(), q, true); }
  scene.remove(e.g);
  if (lock === e) lock = null;
  boss = null;
  for (const m of enemies) if (m !== e && m.hp > 0) { m.hp = 0; score += KIND[m.type].pts; blast(m.pos, m.type, 0.8); scene.remove(m.g); if (lock === m) lock = null; }
  shots.forEach(s => scene.remove(s.m)); shots = [];
  setTimeout(hud, 0);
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
  if (lock && lock.hp > 0 && enemies.includes(lock)) return lock;
  let best = null, bs = -1e9;
  for (const e of enemies) {
    if (e.hp <= 0) continue;
    const d = tmpR.copy(e.pos).sub(player.pos), dist = d.length();
    const s = d.normalize().dot(fwdV) * 2 - dist / 100;   // prefer aliens in front and close
    if (s > bs) { bs = s; best = e; }
  }
  return best;
}
const tmpR = V();
function launchRocket() {
  if (rockets <= 0 || state !== 'play' || paused || player.dead > 0) return;
  rockets--; hud();
  const g = makeRocket();
  g.position.copy(player.pos).add({ x: 0, y: 0.8, z: 0 }).addScaledVector(fwdV, 1.5); scene.add(g);
  rocketsLive.push({ g, v: fwdV.clone().multiplyScalar(18).add({ x: 0, y: 6, z: 0 }), t: 0, target: pickTarget() });
  SFX.launch();
}
function rocketBoom(p) {
  explode(p, [1, 0.6, 0.15], 2.4);
  explode(p, [1, 0.95, 0.4], 1.2);
  SFX.big(p); SFX.boom(p); shake = Math.max(shake, 1.5);
  floatText(p, 'KABOOM!', '#ff9a2e');
  const R = 12;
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
    const speed = r.mini ? Math.min(75, 30 + r.t * 90) : Math.min(85, 22 + r.t * 70);
    if (r.target && r.t > 0.15) {
      const want = rdir.copy(r.target.pos).sub(r.g.position).normalize().multiplyScalar(speed);
      r.v.lerp(want, Math.min(1, dt * (r.mini ? 4 + r.t * 6 : 5)));
    }
    r.v.setLength(speed);
    r.g.position.addScaledVector(r.v, dt);
    rdir.copy(r.v).normalize();
    r.g.quaternion.setFromUnitVectors(UP, rdir);
    r.g.userData.flame.scale.set(1.2 + Math.random() * 0.4, 2.2 + Math.random() * 1.2, 1);
    const p = r.g.position, bx = p.x - rdir.x * 2.2, by = p.y - rdir.y * 2.2, bz = p.z - rdir.z * 2.2;
    for (let k = 0; k < (r.mini ? 1 : 3); k++) {
      fire.add({ x: bx, y: by, z: bz, vx: rand(-2, 2) - rdir.x * 6, vy: rand(-2, 2) - rdir.y * 6, vz: rand(-2, 2) - rdir.z * 6, drag: 4, life: rand(0.15, 0.35),
        c0: [5, 3, 1], c1: [1.2, 0.2, 0.05], s0: rand(0.8, 1.4), s1: 0.3, a: 1 });
    }
    smoke.add({ x: bx, y: by, z: bz, vx: rand(-1, 1), vy: rand(-1, 1), vz: rand(-1, 1), drag: 1.5, lift: 0.5, life: rand(1, 1.6),
      c0: [0.55, 0.52, 0.55], c1: [0.12, 0.11, 0.14], s0: 0.8, s1: rand(3, 4.5), a: 0.45, fadeIn: true });
    const hit = r.target && p.distanceTo(r.target.pos) < KIND[r.target.type].r + 1.2;
    if (hit || r.t > 5 || p.y < GROUND_Y + 1 || solidAt(p)) {
      if (r.mini) miniBoom(p.clone()); else rocketBoom(p.clone());
      scene.remove(r.g); rocketsLive.splice(i, 1);
    }
  }
}

// ============================================================
//  WEAPONS + POWER-UPS ⚡🛡️💥
//  Glowing holograms float around each area and aliens sometimes drop them.
//  Fly into one to grab it!
// ============================================================
const POWERS = {
  // weapons (replace your lasers for a while)
  shotgun:   { kind: 'weapon', name: 'PLASMA SHOTGUN', emoji: '💥', col: [1, 0.45, 0.1], time: 18, w: 10, tip: 'Huge spray of fire bolts!' },
  lightning: { kind: 'weapon', name: 'LIGHTNING GUN', emoji: '⚡', col: [0.45, 0.7, 1], time: 18, w: 10, tip: 'Zaps jump from alien to alien!' },
  beam:      { kind: 'weapon', name: 'MEGA BEAM', emoji: '🔆', col: [1, 0.25, 0.85], time: 14, w: 8, tip: 'Hold fire to burn through everything!' },
  swarm:     { kind: 'weapon', name: 'SWARM MISSILES', emoji: '🎯', col: [1, 0.85, 0.2], time: 18, w: 8, tip: 'Heat-seeking missiles find their own targets!' },
  // power-ups that last a few seconds
  shield:    { kind: 'timed', name: 'SHIELD', emoji: '🛡️', col: [0.3, 0.9, 1], time: 14, w: 10, tip: 'Nothing can hurt you!' },
  rapid:     { kind: 'timed', name: 'RAPID FIRE', emoji: '🔥', col: [1, 0.35, 0.15], time: 14, w: 10, tip: 'Shoot twice as fast!' },
  speed:     { kind: 'timed', name: 'SPEED BOOST', emoji: '💨', col: [0.4, 1, 0.6], time: 14, w: 7, tip: 'Zoom zoom!' },
  slow:      { kind: 'timed', name: 'TIME SLOW', emoji: '⏳', col: [0.6, 0.5, 1], time: 9, w: 6, tip: 'Aliens move in slow motion!' },
  double:    { kind: 'timed', name: 'DOUBLE POINTS', emoji: '💰', col: [1, 0.9, 0.3], time: 18, w: 7, tip: 'Every alien is worth x2!' },
  // instant
  nova:      { kind: 'instant', name: 'NOVA BLAST', emoji: '☢️', col: [1, 0.95, 0.5], w: 6, tip: 'KA-BOOOOM!' },
  life:      { kind: 'instant', name: 'EXTRA LIFE', emoji: '❤️', col: [1, 0.25, 0.35], w: 3, tip: '+1 saucer!' },
  rocket:    { kind: 'instant', name: '+1 ROCKET', emoji: '🚀', col: [1, 0.55, 0.25], w: 6, tip: 'Rocket loaded!' },
};
let weapon = null, weaponT = 0, beamOn = false;
const buffs = { shield: 0, rapid: 0, speed: 0, slow: 0, double: 0 };
let pickups = [], zaps = [], novas = [];

function randomPower() {
  let tot = 0; for (const k in POWERS) tot += POWERS[k].w;
  let r = Math.random() * tot;
  for (const k in POWERS) { r -= POWERS[k].w; if (r <= 0) return k; }
  return 'shield';
}
const emojiTexCache = {};
function emojiTex(ch) {
  if (emojiTexCache[ch]) return emojiTexCache[ch];
  return (emojiTexCache[ch] = canvasTex(128, 128, g => {
    g.font = '92px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 64, 70);
  }));
}
const pkCore = new THREE.OctahedronGeometry(1, 0);
const pkShell = new THREE.IcosahedronGeometry(2.3, 1);
const pkRing = new THREE.TorusGeometry(2.7, 0.1, 8, 48);
const pkPillar = new THREE.CylinderGeometry(0.35, 0.35, 1, 8, 1, true); pkPillar.translate(0, -0.5, 0);
const pkMats = {};
function pickupMats(id) {
  if (pkMats[id]) return pkMats[id];
  const [r, g, b] = POWERS[id].col, add = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false };
  return (pkMats[id] = {
    core: new THREE.MeshBasicMaterial({ color: new THREE.Color(r * 4, g * 4, b * 4) }),
    shell: new THREE.MeshBasicMaterial({ color: new THREE.Color(r * 1.6, g * 1.6, b * 1.6), wireframe: true, opacity: 0.55, ...add }),
    ring: new THREE.MeshBasicMaterial({ color: new THREE.Color(r * 3, g * 3, b * 3), opacity: 0.9, ...add }),
    pillar: new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), opacity: 0.18, side: THREE.DoubleSide, ...add }),
    glow: new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(r * 2, g * 2, b * 2), ...add }),
    icon: new THREE.SpriteMaterial({ map: emojiTex(POWERS[id].emoji), transparent: true, depthWrite: false }),
  });
}
function makePickup(id, pos, dropped) {
  const m = pickupMats(id), g = new THREE.Group();
  const core = new THREE.Mesh(pkCore, m.core); core.scale.set(0.7, 1.1, 0.7); g.add(core);
  const shell = new THREE.Mesh(pkShell, m.shell); g.add(shell);
  const ring = new THREE.Mesh(pkRing, m.ring); g.add(ring);
  const ring2 = new THREE.Mesh(pkRing, m.ring); ring2.scale.setScalar(0.8); g.add(ring2);
  const glow = new THREE.Sprite(m.glow); glow.scale.setScalar(9); g.add(glow);
  const icon = new THREE.Sprite(m.icon); icon.scale.setScalar(3.2); icon.position.y = 4.2; icon.renderOrder = 5; g.add(icon);
  const pillar = new THREE.Mesh(pkPillar, m.pillar); pillar.scale.y = 60; g.add(pillar);
  g.position.copy(pos); g.scale.setScalar(0.01); scene.add(g);
  pickups.push({ id, g, pos: g.position, t: 0, life: dropped ? 22 : 1e9, parts: { core, shell, ring, ring2, glow, icon }, vel: V() });
}
function spawnPickups() {
  pickups.forEach(p => scene.remove(p.g)); pickups = [];
  const n = Math.min(7, 3 + Math.floor(area / 2));
  for (let i = 0; i < n; i++) {
    const a = rand(0, TAU), r = rand(25, ARENA_R * 0.8);
    const p = V().set(ARENA_C.x + Math.cos(a) * r, GROUND_Y + rand(12, 45), ARENA_C.z + Math.sin(a) * r);
    pushOut(p, 4);
    makePickup(randomPower(), p, false);
  }
}
function dropPickup(e) {
  const chance = e.type === 'brute' ? 0.35 : e.type === 'squid' ? 0.16 : 0.12;
  if (Math.random() < chance) makePickup(randomPower(), e.pos.clone(), true);
}
function toast(text, sub, col) {
  const el = $('toast');
  el.querySelector('.t1').textContent = text; el.querySelector('.t2').textContent = sub || '';
  el.style.setProperty('--c', col);
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
}
const cssCol = c => `rgb(${Math.min(255, c[0] * 255 | 0)},${Math.min(255, c[1] * 255 | 0)},${Math.min(255, c[2] * 255 | 0)})`;
function collect(pk) {
  const P = POWERS[pk.id], c = P.col;
  scene.remove(pk.g);
  // burst of light where you grabbed it
  const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(c[0] * 3, c[1] * 3, c[2] * 3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  r.position.copy(player.pos); r.lookAt(camera.position); scene.add(r); rings.push({ m: r, t: 0, life: 0.6, max: 14 });
  for (let i = 0; i < 40; i++) {
    const v = V().randomDirection().multiplyScalar(rand(6, 18));
    fire.add({ x: pk.pos.x, y: pk.pos.y, z: pk.pos.z, vx: v.x, vy: v.y, vz: v.z, drag: 2.5, life: rand(0.4, 0.8), c0: [c[0] * 5, c[1] * 5, c[2] * 5], c1: [1, 1, 1], s0: 0.8, s1: 0.1, a: 1 });
  }
  SFX.pickup();
  toast(P.emoji + ' ' + P.name + '!', P.tip, cssCol(c));
  givePower(pk.id);
}
function givePower(id) {
  const P = POWERS[id];
  if (P.kind === 'weapon') {
    const same = weapon === id;
    if (!same) player.cool = 0;
    weapon = id; weaponT = same ? Math.min(P.time * 2, weaponT + P.time) : P.time;
    SFX.power();
  } else if (P.kind === 'timed') {
    buffs[id] = Math.min(P.time * 2, buffs[id] + P.time);
    if (id === 'shield') SFX.shield();
    else if (id === 'slow') SFX.slowmo();
    else SFX.power();
  } else if (id === 'nova') novaBlast(player.pos.clone());
  else if (id === 'life') { if (lives < 6) lives++; else score += 1000; SFX.power(); }
  else if (id === 'rocket') { if (rockets < MAX_ROCKETS) { rockets++; everUnlocked = true; } else score += 500; SFX.power(); }
  hud();
}
function resetPowers() {
  weapon = null; weaponT = 0; beamOn = false; SFX.beam(false);
  for (const k in buffs) buffs[k] = 0;
  pickups.forEach(p => scene.remove(p.g)); pickups = [];
  zaps.forEach(z => scene.remove(z.m)); zaps = [];
  novas.forEach(n => scene.remove(n.m)); novas = [];
  beamGroup.visible = false; shieldBubble.visible = false;
}

// ---------- the mega beam ----------
const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 16, 1, true); beamGeo.translate(0, 0.5, 0);
const beamGroup = new THREE.Group(); beamGroup.visible = false; scene.add(beamGroup);
const beamOuter = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.5, 2.4), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
const beamCore = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 3.5, 5), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
const beamTip = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(4, 1, 3.4), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
const beamMuzzle = new THREE.Sprite(beamTip.material);
beamGroup.add(beamOuter, beamCore); scene.add(beamTip, beamMuzzle); beamTip.visible = beamMuzzle.visible = false;
const _bd = V(), _bp = V(), _bq = V();
function updateBeam(dt) {
  const on = beamOn && weapon === 'beam' && player.dead <= 0;
  SFX.beam(on);
  beamGroup.visible = beamTip.visible = beamMuzzle.visible = on;
  if (!on) return;
  const from = _bp.copy(player.pos).addScaledVector(fwdV, 2); from.y += 0.2;
  const dir = lock ? _bd.copy(lock.pos).sub(from).normalize() : _bd.copy(fwdV);
  let len = 180;
  for (let s = 2; s < 180; s += 2) if (solidAt(_bq.copy(from).addScaledVector(dir, s))) { len = s; break; }
  const end = _bq.copy(from).addScaledVector(dir, len);
  beamGroup.position.copy(from); beamGroup.quaternion.setFromUnitVectors(UP, dir);
  const wob = 1 + Math.sin(time * 60) * 0.15 + Math.random() * 0.1;
  beamOuter.scale.set(0.9 * wob, len, 0.9 * wob); beamCore.scale.set(0.3 * wob, len, 0.3 * wob);
  beamTip.position.copy(end); beamTip.scale.setScalar(7 + Math.random() * 3);
  beamMuzzle.position.copy(from); beamMuzzle.scale.setScalar(5 + Math.random() * 2);
  // sparkles along the beam + a fountain where it hits
  for (let k = 0; k < 4; k++) {
    const q = Math.random() * len;
    fire.add({ x: from.x + dir.x * q, y: from.y + dir.y * q, z: from.z + dir.z * q, vx: rand(-3, 3), vy: rand(-3, 3), vz: rand(-3, 3), drag: 3, life: 0.3, c0: [4, 1, 3.5], c1: [0.6, 0.1, 0.6], s0: 0.9, s1: 0.1, a: 1 });
  }
  for (let k = 0; k < 3; k++) { const v = V().randomDirection().multiplyScalar(rand(5, 14));
    fire.add({ x: end.x, y: end.y, z: end.z, vx: v.x, vy: v.y, vz: v.z, drag: 3, life: 0.35, c0: [5, 2, 4], c1: [1, 0.3, 0.1], s0: 1, s1: 0.1, a: 1 }); }
  // burn everything along it
  for (const e of enemies) {
    if (e.hp <= 0 || e.age < 0.3) continue;
    const t = clamp(tmp2.copy(e.pos).sub(from).dot(dir), 0, len);
    const dd = tmp2.copy(from).addScaledVector(dir, t).distanceTo(e.pos);
    if (dd > KIND[e.type].r * 0.85 + 1.2) continue;
    e.beamAcc = (e.beamAcc || 0) + dt * (buffs.rapid > 0 ? 16 : 11);
    e.flash = 0.05;
    if (Math.random() < dt * 20) sparks(e.pos, [1, 0.3, 0.9]);
    while (e.beamAcc >= 1 && e.hp > 0) {
      e.beamAcc -= 1; e.hp--;
      e.hitT = 0.2; e.knock = (e.knock || V()).copy(dir).setLength(e.type === 'boss' ? 0.5 : 4);
      if (e.hp <= 0) killEnemy(e); else if (Math.random() < 0.3) SFX.hit(e.pos);
    }
  }
  shake = Math.max(shake, 0.12);
}

// ---------- lightning ----------
const zapMat = new THREE.LineBasicMaterial({ color: new THREE.Color(2.5, 3.5, 6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
function zapLine(a, b) {
  const pts = [], n = Math.max(4, Math.round(a.distanceTo(b) / 2.5));
  for (let i = 0; i <= n; i++) {
    const p = a.clone().lerp(b, i / n);
    if (i > 0 && i < n) p.add(V().randomDirection().multiplyScalar(rand(0.4, 1.6)));
    pts.push(p);
    if (i % 2 === 0) fire.add({ x: p.x, y: p.y, z: p.z, vx: rand(-2, 2), vy: rand(-2, 2), vz: rand(-2, 2), drag: 3, life: rand(0.15, 0.3), c0: [2.5, 3.5, 7], c1: [0.4, 0.6, 2], s0: 1.5, s1: 0.2, a: 1 });
  }
  for (let k = 0; k < 2; k++) {
    const m = new THREE.Line(new THREE.BufferGeometry().setFromPoints(k ? pts.map(p => p.clone().add(V().randomDirection().multiplyScalar(0.35))) : pts), zapMat);
    scene.add(m); zaps.push({ m, t: 0 });
  }
}
function fireLightning(from) {
  const hit = [];
  let cur = lock && lock.hp > 0 ? lock : null;
  if (!cur) {   // nearest alien roughly in front
    let bs = 1e9;
    for (const e of enemies) {
      if (e.hp <= 0 || e.age < 0.6) continue;
      const d = tmp2.copy(e.pos).sub(from), dist = d.length();
      if (dist > 75 || d.normalize().dot(fwdV) < 0.75) continue;
      if (dist < bs && clearView(from, e.pos)) { bs = dist; cur = e; }
    }
  }
  if (!cur) { zapLine(from, from.clone().addScaledVector(fwdV, 35)); return; }
  let prev = from.clone();
  while (cur && hit.length < 5) {
    hit.push(cur); zapLine(prev, cur.pos.clone()); prev = cur.pos.clone();
    let next = null, bs = 32;
    for (const e of enemies) {
      if (e.hp <= 0 || hit.includes(e)) continue;
      const d = e.pos.distanceTo(prev); if (d < bs) { bs = d; next = e; }
    }
    cur = next;
  }
  for (const e of hit) {
    e.hp -= 2; e.flash = 0.12; e.hitT = 0.35; e.knock = (e.knock || V()).copy(e.pos).sub(from).setLength(e.type === 'boss' ? 1 : 7);
    sparks(e.pos, [0.5, 0.7, 1]);
    if (e.hp <= 0) killEnemy(e); else SFX.hit(e.pos);
  }
  enemies = enemies.filter(e => e.hp > 0);
}

// ---------- swarm missiles ----------
function fireSwarm(from) {
  const targets = enemies.filter(e => e.hp > 0 && e.age > 0.6)
    .map(e => ({ e, s: tmp2.copy(e.pos).sub(player.pos).normalize().dot(fwdV) * 2 - e.pos.distanceTo(player.pos) / 80 }))
    .sort((a, b) => b.s - a.s).map(o => o.e);
  for (let i = 0; i < 4; i++) {
    const g = makeRocket(); g.scale.setScalar(0.5);
    const side = (i - 1.5) * 0.9;
    g.position.copy(from).addScaledVector(rightV, side); scene.add(g);
    const v = fwdV.clone().multiplyScalar(30).addScaledVector(rightV, side * 8).add({ x: 0, y: rand(4, 10), z: 0 });
    rocketsLive.push({ g, v, t: 0, target: targets.length ? targets[i % targets.length] : null, mini: true });
  }
  SFX.swarm();
}
function miniBoom(p) {
  explode(p, [1, 0.8, 0.2], 0.8);
  SFX.boom(p); shake = Math.max(shake, 0.4);
  for (const e of enemies) {
    if (e.hp > 0 && e.pos.distanceTo(p) < 5 + KIND[e.type].r) {
      e.hp -= 2; e.flash = 0.12; e.hitT = 0.3; e.knock = (e.knock || V()).copy(e.pos).sub(p).setLength(e.type === 'boss' ? 1 : 8);
      if (e.hp <= 0) killEnemy(e);
    }
  }
  enemies = enemies.filter(e => e.hp > 0);
}

// ---------- nova blast ----------
const novaGeo = new THREE.SphereGeometry(1, 48, 24);
function novaBlast(p) {
  const m = new THREE.Mesh(novaGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.6, 1.2), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.position.copy(p); scene.add(m);
  novas.push({ m, p, t: 0, hit: new Set() });
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.5, 1), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    r.position.copy(p); r.rotation.set(i === 0 ? -Math.PI / 2 : rand(0, 3), rand(0, 3), 0); scene.add(r); rings.push({ m: r, t: 0, life: 1, max: 95 });
  }
  explode(p, [1, 0.9, 0.5], 2.5);
  SFX.nova(); shake = Math.max(shake, 2); hitStop = 0.08;
  shots.forEach(s => { sparks(s.m.position, [1, 0.9, 0.5]); scene.remove(s.m); }); shots = [];
}
function updateNovas(dt) {
  for (let i = novas.length - 1; i >= 0; i--) {
    const n = novas[i]; n.t += dt;
    const R = 4 + n.t * 140;
    n.m.scale.setScalar(R); n.m.material.opacity = Math.max(0, 0.5 * (1 - n.t / 0.7));
    for (const e of enemies) {
      if (e.hp <= 0 || n.hit.has(e) || e.pos.distanceTo(n.p) > R) continue;
      n.hit.add(e);
      e.hp -= e.type === 'boss' ? 12 : 8; e.flash = 0.15; e.hitT = 0.4;
      e.knock = (e.knock || V()).copy(e.pos).sub(n.p).setLength(e.type === 'boss' ? 2 : 25);
      if (e.hp <= 0) killEnemy(e);
    }
    if (n.t > 0.7) { scene.remove(n.m); n.m.material.dispose(); novas.splice(i, 1); }
  }
  enemies = enemies.filter(e => e.hp > 0);
}

// ---------- shield bubble ----------
const shieldBubble = new THREE.Mesh(new THREE.SphereGeometry(3.4, 40, 24), new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uFade: { value: 1 } },
  vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP;
    void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vP = position; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp; }`,
  fragmentShader: `uniform float uTime; uniform float uFade; varying vec3 vN; varying vec3 vV; varying vec3 vP;
    void main(){
      float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
      vec3 p = vP * 2.2; float hexes = abs(sin(p.x + uTime) * sin(p.y * 1.15 - uTime * 0.7) * sin(p.z + uTime * 0.5));
      float lines = smoothstep(0.08, 0.0, hexes) * 0.6;
      float sweep = smoothstep(0.15, 0.0, abs(fract(vP.y * 0.15 - uTime * 0.6) - 0.5));
      float a = (f * 0.75 + lines * (0.15 + f * 0.6) + sweep * 0.12) * uFade;
      gl_FragColor = vec4(vec3(0.35, 1.3, 2.2) * a, a);
    }`,
  transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
}));
shieldBubble.visible = false; scene.add(shieldBubble);

// ---------- each frame ----------
function updatePowers(dt) {
  // timers
  if (weapon) { weaponT -= dt; if (weaponT <= 0) { weapon = null; SFX.powerdown(); toast('LASERS', 'Power weapon used up — find another!', '#9ff3ff'); } }
  for (const k in buffs) if (buffs[k] > 0) { buffs[k] -= dt; if (buffs[k] <= 0) { buffs[k] = 0; SFX.powerdown(); } }
  updateBeam(dt);
  updateNovas(dt);
  for (let i = zaps.length - 1; i >= 0; i--) { const z = zaps[i]; z.t += dt; if (z.t > 0.12) { scene.remove(z.m); z.m.geometry.dispose(); zaps.splice(i, 1); } }
  // shield
  shieldBubble.visible = buffs.shield > 0 && player.dead <= 0;
  if (shieldBubble.visible) {
    shieldBubble.position.copy(player.pos);
    shieldBubble.material.uniforms.uTime.value = time;
    shieldBubble.material.uniforms.uFade.value = buffs.shield < 2.5 ? (Math.floor(time * 8) % 2 ? 0.25 : 1) : 1;
    shieldBubble.scale.setScalar(1 + Math.sin(time * 5) * 0.03);
  }
  // speed boost: blue-green speed streaks
  if (buffs.speed > 0 && player.dead <= 0 && player.vel.length() > 8) for (let k = 0; k < 3; k++) {
    fire.add({ x: player.pos.x + rand(-1.5, 1.5), y: player.pos.y + rand(-0.5, 0.5), z: player.pos.z + rand(-1.5, 1.5), vx: -player.vel.x * 0.6, vy: -player.vel.y * 0.6, vz: -player.vel.z * 0.6, drag: 1, life: 0.4, c0: [0.8, 4, 2], c1: [0.1, 0.5, 0.3], s0: 0.9, s1: 0.1, a: 0.8 });
  }
  // slow motion makes the whole picture go a bit blue
  const sl = filmPass.uniforms.uSlow; sl.value += ((buffs.slow > 0 ? 1 : 0) - sl.value) * Math.min(1, dt * 4);
  // pickups: spin, bob, get pulled in when you're close
  for (let i = pickups.length - 1; i >= 0; i--) {
    const pk = pickups[i]; pk.t += dt; pk.life -= dt;
    const s = clamp(pk.t / 0.5, 0.01, 1) * (pk.life < 4 && Math.floor(time * 6) % 2 ? 0.6 : 1);
    pk.g.scale.setScalar(s);
    const P = pk.parts;
    P.core.rotation.y += dt * 2.5; P.shell.rotation.y -= dt * 0.6; P.shell.rotation.x += dt * 0.3;
    P.ring.rotation.set(Math.PI / 2 + Math.sin(pk.t * 1.3) * 0.5, pk.t * 1.5, 0);
    P.ring2.rotation.set(pk.t * 2, Math.PI / 3, pk.t);
    P.glow.scale.setScalar(8 + Math.sin(pk.t * 5) * 1.5);
    P.icon.position.y = 4.2 + Math.sin(pk.t * 2.2) * 0.4;
    pk.g.position.y += Math.sin(pk.t * 1.7) * dt * 1.2;
    if (pk.life <= 0) { scene.remove(pk.g); pickups.splice(i, 1); continue; }
    if (state !== 'play' || player.dead > 0) continue;
    const d = pk.pos.distanceTo(player.pos);
    if (d < 24) { pk.vel.add(tmp2.copy(player.pos).sub(pk.pos).setLength(dt * (140 / Math.max(3, d)) * 10)); pk.vel.multiplyScalar(Math.exp(-dt * 3)); pk.pos.addScaledVector(pk.vel, dt); }
    if (d < 4.2) { pickups.splice(i, 1); collect(pk); }
  }
}

// fire whatever weapon you've got
function fireWeapon() {
  const rate = buffs.rapid > 0 ? 0.45 : 1;
  const from = tmp.copy(player.pos).addScaledVector(fwdV, 2); from.y += 0.3;
  const dir = lock ? tmpD.copy(lock.pos).sub(from).normalize() : tmpD.copy(fwdV);
  if (weapon === 'shotgun') {
    player.cool = 0.36 * rate;
    for (let i = 0; i < 9; i++) {
      const d = dir.clone().add(V().randomDirection().multiplyScalar(rand(0.03, 0.13))).normalize();
      fireBolt(from.clone().addScaledVector(rightV, rand(-0.6, 0.6)), d, { mat: pelletMat, glow: pelletGlow, spd: rand(120, 140), life: 0.6, scale: 0.8 });
    }
    SFX.shotgun(); shake = Math.max(shake, 0.25);
    fire.add({ x: from.x, y: from.y, z: from.z, vx: player.vel.x, vy: player.vel.y, vz: player.vel.z, drag: 0, life: 0.1, c0: [8, 4, 1], c1: [2, 0.5, 0.1], s0: 4.5, s1: 1, a: 1 });
    return;
  }
  if (weapon === 'lightning') {
    player.cool = 0.3 * rate;
    fireLightning(from.clone()); SFX.lightning();
    fire.add({ x: from.x, y: from.y, z: from.z, vx: player.vel.x, vy: player.vel.y, vz: player.vel.z, drag: 0, life: 0.1, c0: [3, 4, 8], c1: [0.5, 0.8, 2], s0: 3.5, s1: 1, a: 1 });
    return;
  }
  if (weapon === 'swarm') {
    player.cool = 0.95 * rate;
    fireSwarm(from.clone());
    return;
  }
  player.cool = 0.16 * rate;
  const g = gunLevel();
  if (g === 1) fireBolt(from, dir);
  else if (g === 2) { for (const s of [-1, 1]) fireBolt(from.clone().addScaledVector(rightV, s * 0.9), dir); }
  else { fireBolt(from, dir); for (const s of [-1, 1]) fireBolt(from.clone().addScaledVector(rightV, s * 0.9), dir.clone().applyAxisAngle(UP, s * 0.05)); }
  SFX.shoot();
  fire.add({ x: from.x, y: from.y, z: from.z, vx: player.vel.x, vy: player.vel.y, vz: player.vel.z, drag: 0, life: 0.07, c0: [3, 6, 8], c1: [0.6, 1.5, 2], s0: 2.6, s1: 0.8, a: 1 });
}

// ============================================================
//  INPUT: keyboard, mouse, touch joystick + buttons
// ============================================================
const keys = {};
let mouseFire = false, upHeld = false, downHeld = false;
const stick = { id: null, x: 0, y: 0 };
addEventListener('keydown', e => {
  keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'PageUp', 'PageDown'].includes(e.code)) e.preventDefault();
  audio();
  if (e.code === 'KeyM') toggleMute();
  if (e.code === 'KeyR' && !e.repeat) launchRocket();
  if ((e.code === 'KeyP' || e.code === 'Escape') && state === 'play') setPaused(!paused);
  if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
    if (state === 'title' || (state === 'over' && overT > 1.2)) start();
    else if (paused) setPaused(false);
  }
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouseFire = false; if (state === 'play') setPaused(true); });
document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') setPaused(true); });

$('rocketBtn').addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); audio(); launchRocket(); });
$('muteBtn').addEventListener('pointerdown', e => { e.stopPropagation(); audio(); toggleMute(); });
$('pauseBtn').addEventListener('pointerdown', e => { e.stopPropagation(); if (state === 'play') setPaused(!paused); });
for (const id of ['title', 'over']) $(id).addEventListener('pointerdown', e => {
  if (e.target.closest('a')) return;
  e.preventDefault();
  if (state === 'title' || (state === 'over' && overT > 1.2)) start();
});
$('paused').addEventListener('pointerdown', e => { e.preventDefault(); setPaused(false); });
renderer.domElement.addEventListener('pointerdown', e => {
  e.preventDefault(); audio();
  if (e.pointerType === 'mouse' && state === 'play') mouseFire = true;
});
addEventListener('pointerup', e => { if (e.pointerType === 'mouse') mouseFire = false; });
addEventListener('contextmenu', e => e.preventDefault());

// touch joystick
const stickEl = $('stick'), knob = $('knob');
function moveStick(e) {
  const r = stickEl.getBoundingClientRect(), R = r.width / 2;
  let dx = (e.clientX - (r.left + R)) / R, dy = (e.clientY - (r.top + R)) / R;
  const d = Math.hypot(dx, dy); if (d > 1) { dx /= d; dy /= d; }
  stick.x = dx; stick.y = dy;
  knob.style.transform = `translate(${dx * R * 0.6}px, ${dy * R * 0.6}px)`;
}
stickEl.addEventListener('pointerdown', e => {
  e.preventDefault(); e.stopPropagation(); audio();
  stick.id = e.pointerId; moveStick(e);
  try { stickEl.setPointerCapture(e.pointerId); } catch (_) {}
});
stickEl.addEventListener('pointermove', e => { if (stick.id === e.pointerId) moveStick(e); });
const endStick = e => { if (stick.id === e.pointerId) { stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; } };
stickEl.addEventListener('pointerup', endStick); stickEl.addEventListener('pointercancel', endStick);
for (const [id, set] of [['upBtn', v => upHeld = v], ['downBtn', v => downHeld = v]]) {
  const el = $(id);
  el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); audio(); set(true); try { el.setPointerCapture(e.pointerId); } catch (_) {} });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(ev, () => set(false));
}

function readInput() {
  const dz = v => Math.abs(v) < 0.15 ? 0 : v;
  let fwd = (keys.ArrowUp || keys.KeyW ? 1 : 0) - (keys.ArrowDown || keys.KeyS ? 1 : 0) - dz(stick.y);
  let turn = (keys.ArrowLeft || keys.KeyA ? 1 : 0) - (keys.ArrowRight || keys.KeyD ? 1 : 0) - dz(stick.x);
  let lift = (keys.KeyE || keys.PageUp || upHeld ? 1 : 0) - (keys.KeyQ || keys.PageDown || downHeld ? 1 : 0);
  return { fwd: clamp(fwd, -1, 1), turn: clamp(turn, -1, 1), lift, fire: keys.Space || keys.KeyJ || keys.KeyK || mouseFire };
}

// ============================================================
//  UPDATE
// ============================================================
const tmp = V(), tmp2 = V(), tmpD = V(), UP = new THREE.Vector3(0, 1, 0);

function fireBolt(from, dir, o = {}) {
  const m = new THREE.Mesh(boltGeo, o.mat || boltMat);
  m.quaternion.setFromUnitVectors(UP, dir);
  const gl = new THREE.Sprite(o.glow || boltGlowMat); gl.scale.set(1.4, 1.4, 1); m.add(gl);
  if (o.scale) m.scale.setScalar(o.scale);
  m.position.copy(from); scene.add(m);
  bullets.push({ m, v: dir.clone().multiplyScalar(o.spd || 150), prev: from.clone(), t: 0, life: o.life || 1.3, dmg: o.dmg || 1 });
}

// is there a rock in the way between a and b?
const _los = V();
function clearView(a, b) {
  for (let k = 1; k < 10; k++) if (solidAt(_los.copy(a).lerp(b, k / 10))) return false;
  return true;
}
function findLock() {
  let best = null, bs = -1e9;
  for (const e of enemies) {
    if (e.hp <= 0 || e.age < 0.6) continue;
    const dx = e.pos.x - player.pos.x, dy = e.pos.y - player.pos.y, dzz = e.pos.z - player.pos.z;
    const h = Math.hypot(dx, dzz), dist = Math.hypot(h, dy);
    if (dist > 140 || h < 0.5) continue;
    const cosH = (dx * fwdV.x + dzz * fwdV.z) / h;
    if (cosH < (dist < 25 ? 0.9 : 0.966)) continue;          // within about 15° of straight ahead
    if (Math.abs(Math.atan2(dy, h)) > 0.95) continue;           // not too far above/below
    const s = cosH * 4 - dist / 140;
    if (s > bs && clearView(player.pos, e.pos)) { bs = s; best = e; }
  }
  return best;
}

function updateDust() {
  const p = [player.pos.x, player.pos.y, player.pos.z];
  for (let i = 0; i < DUST; i++) for (let k = 0; k < 3; k++) {
    const b = dustBase[i * 3 + k];
    dustPos[i * 3 + k] = p[k] + ((((b - p[k]) % DUSTBOX) + DUSTBOX) % DUSTBOX) - DUSTBOX / 2;
  }
  dustGeo.attributes.position.needsUpdate = true;
}

// shooting stars, and now and then a burning meteor that crashes in the distance
const meteors = [];
let meteorT = 2;
function updateSkyFx(dt) {
  meteorT -= dt;
  if (meteorT <= 0) {
    meteorT = rand(1.5, 4.5);
    const crash = Math.random() < 0.3, a = rand(0, TAU), d = crash ? rand(260, 380) : rand(500, 800);
    const start = V().set(player.pos.x + Math.cos(a) * d, player.pos.y + (crash ? 260 : rand(250, 420)), player.pos.z + Math.sin(a) * d);
    const dir = V().set(-Math.sin(a) + rand(-0.6, 0.6), crash ? -1.1 : rand(-0.45, -0.15), Math.cos(a) + rand(-0.6, 0.6)).normalize();
    meteors.push({ p: start, v: dir.multiplyScalar(crash ? 160 : rand(300, 450)), life: crash ? 4 : rand(0.8, 1.4), crash, big: crash ? 1 : rand(0.4, 0.8) });
  }
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i]; m.life -= dt; m.p.addScaledVector(m.v, dt);
    const n = Math.ceil(dt * 90);
    for (let k = 0; k < n; k++) {
      const q = m.p.clone().addScaledVector(m.v, -dt * k / n);
      fire.add({ x: q.x, y: q.y, z: q.z, vx: rand(-2, 2), vy: rand(-2, 2), vz: rand(-2, 2), drag: 1, life: m.crash ? 1.2 : 0.5,
        c0: m.crash ? [5, 2.2, 0.6] : [4, 4, 5], c1: [0.4, 0.1, 0.05], s0: 30 * m.big, s1: 4, a: 0.9 });
    }
    if (m.crash && Math.random() < dt * 30) smoke.add({ x: m.p.x, y: m.p.y, z: m.p.z, vx: 0, vy: 0, vz: 0, drag: 1, lift: 0.5, life: 3, c0: [0.2, 0.17, 0.16], c1: [0.08, 0.08, 0.09], s0: 8, s1: 30, a: 0.35, fadeIn: true });
    const groundY = GROUND_Y + terrainH(m.p.x, m.p.z);
    if (m.crash && m.p.y <= groundY) {
      m.p.y = groundY;
      explode(m.p, [1, 0.5, 0.15], 4);
      const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2, 0.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      r.position.copy(m.p); r.position.y += 1; r.rotation.x = -Math.PI / 2; scene.add(r); rings.push({ m: r, t: 0, life: 1.4, max: 90 });
      for (let k = 0; k < 40; k++) smoke.add({ x: m.p.x + rand(-6, 6), y: m.p.y + rand(0, 6), z: m.p.z + rand(-6, 6), vx: rand(-12, 12), vy: rand(4, 18), vz: rand(-12, 12), drag: 0.9, lift: 1.2, life: rand(3, 5), c0: [0.3, 0.24, 0.2], c1: [0.1, 0.09, 0.09], s0: 10, s1: 40, a: 0.5, fadeIn: true });
      const dist = m.p.distanceTo(player.pos);
      shake = Math.max(shake, clamp(1.6 - dist / 300, 0.2, 1.2));
      setTimeout(() => SFX.distant(clamp(300 / dist, 0.3, 1)), dist * 2);
      m.life = 0;
    }
    if (m.life <= 0) meteors.splice(i, 1);
  }
}
// whirling dust devils that wander across the ground
const devils = [0, 1, 2].map(i => ({ p: V().set(rand(-120, 120), 0, rand(-120, 120)), v: V().set(rand(-1, 1), 0, rand(-1, 1)).setLength(6), a: 0, h: rand(22, 34) }));
function updateDevils(dt) {
  for (const d of devils) {
    d.v.applyAxisAngle(UP, rand(-0.6, 0.6) * dt); d.p.addScaledVector(d.v, dt);
    if (Math.hypot(d.p.x, d.p.z) > 150) d.v.set(-d.p.x, 0, -d.p.z).setLength(6);
    if (d.p.distanceTo(player.pos) > 260) continue;
    const gy = GROUND_Y + terrainH(d.p.x, d.p.z);
    for (let k = 0; k < 3; k++) {
      d.a += 0.9;
      const hh = Math.pow(Math.random(), 1.6) * d.h, r = 1 + hh * 0.3, ca = Math.cos(d.a), sa = Math.sin(d.a);
      smoke.add({ x: d.p.x + ca * r, y: gy + hh, z: d.p.z + sa * r, vx: -sa * r * 3 + d.v.x, vy: 3 + hh * 0.1, vz: ca * r * 3 + d.v.z, drag: 0.4, lift: 0.6, life: rand(1.2, 2),
        c0: [0.5, 0.44, 0.38], c1: [0.3, 0.27, 0.24], s0: 1.5 + hh * 0.15, s1: 3 + hh * 0.25, a: 0.22, fadeIn: true });
    }
  }
}
function update(dt) {
  time += dt;
  shake = Math.max(0, shake - dt * 2.5);
  planet.rotation.y += dt * 0.01; moon.rotation.y += dt * 0.03;
  updateSkyFx(dt); updateDevils(dt);
  auroraMat.uniforms.uTime.value = time;
  pulsing.forEach((m, i) => { const k = 0.65 + 0.5 * Math.sin(time * 2.2 + i * 1.3) + 0.25 * Math.sin(time * 7.1 + i); if (m.isMeshBasicMaterial) m.color.copy(m.userData.base).multiplyScalar(k); else m.emissiveIntensity = 1.4 * k; });
  for (const b of boulders) if (b.spin) { b.m.rotation.x += b.spin.x * dt; b.m.rotation.y += b.spin.y * dt; b.m.rotation.z += b.spin.z * dt; }

  // effects
  fire.update(dt); smoke.update(dt);
  for (let i = debris.length - 1; i >= 0; i--) {
    const d = debris[i]; d.t += dt;
    d.m.position.addScaledVector(d.v, dt); d.v.multiplyScalar(Math.exp(-0.8 * dt)); d.v.y -= 6 * dt;
    if (d.m.position.y < GROUND_Y + 0.3) { d.m.position.y = GROUND_Y + 0.3; d.v.y = Math.abs(d.v.y) * 0.4; d.v.x *= 0.6; d.v.z *= 0.6; }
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
    updateDust();
    return;
  }
  if (state === 'over') {
    overT += dt;
    if (overT > 1.2) $('againText').classList.remove('hidden');
    updateEnemies(dt, false);
    return;
  }

  // ---------------- playing ----------------
  const inp = readInput();
  beamOn = false;
  if (player.dead > 0) {
    player.dead -= dt;
    if (player.dead <= 0) {
      if (lives <= 0) { gameOver(); return; }
      player.inv = 2.5; player.vel.set(0, 0, 0); saucer.visible = true;
    }
  } else {
    const boost = buffs.speed > 0 ? 1.75 : 1;
    player.yaw += inp.turn * 2.2 * (buffs.speed > 0 ? 1.3 : 1) * dt;
    updateBasis();
    const want = tmp.copy(fwdV).multiplyScalar((inp.fwd > 0 ? inp.fwd * 32 : inp.fwd * 18) * boost);
    want.y = inp.lift * 16 * boost;
    player.vel.lerp(want, Math.min(1, dt * 3));
    player.pos.addScaledVector(player.vel, dt);
    clampArena(player.pos);
    if (pushOut(player.pos, 2.2)) player.vel.multiplyScalar(0.6);
    player.inv -= dt; player.cool -= dt;
    // saucer leans into turns and tips forward when it speeds up
    player.bank += (inp.turn * 0.45 - player.bank) * Math.min(1, dt * 5);
    saucer.position.copy(player.pos);
    // glowing engine exhaust streaming out behind the saucer
    const spd = player.vel.length();
    if (Math.random() < dt * (15 + spd * 3)) {
      fire.add({ x: player.pos.x + rand(-0.4, 0.4), y: player.pos.y - 0.5, z: player.pos.z + rand(-0.4, 0.4), vx: -player.vel.x * 0.3 + rand(-1, 1), vy: -3 + rand(-1, 1), vz: -player.vel.z * 0.3 + rand(-1, 1),
        drag: 2, life: rand(0.35, 0.7), c0: [0.6, 3, 4], c1: [0.1, 0.2, 0.6], s0: 1.1, s1: 0.1, a: 0.9 });
    }
    saucer.rotation.set(-0.16 * inp.fwd - 0.08 * inp.lift, player.yaw, player.bank);
    saucer.visible = !(player.inv > 0 && Math.floor(time * 14) % 2 === 0);

    // aim: lock on to the best alien in front of you
    lock = findLock();
    lockRing.visible = !!lock; aimDot.visible = !lock;
    if (lock) { lockRing.position.copy(lock.pos); lockRing.scale.setScalar(KIND[lock.type].r * 3.2); lockRing.material.rotation = time * 2; }
    else aimDot.position.copy(player.pos).addScaledVector(fwdV, 40);

    const firing = inp.fire || (touchy && lock);
    beamOn = firing && weapon === 'beam';
    if (firing && player.cool <= 0 && weapon !== 'beam') fireWeapon();
  }
  updateDust();
  domeMat.opacity = 0.03 + clamp((player.pos.distanceTo(ARENA_C) - ARENA_R * 0.75) / (ARENA_R * 0.25), 0, 1) * 0.3;

  for (const b of bullets) { b.t += dt; b.prev.copy(b.m.position); b.m.position.addScaledVector(b.v, dt); }
  updateRockets(dt);
  const edt = buffs.slow > 0 ? dt * 0.3 : dt;   // TIME SLOW: aliens and their shots crawl
  for (const s of shots) { s.t += edt; s.m.position.addScaledVector(s.v, edt); }

  if (!spawned) { clearT -= dt; if (clearT <= 0) nextArea(); }
  else if (enemies.length === 0) { if (bossPhase) areaCleared(); else spawnBoss(); }

  updateEnemies(edt, true);
  updatePowers(dt);

  // my lasers vs aliens
  for (const b of bullets) {
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const R = KIND[e.type].r + 0.5;
      const mid = tmp.copy(b.prev).add(b.m.position).multiplyScalar(0.5);
      if (b.m.position.distanceTo(e.pos) < R || mid.distanceTo(e.pos) < R) {
        b.dead = true; e.hp -= b.dmg; e.flash = 0.09;
        e.hitT = 0.35; e.knock = (e.knock || V()).copy(b.v).setLength(e.type === 'boss' ? 1.5 : 9);
        sparks(b.m.position, KIND[e.type].col);
        if (e.hp <= 0) killEnemy(e); else SFX.hit(e.pos);
        break;
      }
    }
    if (!b.dead && solidAt(b.m.position)) { b.dead = true; sparks(b.m.position, [0.55, 0.5, 0.6]); }
    if (b.t > b.life || b.m.position.y < GROUND_Y) b.dead = true;
  }
  bullets = bullets.filter(b => { if (b.dead) scene.remove(b.m); return !b.dead; });
  enemies = enemies.filter(e => e.hp > 0);

  // the shield bubble pops shots and smashes aliens that ram you
  if (player.dead <= 0 && buffs.shield > 0) {
    shots = shots.filter(s => { if (s.m.position.distanceTo(player.pos) < 3.6 + s.r) { sparks(s.m.position, [0.4, 1, 1]); scene.remove(s.m); SFX.hit(); return false; } return true; });
    for (const e of enemies) {
      if (e.hp <= 0 || e.pos.distanceTo(player.pos) > KIND[e.type].r * 0.8 + 3.4) continue;
      if (e.type === 'boss') { player.pos.add(tmp.copy(player.pos).sub(e.pos).setLength(6)); shake = Math.max(shake, 0.8); SFX.hit(); continue; }
      e.hp = 0; killEnemy(e);
    }
    enemies = enemies.filter(e => e.hp > 0);
  }
  // things that hurt me
  if (player.dead <= 0 && player.inv <= 0 && buffs.shield <= 0) {
    for (const s of shots) if (s.m.position.distanceTo(player.pos) < 1.5 + s.r) { playerHit(); break; }
    if (player.dead <= 0) for (const e of enemies) {
      if (e.pos.distanceTo(player.pos) < KIND[e.type].r * 0.8 + 1.7) {
        if (e.type === 'boss') { playerHit(); player.pos.add(tmp.copy(player.pos).sub(e.pos).setLength(8)); break; }
        e.hp = 0; killEnemy(e); playerHit(); break;
      }
    }
    enemies = enemies.filter(e => e.hp > 0);
  }
  shots = shots.filter(s => { const rock = solidAt(s.m.position); if (rock) sparks(s.m.position, [1, 0.3, 0.7]); const ok = !rock && s.t < 5 && s.m.position.y > GROUND_Y; if (!ok) scene.remove(s.m); return ok; });
}

const tmpH = V();
function enemyShot(from, d, off, spd, kind, big) {
  const m = new THREE.Mesh(shotGeo, shotMats[kind]);
  const gl = new THREE.Sprite(shotGlow[kind]); gl.scale.setScalar(big ? 5 : 3); m.add(gl);
  if (big) m.scale.setScalar(1.8);
  m.position.copy(from).addScaledVector(d, off); scene.add(m);
  shots.push({ m, v: d.clone().multiplyScalar(spd), r: big ? 0.8 : 0.42, t: 0 });
}
function updateBoss(e, dt, dist, active, lvl) {
  if (e.entry > 0) {
    // falling out of the sky inside a beam of light...
    e.entry -= dt;
    const k = 1 - Math.max(0, e.entry) / 2.4;
    e.pos.copy(e.land); e.pos.y += 110 * (1 - k * k);
    e.g.lookAt(player.pos); e.g.rotateZ(Math.sin(e.t * 9) * 0.15 * (1 - k));
    bossBeam.material.opacity = 0.5 + Math.sin(e.t * 30) * 0.2; bossBeam.scale.x = bossBeam.scale.z = 7 + Math.sin(e.t * 12) * 1.5;
    if (Math.random() < dt * 40) fire.add({ x: e.pos.x + rand(-7, 7), y: e.pos.y + rand(-8, 8), z: e.pos.z + rand(-7, 7), vx: 0, vy: rand(10, 30), vz: 0, drag: 0.5, life: 0.8, c0: [3, 0.6, 2.4], c1: [0.4, 0.05, 0.3], s0: 2.5, s1: 0.4, a: 1 });
    if (e.entry <= 0) {
      // ...KABOOM, she lands!
      const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.6, 2.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      r.position.copy(e.pos); r.rotation.x = -Math.PI / 2; scene.add(r); rings.push({ m: r, t: 0, life: 1.1, max: 70 });
      explode(e.pos, [1, 0.3, 0.9], 2.2);
      for (let i = 0; i < 60; i++) { const a = rand(0, TAU), v = rand(10, 30);
        smoke.add({ x: e.pos.x, y: Math.max(GROUND_Y + 2, e.pos.y - 6), z: e.pos.z, vx: Math.cos(a) * v, vy: rand(0, 4), vz: Math.sin(a) * v, drag: 1.4, lift: 0.4, life: rand(1.5, 2.8), c0: [0.32, 0.28, 0.26], c1: [0.12, 0.11, 0.1], s0: 4, s1: 12, a: 0.45, fadeIn: true }); }
      SFX.roar(e.pos); SFX.big(e.pos); shake = Math.max(shake, 2.2);
    }
    return;
  }
  if (bossBeam.visible) { bossBeam.material.opacity -= dt * 1.2; if (bossBeam.material.opacity <= 0) bossBeam.visible = false; }
  // circle around you at a distance, bobbing up and down
  e.orbit += dt * (0.18 + lvl * 0.01);
  const R = 42;
  tmpH.set(player.pos.x + Math.cos(e.orbit) * R, clamp(player.pos.y + 8 + Math.sin(e.t * 0.7) * 6, GROUND_Y + 14, 80), player.pos.z + Math.sin(e.orbit) * R);
  tmp2.copy(tmpH).sub(ARENA_C); if (tmp2.length() > ARENA_R - 15) tmpH.copy(ARENA_C).add(tmp2.setLength(ARENA_R - 15));
  const d = tmp2.copy(tmpH).sub(e.pos), dl = d.length();
  if (dl > 0.1 && e.age > 0) e.pos.addScaledVector(d.normalize(), Math.min(dl, (10 + lvl) * dt));
  pushOut(e.pos, KIND.boss.r * 0.85);
  e.g.lookAt(player.pos);
  if (!active || player.dead > 0 || e.age < 1.5 || dist > 130) return;
  const speedUp = 1 + (lvl - 1) * 0.08, spd = Math.min(34, 20 + lvl * 1.5);
  // fan of shots aimed at you
  e.shootT -= dt;
  if (e.shootT <= 0) {
    e.shootT = rand(1.8, 2.8) / speedUp;
    const dir = V().copy(player.pos).sub(e.pos).normalize();
    const n = lvl >= 4 ? 5 : 3;
    for (let i = 0; i < n; i++) enemyShot(e.pos, dir.clone().applyAxisAngle(UP, (i - (n - 1) / 2) * 0.13), KIND.boss.r, spd, i % 2 ? 'orange' : 'pink');
    SFX.zap(e.pos);
  }
  // big ring of slow glowing balls all around her
  e.ringT -= dt;
  if (e.ringT <= 0) {
    e.ringT = rand(6, 8) / speedUp;
    const n = 12 + Math.min(8, lvl), tilt = (player.pos.y - e.pos.y) / Math.max(10, dist);
    for (let i = 0; i < n; i++) { const a = i / n * TAU; enemyShot(e.pos, V().set(Math.cos(a), tilt, Math.sin(a)).normalize(), KIND.boss.r, 14 + lvl, 'orange', true); }
    SFX.roar(e.pos);
  }
  // from area 2 she calls helpers
  e.minionT -= dt;
  if (area >= 2 && e.minionT <= 0) {
    e.minionT = rand(11, 15);
    if (enemies.length < 5) for (let i = 0; i < 2; i++) {
      const type = area >= 4 && i === 0 ? 'squid' : 'blob', g = MAKERS[type]();
      g.position.copy(e.pos).add({ x: rand(-10, 10), y: rand(-3, 5), z: rand(-10, 10) }); pushOut(g.position, KIND[type].r + 1.5);
      g.scale.setScalar(0.01); scene.add(g);
      enemies.push({ type, g, pos: g.position, home: g.position.clone(), hp: KIND[type].hp, max: KIND[type].hp, state: 'idle', t: rand(0, 10), age: 0,
                     ph: rand(0, TAU), flash: 0, shootT: rand(2, 5), vel: V(), chargeT: 0 });
    }
  }
}
function updateEnemies(dt, active) {
  const lvl = Math.max(1, area);
  if (active && player.dead <= 0) {
    chargeT -= dt;
    if (chargeT <= 0) {
      chargeT = Math.max(1.1, 4.8 - lvl * 0.35) * rand(0.7, 1.3);
      const near = enemies.filter(e => e.state === 'idle' && e.age > 1 && e.pos.distanceTo(player.pos) < 90);
      if (near.length) { const e = pick(near); e.state = 'charge'; e.chargeT = 4; e.vel.set(0, 0, 0); SFX.dive(e.pos); }
    }
  }
  const speedUp = 1 + (lvl - 1) * 0.1;
  for (const e of enemies) {
    e.t += dt; e.age += dt; e.flash -= dt;
    e.g.scale.setScalar(e.type === 'boss' ? clamp(e.age / 2, 0.01, 1) * 1.3 : clamp(e.age / 0.8, 0.01, 1));
    if (e.age >= 0 && !e.warped) { e.warped = true; if (e.type !== 'boss' && e.pos.distanceTo(player.pos) < 220) warpIn(e.pos, KIND[e.type].col); }
    if (e.hitT > 0) {
      e.hitT -= dt; const w = Math.sin(e.hitT * 50) * e.hitT * 0.9;
      e.g.scale.x *= 1 + w; e.g.scale.y *= 1 - w; e.g.scale.z *= 1 + w;
      e.pos.addScaledVector(e.knock, dt); e.knock.multiplyScalar(Math.exp(-7 * dt));
    }
    if (e.state === 'charge' && Math.random() < dt * 30) {
      const c = KIND[e.type].col;
      fire.add({ x: e.pos.x + rand(-0.6, 0.6), y: e.pos.y + rand(-0.6, 0.6), z: e.pos.z + rand(-0.6, 0.6), vx: 0, vy: 0, vz: 0, drag: 1, life: 0.5, c0: [c[0] * 3, c[1] * 3, c[2] * 3], c1: [0.4, 0.05, 0.05], s0: 1.4, s1: 0.2, a: 0.8 });
    }
    e.g.userData.anim(e.t);
    for (const m of e.g.userData.mats) if (m.emissive) {
      if (!m.userData.base) m.userData.base = m.emissive.clone();
      if (e.flash > 0) m.emissive.setRGB(2.5, 2.5, 2.5); else m.emissive.copy(m.userData.base);
    }
    const dist = e.pos.distanceTo(player.pos);
    if (e.type === 'boss') { updateBoss(e, dt, dist, active, lvl); continue; }
    if (e.state === 'idle') {
      const w = e.small ? 1.5 : 5;
      tmpH.set(e.home.x + Math.sin(e.t * 0.45 + e.ph) * w, e.home.y + Math.sin(e.t * 1.1 + e.ph) * 1.5, e.home.z + Math.cos(e.t * 0.45 + e.ph) * w);
      e.pos.lerp(tmpH, Math.min(1, dt * 1.2));
    } else if (e.state === 'charge') {
      const spd = Math.min(34, 15 + lvl * 2) * (e.type === 'brute' ? 0.6 : 1);
      const want = tmp2.copy(player.pos).sub(e.pos).normalize().multiplyScalar(spd);
      e.vel.lerp(want, Math.min(1, dt * 2));
      e.pos.addScaledVector(e.vel, dt);
      e.chargeT -= dt;
      if (e.chargeT <= 0 || player.dead > 0) e.state = 'return';
    } else {
      const d = tmp2.copy(e.home).sub(e.pos), dl = d.length();
      if (dl < 1) e.state = 'idle';
      else e.pos.addScaledVector(d.normalize(), Math.min(dl, 18 * dt));
    }
    if (e.pos.y < GROUND_Y + 3) e.pos.y = GROUND_Y + 3;
    pushOut(e.pos, KIND[e.type].r * 0.85);
    // face the player when you're close
    if (dist < 150) e.g.lookAt(player.pos);
    else e.g.rotation.y += dt * 0.5;
    if (e.state === 'charge') e.g.rotateZ(Math.sin(e.t * 5) * 0.3);

    // shooting
    if (active && player.dead <= 0 && e.age > 1.5 && dist < 75 && e.state !== 'return') {
      e.shootT -= dt;
      if (e.shootT <= 0) {
        const canShoot = e.type !== 'blob' || lvl >= 4;
        e.shootT = (e.type === 'brute' ? rand(2.5, 5) : e.type === 'squid' ? rand(3, 6) : rand(4, 7)) / speedUp;
        if (canShoot) {
          const spd = Math.min(36, 20 + lvl * 1.5);
          const dir = V().copy(player.pos).sub(e.pos).normalize();
          const kind = e.type === 'brute' ? 'orange' : 'pink';
          const dirs = e.type === 'brute' ? [-0.12, 0, 0.12].map(a => dir.clone().applyAxisAngle(UP, a)) : [dir];
          for (const d of dirs) enemyShot(e.pos, d, KIND[e.type].r, spd, kind);
          SFX.zap(e.pos);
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
    // chase camera: behind and above the saucer
    tmp.copy(player.pos).addScaledVector(fwdV, -15); tmp.y += 6;
    camera.position.lerp(tmp, 1 - Math.exp(-dt * 5));
    if (camera.position.y < GROUND_Y + 2) camera.position.y = GROUND_Y + 2;
    tmp2.copy(player.pos).addScaledVector(fwdV, 12); tmp2.y += 1.5;
    look.lerp(tmp2, 1 - Math.exp(-dt * 8));
    // don't let the camera end up inside a rock: slide it in towards the saucer
    tmp.copy(player.pos); tmp.y += 1.5;
    for (let k = 0; k < 12 && solidAt(camera.position, 1); k++) camera.position.lerp(tmp, 0.25);
  }
  camera.lookAt(look);
  if (shake > 0) {
    camera.position.x += rand(-shake, shake) * 0.5; camera.position.y += rand(-shake, shake) * 0.5;
    camera.rotation.z += rand(-shake, shake) * 0.02;
  }
  sky.position.copy(camera.position);
}
function resize() {
  camera.aspect = innerWidth / innerHeight;
  // on tall phone screens, widen the view so you can still see the sides
  camera.fov = camera.aspect >= 1.2 ? FOV : Math.min(72, 2 * Math.atan(Math.tan(FOV / 2 * DEG) * 1.2 / camera.aspect) / DEG);
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
  const s = innerHeight * renderer.getPixelRatio() / (2 * Math.tan(camera.fov / 2 * DEG));
  fire.mat.uniforms.uScale.value = s; smoke.mat.uniforms.uScale.value = s;
  saucer.scale.setScalar(camera.aspect < 0.8 ? 0.62 : 0.72);
}
addEventListener('resize', resize);

let last = performance.now(), hudT = 0;
let hitStop = 0, slowMo = 0;   // tiny freeze on each kill, slow motion when a boss dies
const tmpSun = V();
function frame(now) {
  let dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (hitStop > 0) { hitStop -= dt; dt *= 0.06; } else if (slowMo > 0) { slowMo -= dt; dt *= 0.3; }
  U_TIME.value += dt;
  if (!paused) update(dt);
  updateCamera(dt);
  if (state === 'play') { drawRadar(); hudT -= dt; if (hudT <= 0) { hudT = 0.25; hud(); } }
  moveSun(tmpSun.copy(camera.position).lerp(player.pos, 0.7));
  filmPass.uniforms.uTime.value = now / 1000;
  composer.render();
  requestAnimationFrame(frame);
}

resize(); setMuteIcon(); hud(); titleScreen();
// tiny hook used by automated tests
window.__ss = { player, scene, camera, MAKERS, audioDebug, audioTap, SFX, Music, get boss() { return boss; }, get bossPhase() { return bossPhase; }, get enemies() { return enemies; }, get state() { return state; }, get score() { return score; }, get lives() { return lives; },
  set lives(v) { lives = v; }, set inv(v) { player.inv = v; }, get rockets() { return rockets; }, get flying() { return rocketsLive.length; },
  get lock() { return lock; }, get pickups() { return pickups; }, get weapon() { return weapon; }, get buffs() { return buffs; }, givePower, POWERS, get area() { return area; }, setArea(a) { area = a - 1; enemies.forEach(e => scene.remove(e.g)); enemies = []; nextArea(); } };
$('loading').style.display = 'none';
requestAnimationFrame(frame);
