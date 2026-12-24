// ============================================================
//  SOUND + MUSIC for Saucer Strike
//  Every sound is synthesised in advance ("rendered" in the background, with layers,
//  filters, distortion and stereo), then played back through a reverb and a
//  compressor, like the mix in a real game. The music is an epic orchestral loop
//  (strings, choir, brass, war drums) that gets bigger when the action does.
// ============================================================
const SR = 44100;
const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
const rnd = (a, b) => a + Math.random() * (b - a);

let AC = null, master, comp, sfxBus, musicBus, musicGain, verb, sfxSend, musicSend;
let muted = false, earFn = null, analyser = null;
const BUF = {};          // sound name -> array of variations (AudioBuffers)
let rendering = null;
const active = {};       // how many of each sound are playing (so 20 explosions don't deafen you)

// ---------- building blocks for offline synthesis ----------
function shapeCurve(k) {
  const n = 2048, c = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(k * x) / Math.tanh(k); }
  return c;
}
function R(dur, build) {
  const c = new OAC(2, Math.ceil(SR * dur), SR);
  const out = c.createGain(); out.connect(c.destination);
  build(c, out, dur);
  // older Safari doesn't return a promise from startRendering, so listen for 'complete' too
  return new Promise((res, rej) => {
    let done = false;
    c.oncomplete = e => { if (!done) { done = true; res(e.renderedBuffer); } };
    try { const pr = c.startRendering(); if (pr && pr.then) pr.then(b => { if (!done) { done = true; res(b); } }, rej); } catch (e) { rej(e); }
  }).then(normalize);
}
function normalize(b) {
  let peak = 0;
  for (let ch = 0; ch < b.numberOfChannels; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; } }
  if (peak > 0) { const k = 0.95 / peak; for (let ch = 0; ch < b.numberOfChannels; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] *= k; } }
  // tiny fade at the very end so nothing clicks
  const fade = Math.min(256, b.length);
  for (let ch = 0; ch < b.numberOfChannels; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < fade; i++) d[d.length - 1 - i] *= i / fade; }
  return b;
}
function white(c, dur) {
  const b = c.createBuffer(2, Math.ceil(SR * dur), SR);
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  return b;
}
function brown(c, dur) {
  const b = c.createBuffer(2, Math.ceil(SR * dur), SR);
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } }
  return b;
}
function src(c, buf, t = 0, off = 0, len) { const s = c.createBufferSource(); s.buffer = buf; len ? s.start(t, off, len) : s.start(t, off); return s; }
function osc(c, type, f, t = 0, stop) { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.start(t); if (stop) o.stop(stop); return o; }
// envelope: [[time, value, linear?], ...]
function env(c, pts) {
  const g = c.createGain(); g.gain.setValueAtTime(pts[0][1], pts[0][0]);
  for (let i = 1; i < pts.length; i++) { const [t, v, lin] = pts[i]; lin ? g.gain.linearRampToValueAtTime(v, t) : g.gain.exponentialRampToValueAtTime(Math.max(v, 1e-4), t); }
  return g;
}
function filt(c, type, f, Q = 0.7) { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = Q; return b; }
function shaper(c, k) { const w = c.createWaveShaper(); w.curve = shapeCurve(k); w.oversample = '4x'; return w; }
function pan(c, p) { const s = c.createStereoPanner(); s.pan.value = p; return s; }
function vol(c, v) { const g = c.createGain(); g.gain.value = v; return g; }
const chain = (...n) => { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; };
function lfo(c, f, depth, target, type = 'sine') { const o = osc(c, type, f); const g = vol(c, depth); o.connect(g); g.connect(target); return o; }
// lots of tiny crackles scattered in time and space (debris, sparks)
function crackle(c, out, n, t0, t1, amp, lo = 1500, hi = 6000) {
  const wb = white(c, 0.5);
  for (let i = 0; i < n; i++) {
    const t = t0 + Math.pow(Math.random(), 1.6) * (t1 - t0), len = rnd(0.004, 0.025);
    chain(src(c, wb, t, rnd(0, 0.4), len), filt(c, 'bandpass', rnd(lo, hi), 1.2), vol(c, amp * (1 - (t - t0) / (t1 - t0)) * rnd(0.3, 1)), pan(c, rnd(-0.9, 0.9)), out);
  }
}
function explosion(c, out, dur, size) {
  // the crack
  chain(src(c, white(c, 0.08)), filt(c, 'highpass', 900), env(c, [[0, 1], [0.06, 1e-4]]), vol(c, 0.9), out);
  // the roaring fireball
  const lp = filt(c, 'lowpass', 5200 - size * 1500, 0.8); lp.frequency.setValueAtTime(5200 - size * 1500, 0); lp.frequency.exponentialRampToValueAtTime(110, dur * 0.8);
  chain(src(c, brown(c, dur)), lp, shaper(c, 2.5 + size), env(c, [[0, 1e-4], [0.012, 1, 1], [dur * 0.95, 1e-4]]), vol(c, 1.1), out);
  // the thump in your chest
  const sub = osc(c, 'sine', 100 - size * 15, 0, dur); sub.frequency.exponentialRampToValueAtTime(28, dur * 0.45);
  chain(sub, env(c, [[0, 1e-4], [0.01, 1, 1], [dur * 0.5, 1e-4]]), vol(c, 0.9 + size * 0.3), out);
  // stuff flying everywhere
  crackle(c, out, Math.floor(30 + size * 40), 0.06, dur * 0.75, 0.35);
}
function brassVoice(c, out, f, t, len, bright = 1, v = 1, p = 0) {
  const lp = filt(c, 'lowpass', 300, 1.2);
  lp.frequency.setValueAtTime(300, t); lp.frequency.exponentialRampToValueAtTime(2600 * bright, t + 0.1); lp.frequency.exponentialRampToValueAtTime(1100 * bright, t + Math.min(0.6, len));
  const g = env(c, [[t, 1e-4], [t + 0.05, v, 1], [t + len, v * 0.8, 1], [t + len + 0.3, 1e-4]]);
  for (const d of [-7, -2, 3, 8]) {
    const o = osc(c, 'sawtooth', f * Math.pow(2, (d - 40) / 1200), t, t + len + 0.4);
    o.frequency.exponentialRampToValueAtTime(f * Math.pow(2, d / 1200), t + 0.06);
    o.connect(lp);
  }
  chain(lp, shaper(c, 1.6), g, pan(c, p), out);
}
function timpani(c, out, f, t, v = 1) {
  for (const [m, a, d] of [[1, 1, 1.8], [1.5, 0.5, 1.1], [1.98, 0.35, 0.8], [2.44, 0.2, 0.6]]) {
    const o = osc(c, 'sine', f * m * 1.04, t, t + d + 0.1); o.frequency.exponentialRampToValueAtTime(f * m, t + 0.05);
    chain(o, env(c, [[t, 1e-4], [t + 0.005, a * v, 1], [t + d, 1e-4]]), out);
  }
  chain(src(c, white(c, 0.1), t), filt(c, 'lowpass', 1400), env(c, [[t, 0.5 * v], [t + 0.06, 1e-4]]), out);
}

// ---------- the sound effects ----------
const RECIPES = {
  shoot: (v) => R(0.4, (c, out) => {
    const f0 = 2500 * (1 + v * 0.06);
    for (const [d, p] of [[0, -0.3], [60, 0.3]]) {
      const o = osc(c, 'sawtooth', f0 + d, 0, 0.35); o.frequency.exponentialRampToValueAtTime(170, 0.2);
      const o2 = osc(c, 'square', (f0 + d) * 0.5, 0, 0.35); o2.frequency.exponentialRampToValueAtTime(85, 0.24);
      const bp = filt(c, 'bandpass', 3400, 2.2); bp.frequency.exponentialRampToValueAtTime(450, 0.24);
      o.connect(bp); o2.connect(bp);
      chain(bp, shaper(c, 2.2), env(c, [[0, 1e-4], [0.003, 0.5, 1], [0.28, 1e-4]]), pan(c, p), out);
    }
    chain(src(c, white(c, 0.03)), filt(c, 'highpass', 3000), env(c, [[0, 0.4], [0.02, 1e-4]]), out);
    const th = osc(c, 'sine', 190, 0, 0.15); th.frequency.exponentialRampToValueAtTime(45, 0.1);
    chain(th, env(c, [[0, 0.7], [0.12, 1e-4]]), out);
  }),
  hit: (v) => R(0.45, (c, out) => {
    chain(src(c, white(c, 0.1)), filt(c, 'bandpass', 1400 + v * 400, 0.9), env(c, [[0, 1], [0.08, 1e-4]]), out);
    for (const m of [620, 1013, 1588, 2391]) chain(osc(c, 'sine', m * (1 + v * 0.07), 0, 0.4), env(c, [[0, 0.25], [rnd(0.15, 0.35), 1e-4]]), pan(c, rnd(-0.4, 0.4)), out);
    const th = osc(c, 'sine', 140, 0, 0.2); th.frequency.exponentialRampToValueAtTime(55, 0.12);
    chain(th, env(c, [[0, 0.8], [0.15, 1e-4]]), out);
    // a wet squelch
    const sq = osc(c, 'sawtooth', 300, 0, 0.2); sq.frequency.exponentialRampToValueAtTime(90, 0.15);
    chain(sq, filt(c, 'lowpass', 900, 6), env(c, [[0, 0.35], [0.16, 1e-4]]), out);
  }),
  boom: (v) => R(2.2, (c, out, d) => explosion(c, out, d, 0.3 + v * 0.2)),
  big: (v) => R(3.6, (c, out, d) => {
    explosion(c, out, d, 1 + v * 0.3);
    chain(src(c, white(c, 0.08), 0.09), filt(c, 'highpass', 600), env(c, [[0.09, 0.8], [0.16, 1e-4]]), out);
    chain(src(c, brown(c, d)), filt(c, 'lowpass', 140), env(c, [[0, 1e-4], [0.2, 1, 1], [d, 1e-4]]), vol(c, 1.2), out);
  }),
  zap: (v) => R(0.5, (c, out) => {
    for (const [k, p] of [[1, -0.25], [1.012, 0.25]]) {
      const car = osc(c, 'sine', 420 * k * (1 + v * 0.1), 0, 0.5); car.frequency.exponentialRampToValueAtTime(1150 * k, 0.3);
      lfo(c, 52, 320, car.frequency);
      chain(car, filt(c, 'bandpass', 1300, 0.9), shaper(c, 1.8), env(c, [[0, 1e-4], [0.01, 0.6, 1], [0.42, 1e-4]]), pan(c, p), out);
    }
    chain(src(c, white(c, 0.4)), filt(c, 'highpass', 4500), env(c, [[0, 0.12], [0.3, 1e-4]]), out);
  }),
  dive: (v) => R(1.0, (c, out) => {     // alien screech
    const f0 = 680 * (1 + v * 0.12);
    const sum = c.createGain();
    for (const [k, p] of [[1, -0.35], [1.008, 0], [0.991, 0.35]]) {
      const o = osc(c, 'sawtooth', f0 * k, 0, 1);
      o.frequency.linearRampToValueAtTime(f0 * k * 1.9, 0.15); o.frequency.exponentialRampToValueAtTime(f0 * k * 0.7, 0.9);
      lfo(c, 27 + k * 3, f0 * 0.07, o.frequency);
      chain(o, pan(c, p), sum);
    }
    const mix = c.createGain();
    for (const [f, q, a] of [[900, 6, 1], [1650, 8, 0.8], [2900, 10, 0.5]]) chain(sum, filt(c, 'bandpass', f, q), vol(c, a), mix);
    chain(mix, shaper(c, 4), env(c, [[0, 1e-4], [0.04, 1, 1], [0.5, 0.6], [0.92, 1e-4]]), out);
    chain(src(c, white(c, 1)), filt(c, 'bandpass', 3200, 1.2), env(c, [[0, 1e-4], [0.05, 0.35, 1], [0.8, 1e-4]]), out);
  }),
  roar: (v) => R(2.6, (c, out) => {     // the Alien Queen
    const am = vol(c, 0.6); lfo(c, 23 + v * 4, 0.4, am.gain);
    const sum = c.createGain();
    for (const [f, t] of [[62, 'sawtooth'], [93, 'sawtooth'], [31, 'square'], [124, 'sawtooth']]) {
      const o = osc(c, t, f * (1 + v * 0.05), 0, 2.6); o.frequency.linearRampToValueAtTime(f * 1.25, 0.4); o.frequency.exponentialRampToValueAtTime(f * 0.8, 2.4);
      lfo(c, 6.5, f * 0.05, o.frequency); o.connect(sum);
    }
    chain(src(c, white(c, 2.6)), filt(c, 'bandpass', 900, 2), vol(c, 0.6), sum);
    const mix = c.createGain();
    for (const [f0, f1, q] of [[650, 380, 5], [1050, 720, 6], [2500, 2000, 7]]) {
      const b = filt(c, 'bandpass', f0, q); b.frequency.linearRampToValueAtTime(f1, 2.2); chain(sum, b, mix);
    }
    chain(mix, am, shaper(c, 6), env(c, [[0, 1e-4], [0.15, 1, 1], [1.7, 0.8, 1], [2.5, 1e-4]]), out);
    chain(osc(c, 'sine', 44, 0, 2.6), env(c, [[0, 1e-4], [0.2, 0.9, 1], [2.4, 1e-4]]), out);
  }),
  braam: () => R(4.5, (c, out) => {     // huge deep horn blast when the boss appears
    for (const [f, p] of [[36.7, 0], [73.4, -0.4], [110, 0.4], [146.8, 0]]) {
      const lp = filt(c, 'lowpass', 180, 1.5); lp.frequency.exponentialRampToValueAtTime(1800, 0.5); lp.frequency.exponentialRampToValueAtTime(400, 4.2);
      for (const d of [-9, 0, 9]) osc(c, 'sawtooth', f * Math.pow(2, d / 1200), 0, 4.5).connect(lp);
      chain(lp, shaper(c, 3), env(c, [[0, 1e-4], [0.12, 1, 1], [2.5, 0.7], [4.4, 1e-4]]), pan(c, p), out);
    }
    explosion(c, out, 3, 0.6);
  }),
  hurt: () => R(1.6, (c, out) => {
    // metal crunch (noise through a ringing comb filter)
    const dl = c.createDelay(0.05); dl.delayTime.value = 0.0067; const fb = vol(c, 0.75); dl.connect(fb); fb.connect(dl);
    const n = chain(src(c, white(c, 0.4)), env(c, [[0, 1], [0.35, 1e-4]]));
    n.connect(dl); chain(dl, filt(c, 'bandpass', 1900, 1.4), vol(c, 0.7), out); n.connect(out);
    // damage alarm
    for (const t of [0.05, 0.3]) { const o = osc(c, 'square', 880, t, t + 0.22); o.frequency.exponentialRampToValueAtTime(330, t + 0.2); chain(o, filt(c, 'lowpass', 2500), env(c, [[t, 1e-4], [t + 0.01, 0.25, 1], [t + 0.2, 1e-4]]), out); }
    explosion(c, out, 1.5, 0.4);
  }),
  launch: () => R(1.8, (c, out) => {
    const th = osc(c, 'sine', 130, 0, 0.3); th.frequency.exponentialRampToValueAtTime(45, 0.25); chain(th, env(c, [[0, 1], [0.25, 1e-4]]), out);
    const bp = filt(c, 'bandpass', 300, 1.6); bp.frequency.exponentialRampToValueAtTime(2600, 1.2);
    chain(src(c, brown(c, 1.8)), bp, shaper(c, 2), env(c, [[0, 1e-4], [0.08, 1, 1], [0.6, 0.8], [1.7, 1e-4]]), out);
    chain(src(c, white(c, 1.8)), filt(c, 'highpass', 5000), env(c, [[0, 1e-4], [0.05, 0.3, 1], [1.5, 1e-4]]), out);
    crackle(c, out, 30, 0.05, 1.2, 0.25, 2000, 7000);
  }),
  power: () => R(2.0, (c, out) => {     // shimmering magic bells
    [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => {
      const t = i * 0.065, f = 587.3 * Math.pow(2, s / 12);
      const car = osc(c, 'sine', f, t, t + 1.6), mod = osc(c, 'sine', f * 3.5, t, t + 1.6);
      const mg = env(c, [[t, f * 2], [t + 1.2, 1]]); mod.connect(mg); mg.connect(car.frequency);
      chain(car, env(c, [[t, 1e-4], [t + 0.005, 0.4, 1], [t + 1.5, 1e-4]]), pan(c, i % 2 ? 0.5 : -0.5), out);
      chain(osc(c, 'sine', f * 2, t, t + 0.9), env(c, [[t, 0.08], [t + 0.8, 1e-4]]), out);
    });
  }),
  wave: () => R(2.6, (c, out) => {      // heroic brass "dun - dun - DAAAN"
    const chord = [146.8, 174.6, 220, 293.7];
    [[0, 0.16], [0.24, 0.16], [0.48, 1.4]].forEach(([t, len], i) => {
      chord.forEach((f, k) => brassVoice(c, out, f, t, len, i === 2 ? 1.2 : 0.9, 0.5, (k - 1.5) * 0.3));
      timpani(c, out, 73.4, t, i === 2 ? 1 : 0.6);
    });
  }),
  over: () => R(4.5, (c, out) => {
    [[293.7, 0], [261.6, 0.7], [233.1, 1.4], [220, 2.1]].forEach(([f, t], i) => {
      brassVoice(c, out, f, t, i === 3 ? 1.8 : 0.6, 0.7, 0.6); brassVoice(c, out, f / 2, t, i === 3 ? 1.8 : 0.6, 0.6, 0.5);
      timpani(c, out, 73.4 * (i === 3 ? 0.75 : 1), t, 0.8);
    });
  }),
  firework: () => R(2.0, (c, out) => {
    const w = osc(c, 'sine', 800, 0, 0.45); w.frequency.exponentialRampToValueAtTime(2600, 0.42);
    chain(w, env(c, [[0, 1e-4], [0.05, 0.12, 1], [0.44, 1e-4]]), out);
    chain(src(c, white(c, 0.06), 0.45), filt(c, 'highpass', 700), env(c, [[0.45, 1], [0.5, 1e-4]]), out);
    const lp = filt(c, 'lowpass', 2200); lp.frequency.setValueAtTime(2200, 0.45); lp.frequency.exponentialRampToValueAtTime(120, 1.3);
    chain(src(c, brown(c, 1.4), 0.45), lp, env(c, [[0.45, 1e-4], [0.46, 1, 1], [1.4, 1e-4]]), out);
    crackle(c, out, 70, 0.6, 1.9, 0.4, 2500, 8000);
  }),
  // ---- weapons + power-ups ----
  pickup: (v) => R(1.2, (c, out) => {   // sparkly rising "shwing!"
    const w = osc(c, 'sawtooth', 300, 0, 0.35); w.frequency.exponentialRampToValueAtTime(2400, 0.3);
    chain(w, filt(c, 'bandpass', 1500, 3), env(c, [[0, 1e-4], [0.02, 0.35, 1], [0.33, 1e-4]]), out);
    [0, 7, 12, 19].forEach((st, i) => {
      const t = 0.12 + i * 0.05, f = 880 * Math.pow(2, (st + v * 2) / 12);
      chain(osc(c, 'triangle', f, t, t + 0.9), env(c, [[t, 1e-4], [t + 0.004, 0.35, 1], [t + 0.85, 1e-4]]), pan(c, i % 2 ? 0.4 : -0.4), out);
    });
    crackle(c, out, 25, 0.1, 0.9, 0.15, 5000, 10000);
  }),
  shotgun: (v) => R(0.9, (c, out) => {  // big chunky plasma blast
    const th = osc(c, 'sine', 160, 0, 0.3); th.frequency.exponentialRampToValueAtTime(38, 0.22);
    chain(th, shaper(c, 3), env(c, [[0, 1], [0.25, 1e-4]]), out);
    const lp = filt(c, 'lowpass', 6000, 1); lp.frequency.exponentialRampToValueAtTime(300, 0.5);
    chain(src(c, white(c, 0.6)), lp, env(c, [[0, 1], [0.05, 0.6], [0.55, 1e-4]]), out);
    const z = osc(c, 'square', 900 * (1 + v * 0.05), 0, 0.3); z.frequency.exponentialRampToValueAtTime(120, 0.25);
    chain(z, filt(c, 'bandpass', 1200, 2), env(c, [[0, 0.4], [0.25, 1e-4]]), out);
  }),
  lightning: (v) => R(0.8, (c, out) => { // crackling electric snap
    crackle(c, out, 90, 0, 0.6, 0.6, 1500, 9000);
    const n = chain(src(c, white(c, 0.7)), filt(c, 'highpass', 1800), env(c, [[0, 1], [0.03, 0.3], [0.6, 1e-4]]));
    const am = vol(c, 0.5); lfo(c, 70 + v * 20, 0.5, am.gain); chain(n, am, out);
    const b = osc(c, 'sawtooth', 120, 0, 0.6); lfo(c, 37, 60, b.frequency);
    chain(b, filt(c, 'lowpass', 1400, 4), shaper(c, 4), env(c, [[0, 0.6], [0.5, 1e-4]]), out);
  }),
  beam: () => R(2.0, (c, out) => {      // seamless loop: humming mega beam (whole-number Hz so it loops)
    const sum = c.createGain();
    for (const [f, t, a] of [[55, 'sawtooth', 0.7], [110, 'sawtooth', 0.5], [111, 'sawtooth', 0.4], [220, 'square', 0.15], [330, 'sawtooth', 0.2]]) chain(osc(c, t, f, 0, 2), vol(c, a), sum);
    const bp = filt(c, 'lowpass', 1600, 5); lfo(c, 4, 600, bp.frequency);
    chain(sum, bp, shaper(c, 2.5), vol(c, 0.8), out);
    const am = vol(c, 0.2); lfo(c, 8, 0.15, am.gain);
    chain(src(c, white(c, 2)), filt(c, 'bandpass', 4000, 1.5), am, out);
  }),
  swarm: (v) => R(1.0, (c, out) => {    // fwip-fwip-fwip-fwip missiles
    for (let i = 0; i < 4; i++) {
      const t = i * 0.07, bp = filt(c, 'bandpass', 600, 3); bp.frequency.setValueAtTime(600, t); bp.frequency.exponentialRampToValueAtTime(3500, t + 0.35);
      chain(src(c, white(c, 0.4), t), bp, env(c, [[t, 1e-4], [t + 0.02, 0.9, 1], [t + 0.4, 1e-4]]), pan(c, (i - 1.5) * 0.4), out);
    }
    const th = osc(c, 'sine', 120, 0, 0.2); th.frequency.exponentialRampToValueAtTime(50, 0.15); chain(th, env(c, [[0, 0.7], [0.18, 1e-4]]), out);
  }),
  shield: () => R(1.6, (c, out) => {    // force field "vwoooom"
    for (const [f, p] of [[110, -0.4], [165, 0.4], [220.5, 0]]) {
      const o = osc(c, 'sawtooth', f * 0.5, 0, 1.6); o.frequency.exponentialRampToValueAtTime(f * 2, 0.6);
      const lp = filt(c, 'lowpass', 300, 8); lp.frequency.exponentialRampToValueAtTime(3000, 0.6); lp.frequency.exponentialRampToValueAtTime(500, 1.5);
      chain(o, lp, env(c, [[0, 1e-4], [0.3, 0.6, 1], [1.5, 1e-4]]), pan(c, p), out);
    }
  }),
  nova: () => R(3.2, (c, out, d) => {   // reverse whoosh then a gigantic WHOOMP
    chain(src(c, white(c, 0.5)), filt(c, 'bandpass', 1200, 1), env(c, [[0, 1e-4], [0.45, 0.8, 1], [0.5, 1e-4]]), out);
    explosion(c, out, d, 1.3);
    const o = osc(c, 'sine', 90, 0.5, 2.5); o.frequency.exponentialRampToValueAtTime(25, 2.4);
    chain(o, env(c, [[0.5, 1e-4], [0.52, 1, 1], [2.4, 1e-4]]), out);
    const r = osc(c, 'sawtooth', 600, 0.5, 2); r.frequency.exponentialRampToValueAtTime(60, 1.8);
    chain(r, filt(c, 'lowpass', 2000), env(c, [[0.5, 0.3], [1.8, 1e-4]]), out);
  }),
  slowmo: () => R(2.2, (c, out) => {    // everything goes "bwoooowww"
    for (const [f, p] of [[440, -0.3], [554, 0.3], [659, 0]]) {
      const o = osc(c, 'sawtooth', f, 0, 2.2); o.frequency.exponentialRampToValueAtTime(f / 4, 1.8);
      chain(o, filt(c, 'lowpass', 1800, 2), env(c, [[0, 1e-4], [0.05, 0.4, 1], [2.1, 1e-4]]), pan(c, p), out);
    }
    timpani(c, out, 55, 0, 0.8);
  }),
  powerdown: () => R(0.7, (c, out) => {
    [0, -5, -12].forEach((st, i) => { const t = i * 0.1, f = 660 * Math.pow(2, st / 12);
      chain(osc(c, 'square', f, t, t + 0.12), filt(c, 'lowpass', 2000), env(c, [[t, 1e-4], [t + 0.005, 0.3, 1], [t + 0.11, 1e-4]]), out); });
  }),
  distant: () => R(4.0, (c, out) => {
    chain(src(c, brown(c, 4)), filt(c, 'lowpass', 180), env(c, [[0, 1e-4], [0.08, 1, 1], [3.8, 1e-4]]), vol(c, 1.3), out);
    chain(osc(c, 'sine', 38, 0, 3), env(c, [[0, 1e-4], [0.05, 0.8, 1], [2.5, 1e-4]]), out);
  }),
};
// how loud each sound plays, how much reverb, how many can overlap, how many variations
const MIX = {
  shoot: [0.2, 0.1, 4, 3], hit: [0.45, 0.15, 5, 3], boom: [0.55, 0.3, 6, 3], big: [0.85, 0.35, 4, 2], zap: [0.28, 0.2, 5, 2],
  dive: [0.32, 0.25, 3, 3], roar: [0.95, 0.4, 2, 2], braam: [0.9, 0.4, 1, 1], hurt: [0.8, 0.25, 2, 1], launch: [0.55, 0.3, 3, 1],
  power: [0.45, 0.45, 2, 1], wave: [0.55, 0.45, 1, 1], over: [0.65, 0.5, 1, 1], firework: [0.45, 0.4, 4, 2], distant: [0.8, 0.5, 3, 1],
  pickup: [0.5, 0.35, 3, 2], shotgun: [0.42, 0.15, 3, 2], lightning: [0.45, 0.25, 3, 2], beam: [0.3, 0.2, 1, 1], swarm: [0.45, 0.2, 2, 1],
  shield: [0.5, 0.35, 1, 1], nova: [0.95, 0.4, 1, 1], slowmo: [0.6, 0.45, 1, 1], powerdown: [0.4, 0.2, 2, 1],
};

// ---------- music instruments (also rendered in advance) ----------
const D2 = 73.42, D3 = 146.83, D4 = 293.66;
const INSTR = {
  str: () => R(4.5, (c, out) => {       // big string section, held note
    const lp = filt(c, 'lowpass', 2200, 0.5);
    for (let i = 0; i < 7; i++) {
      const o = osc(c, 'sawtooth', D3 * Math.pow(2, rnd(-14, 14) / 1200), 0, 4.5); lfo(c, rnd(4.5, 5.8), D3 * 0.004, o.frequency);
      chain(o, pan(c, rnd(-0.8, 0.8)), lp);
    }
    chain(lp, filt(c, 'highpass', 90), env(c, [[0, 1e-4], [0.5, 1, 1], [4.5, 0.9, 1]]), out);
  }),
  ost: () => R(0.4, (c, out) => {       // short, punchy string note (the galloping rhythm)
    const lp = filt(c, 'lowpass', 3500, 1.5); lp.frequency.exponentialRampToValueAtTime(500, 0.2);
    for (const d of [-8, 0, 8]) osc(c, 'sawtooth', D2 * Math.pow(2, d / 1200), 0, 0.4).connect(lp);
    osc(c, 'square', D2 / 2, 0, 0.4).connect(vol(c, 0.5)).connect(lp);
    chain(lp, env(c, [[0, 1e-4], [0.006, 1, 1], [0.3, 1e-4]]), out);
    chain(src(c, white(c, 0.05)), filt(c, 'bandpass', 2500, 1), env(c, [[0, 0.15], [0.04, 1e-4]]), out);
  }),
  brass: () => R(2.5, (c, out) => brassVoice(c, out, D3, 0, 1.9, 1, 1)),
  horn: () => R(2.5, (c, out) => {      // mellow French horn for the melody
    const lp = filt(c, 'lowpass', 900, 0.8); lp.frequency.linearRampToValueAtTime(1500, 0.2);
    for (const d of [-5, 5]) { const o = osc(c, 'sawtooth', D4 * Math.pow(2, d / 1200), 0, 2.5); lfo(c, 5.2, D4 * 0.005, o.frequency); o.connect(lp); }
    osc(c, 'triangle', D4, 0, 2.5).connect(lp);
    chain(lp, env(c, [[0, 1e-4], [0.08, 1, 1], [2.3, 0.85, 1], [2.5, 1e-4]]), out);
  }),
  choir: () => R(6, (c, out) => {       // "aaaah" choir
    const sum = c.createGain();
    for (let i = 0; i < 5; i++) {
      const o = osc(c, i % 2 ? 'sawtooth' : 'square', D4 * Math.pow(2, rnd(-10, 10) / 1200), 0, 6); lfo(c, rnd(4.8, 5.8), D4 * 0.008, o.frequency);
      chain(o, pan(c, rnd(-0.7, 0.7)), sum);
    }
    const mix = c.createGain();
    for (const [f, q, a] of [[720, 6, 1], [1150, 7, 0.6], [2650, 9, 0.35]]) chain(sum, filt(c, 'bandpass', f, q), vol(c, a), mix);
    chain(mix, env(c, [[0, 1e-4], [0.8, 1, 1], [6, 0.9, 1]]), out);
    chain(src(c, white(c, 6)), filt(c, 'bandpass', 5000, 2), env(c, [[0, 1e-4], [0.8, 0.04, 1], [6, 0.03, 1]]), out);
  }),
  taiko: () => R(1.6, (c, out) => {     // big war drum
    const o = osc(c, 'sine', 92, 0, 1.6); o.frequency.exponentialRampToValueAtTime(48, 0.35);
    chain(o, env(c, [[0, 1e-4], [0.004, 1, 1], [1.3, 1e-4]]), out);
    const tr = osc(c, 'triangle', 140, 0, 0.5); tr.frequency.exponentialRampToValueAtTime(70, 0.2);
    chain(tr, env(c, [[0, 0.5], [0.3, 1e-4]]), out);
    const n = src(c, white(c, 0.3));
    chain(n, filt(c, 'lowpass', 1300), env(c, [[0, 0.8], [0.12, 1e-4]]), out);
    chain(n, filt(c, 'bandpass', 105, 9), vol(c, 6), env(c, [[0, 1], [0.6, 1e-4]]), out);
  }),
  drum: () => R(0.5, (c, out) => {      // smaller drum
    const o = osc(c, 'sine', 210, 0, 0.5); o.frequency.exponentialRampToValueAtTime(120, 0.12);
    chain(o, env(c, [[0, 1e-4], [0.003, 0.8, 1], [0.35, 1e-4]]), out);
    chain(src(c, white(c, 0.2)), filt(c, 'bandpass', 900, 1.2), env(c, [[0, 0.7], [0.12, 1e-4]]), out);
  }),
  timp: () => R(2.6, (c, out) => timpani(c, out, D2, 0, 1)),
  swell: () => R(2.6, (c, out) => {     // cymbal swell rushing into the next section
    const bp = filt(c, 'highpass', 2500);
    chain(src(c, white(c, 2.6)), bp, env(c, [[0, 1e-4], [2.45, 1], [2.55, 1e-4]]), out);
  }),
};

function renderAll() {
  if (rendering || !OAC) return rendering;
  const jobs = [];
  for (const k in RECIPES) { const n = MIX[k][3]; BUF[k] = []; for (let v = 0; v < n; v++) jobs.push(RECIPES[k](v).then(b => BUF[k].push(b))); }
  for (const k in INSTR) jobs.push(INSTR[k]().then(b => { BUF[k] = [b]; }));
  rendering = Promise.all(jobs).catch(e => console.warn('audio render failed', e));
  return rendering;
}
// start building the sounds straight away (this doesn't need a tap to work)
try { renderAll(); } catch (e) { /* no audio on this browser */ }

// a big, slightly dark hall reverb made from shaped noise
function makeVerb(dur = 2.8) {
  const len = Math.floor(AC.sampleRate * dur), b = AC.createBuffer(2, len, AC.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch); let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / AC.sampleRate, damp = Math.min(0.97, 0.15 + t * 0.35);
      lp = lp * damp + (Math.random() * 2 - 1) * (1 - damp);
      d[i] = lp * Math.pow(1 - i / len, 2.2) * (t < 0.015 ? 0 : 1) * 2.5;
    }
  }
  const cv = AC.createConvolver(); cv.buffer = b; return cv;
}

export function audio() {
  if (!AC) {
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    comp = AC.createDynamicsCompressor();
    comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = 0.003; comp.release.value = 0.25;
    master = AC.createGain(); master.gain.value = muted ? 0 : 0.9;
    comp.connect(master); master.connect(AC.destination);
    analyser = AC.createAnalyser(); analyser.fftSize = 2048; master.connect(analyser);
    sfxBus = AC.createGain(); sfxBus.connect(comp);
    musicGain = AC.createGain(); musicGain.gain.value = 0.42; musicGain.connect(comp);
    musicBus = AC.createGain(); musicBus.connect(musicGain);
    verb = makeVerb(); const verbOut = AC.createGain(); verbOut.gain.value = 0.55; verb.connect(verbOut); verbOut.connect(comp);
    sfxSend = AC.createGain(); sfxSend.connect(verb);
    musicSend = AC.createGain(); musicSend.gain.value = 0.32; musicGain.connect(musicSend); musicSend.connect(verb);
    renderAll();
  }
  if (AC.state !== 'running') { try { const p = AC.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
}

// ---- unlocking sound on phones and tablets ----
// Browsers only let a page make sound after a "real" tap: on touch screens that is when the
// finger LIFTS (pointerup / touchend / click), not when it first touches. So we listen for those
// everywhere. On iPhone/iPad we also tell Safari this is media playback, so sound still works
// when the silent switch is on (like a video would).
let unlocked = false, silentEl = null;
const SILENT_WAV = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQgAAAAAAAAAAAAAAA==';
function unlock() {
  audio();
  if (!AC) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  if (!silentEl) {
    try {
      silentEl = document.createElement('audio');
      silentEl.setAttribute('playsinline', ''); silentEl.setAttribute('x-webkit-airplay', 'deny');
      silentEl.loop = true; silentEl.preload = 'auto'; silentEl.src = SILENT_WAV;
    } catch (e) { silentEl = null; }
  }
  if (silentEl && silentEl.paused) { try { const p = silentEl.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  if (!unlocked) {
    try {   // a tiny silent blip, played inside the tap, wakes iOS up properly
      const b = AC.createBuffer(1, 1, AC.sampleRate), s = AC.createBufferSource();
      s.buffer = b; s.connect(AC.destination); s.start(0);
    } catch (e) {}
  }
  if (AC.state === 'running') unlocked = true;
}
if (typeof window !== 'undefined') {
  for (const ev of ['pointerup', 'touchend', 'click', 'keydown', 'mousedown'])
    window.addEventListener(ev, unlock, { capture: true, passive: true });
  // coming back to the tab / after a phone call: wake the sound up again
  document.addEventListener('visibilitychange', () => {
    if (!AC) return;
    if (document.hidden) return;
    unlocked = false;
    if (AC.state !== 'running') { try { AC.resume().catch(() => {}); } catch (e) {} }
  });
}
export function setMuted(m) { muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : 0.9, AC.currentTime, 0.05); }
// the game tells us how to work out left/right and near/far for a spot in the world
export function setEar(fn) { earFn = fn; }

function play(name, p, volMul = 1, rate = 1) {
  if (!AC || muted) return;
  if (AC.state !== 'running') { try { AC.resume().catch(() => {}); } catch (e) {} return; }
  const list = BUF[name]; if (!list || !list.length) return;
  const [v, send, max] = MIX[name];
  if ((active[name] || 0) >= max) return;
  let g = v * volMul, pn = 0;
  if (p && earFn) { const e = earFn(p); g *= e.gain; pn = e.pan; }
  if (g < 0.01) return;
  const s = AC.createBufferSource(); s.buffer = list[Math.floor(Math.random() * list.length)];
  s.playbackRate.value = rate * rnd(0.94, 1.06);
  const gn = AC.createGain(); gn.gain.value = g;
  const sp = AC.createStereoPanner ? AC.createStereoPanner() : null;
  if (sp) { sp.pan.value = pn; s.connect(gn); gn.connect(sp); sp.connect(sfxBus); }
  else { s.connect(gn); gn.connect(sfxBus); }
  const sv = AC.createGain(); sv.gain.value = send; gn.connect(sv); sv.connect(sfxSend);
  active[name] = (active[name] || 0) + 1;
  s.onended = () => { active[name]--; };
  s.start();
}
// big bangs push the music down for a moment so you really hear them
function duck(amount, time) {
  if (!musicGain) return;
  const t = AC.currentTime; musicGain.gain.cancelScheduledValues(t);
  musicGain.gain.setTargetAtTime(0.42 * (1 - amount), t, 0.02); musicGain.gain.setTargetAtTime(0.42, t + time, 0.4);
}

export const SFX = {
  shoot: () => play('shoot'),
  hit: (p) => play('hit', p),
  boom: (p) => play('boom', p),
  big: (p) => { play('big', p); duck(0.45, 0.6); },
  zap: (p) => play('zap', p),
  dive: (p) => play('dive', p),
  hurt: () => { play('hurt'); duck(0.5, 0.8); },
  wave: () => play('wave'),
  power: () => play('power'),
  launch: () => play('launch'),
  roar: (p) => { play('roar', p); duck(0.4, 1.5); },
  braam: () => { play('braam'); duck(0.6, 2.5); },
  over: () => play('over'),
  firework: (p) => play('firework', p),
  distant: (volume) => play('distant', null, volume, rnd(0.8, 1.1)),
  pickup: () => play('pickup'),
  shotgun: () => play('shotgun'),
  lightning: () => play('lightning'),
  swarm: () => play('swarm'),
  shield: () => play('shield'),
  nova: () => { play('nova'); duck(0.6, 1.2); },
  slowmo: () => play('slowmo'),
  powerdown: () => play('powerdown'),
  // the mega beam hums for as long as you hold fire
  beam(on) {
    if (on && !beamSrc) {
      if (!AC || muted || AC.state !== 'running' || !BUF.beam || !BUF.beam.length) return;
      beamSrc = AC.createBufferSource(); beamSrc.buffer = BUF.beam[0]; beamSrc.loop = true;
      beamGain = AC.createGain(); beamGain.gain.value = 0; beamGain.gain.setTargetAtTime(MIX.beam[0], AC.currentTime, 0.03);
      beamSrc.connect(beamGain); beamGain.connect(sfxBus);
      const sv = AC.createGain(); sv.gain.value = MIX.beam[1]; beamGain.connect(sv); sv.connect(sfxSend);
      beamSrc.start();
    } else if (!on && beamSrc) {
      beamGain.gain.setTargetAtTime(0, AC.currentTime, 0.04);
      try { beamSrc.stop(AC.currentTime + 0.3); } catch (e) {}
      beamSrc = null; beamGain = null;
    }
  },
};
let beamSrc = null, beamGain = null;

// ============================================================
//  EPIC MUSIC: D minor, 96 beats per minute, 4-bar loop  Dm - Bb - F - C
//  level 0 = calm (title), 1 = battle, 2 = BOSS FIGHT
// ============================================================
const BPM = 96, BEAT = 60 / BPM, STEP = BEAT / 4, BAR = BEAT * 4;
const CHORDS = [
  { root: 0, pad: [0, 3, 7], top: 7 },      // D minor
  { root: -4, pad: [-4, 0, 3], top: 8 },    // B flat
  { root: 3, pad: [-2, 3, 7], top: 10 },    // F
  { root: -2, pad: [-2, 2, 5], top: 14 },   // C
];
// French horn melody for the boss fight: [beat in the loop, note (semitones from D4), length in beats]
const MELODY = [[0, 0, 1.5], [1.5, 3, 0.5], [2, 7, 2], [4, 5, 1], [5, 3, 1], [6, 0, 2], [8, 3, 1.5], [9.5, 5, 0.5], [10, 7, 2], [12, 10, 2], [14, 7, 1], [15, 5, 1]];
const ACCENT = [1, 0.45, 0.6, 1, 0.45, 0.6, 1, 0.45, 1, 0.45, 0.6, 1, 0.45, 0.6, 1, 0.7];
const LEVELS = [
  { pad: 0.75, choir: 0.5, ost: 0, drum: 0, brass: 0 },
  { pad: 0.55, choir: 0.35, ost: 0.6, drum: 0.65, brass: 0.35 },
  { pad: 0.65, choir: 0.6, ost: 0.9, drum: 1, brass: 0.85 },
];
let musicOn = false, level = 0, step = 0, nextT = 0, timer = null, layer = null;

function note(name, semis, t, len, v, bus, att = 0.01, rel = 0.3) {
  const b = BUF[name] && BUF[name][0]; if (!b) return;
  const s = AC.createBufferSource(); s.buffer = b; s.playbackRate.value = Math.pow(2, semis / 12);
  const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att);
  g.gain.setValueAtTime(v, t + len); g.gain.linearRampToValueAtTime(0, t + len + rel);
  s.connect(g); g.connect(bus); s.start(t); s.stop(t + len + rel + 0.05);
}
function schedule(st, t) {
  const bar = Math.floor(st / 16), s = st % 16, ch = CHORDS[bar], L = layer;
  if (s === 0) {
    ch.pad.forEach(n => note('str', n, t, BAR, 0.3, L.pad, 0.35, 0.9));
    ch.pad.forEach(n => note('str', n - 12, t, BAR, 0.18, L.pad, 0.35, 0.9));
    note('choir', ch.top, t, BAR, 0.35, L.choir, 0.5, 1.0);
    if (bar === 3) note('swell', 0, t, BAR - 0.05, 0.25, L.drum, 0.01, 0.05);
    if (bar === 0) note('timp', 0, t, 2, 0.7, L.drum, 0.005, 0.5);
  }
  // galloping strings
  note('ost', ch.root + (s === 14 ? 12 : 0), t, STEP * 0.9, 0.38 * ACCENT[s], L.ost, 0.004, 0.08);
  // war drums
  const big = level >= 2 ? [0, 3, 6, 8, 10, 11, 14] : [0, 6, 8];
  if (big.includes(s)) note('taiko', rnd(-0.4, 0.4), t, 1.2, s === 0 ? 0.9 : 0.6, L.drum, 0.002, 0.3);
  else if ((level >= 2 && s % 2 === 0) || (s === 4 || s === 12)) note('drum', rnd(-0.5, 0.5), t, 0.3, 0.3, L.drum, 0.002, 0.1);
  if (bar === 3 && s >= 12) note('drum', 2 + (s - 12), t, 0.25, 0.4, L.drum, 0.002, 0.1);
  // brass hits
  if (s === 0 && (level >= 2 || bar === 0)) ch.pad.forEach(n => note('brass', n, t, BEAT * 1.2, 0.3, L.brass, 0.03, 0.4));
  if (level >= 2 && s === 10) ch.pad.forEach(n => note('brass', n, t, BEAT * 0.5, 0.25, L.brass, 0.02, 0.2));
  // horn melody in the boss fight
  if (level >= 2) for (const [b, n, len] of MELODY) if (Math.round(b * 4) === bar * 16 + s) note('horn', n, t, len * BEAT * 0.95, 0.38, L.brass, 0.06, 0.25);
}
function tick() {
  if (!AC || !musicOn) return;
  if (nextT < AC.currentTime - 0.05) nextT = AC.currentTime + 0.05;
  while (nextT < AC.currentTime + 0.7) { schedule(step, nextT); step = (step + 1) % 64; nextT += STEP; }
}
function setLayers(l, fade) {
  const t = AC.currentTime;
  for (const k in LEVELS[l]) layer[k].gain.setTargetAtTime(LEVELS[l][k], t, fade);
}
export const Music = {
  start() {
    if (!AC || musicOn) return;
    if (!BUF.str || !BUF.choir || !BUF.taiko) { renderAll() && rendering.then(() => Music.start()); return; }
    layer = {};
    for (const k of ['pad', 'choir', 'ost', 'drum', 'brass']) { layer[k] = AC.createGain(); layer[k].gain.value = 0; layer[k].connect(musicBus); }
    musicOn = true; step = 0; nextT = AC.currentTime + 0.1;
    setLayers(level, 0.5);
    timer = setInterval(tick, 50); tick();
  },
  setLevel(l) {
    level = l;
    if (layer) setLayers(l, l === 2 ? 0.3 : 1.2);
  },
  // quieter while paused
  pause(p) { if (musicBus) musicBus.gain.setTargetAtTime(p ? 0.3 : 1, AC.currentTime, 0.2); },
};

// for automated tests: how loud is the mix right now, and are the sounds ready?
export function audioDebug() {
  if (!analyser) return { ready: Object.keys(BUF).length, state: 'none' };
  const d = new Float32Array(analyser.fftSize); analyser.getFloatTimeDomainData(d);
  let pk = 0, ss = 0; for (const x of d) { pk = Math.max(pk, Math.abs(x)); ss += x * x; }
  return { ready: Object.keys(BUF).length, state: AC.state, peak: pk, rms: Math.sqrt(ss / d.length), music: musicOn, level };
}
export function audioTap() { const d = AC.createMediaStreamDestination(); master.connect(d); return d.stream; }
