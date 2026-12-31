/**
 * Wonderhop Procedural Web Audio Engine — self-contained, zero-asset, zero-dep.
 * Reproduces the exact master compressor chain, 3.2s stereo convolution reverb,
 * 64-voice cap, FM bells/marimba/rhodes/pulse voices, hover throttle, and 19 SFX.
 */

const STORAGE_MUTE = "wonderhop.muted";
const STORAGE_VOLUME = "wonderhop.volume";

const MASTER_BASE = 0.42;
const SFX_BUS_GAIN = 0.75;
const SFX_FORE_SEND = 0.15;
const SFX_DISTANT_DRY = 0.35;
const SFX_DISTANT_SEND = 1.1;
const REVERB_RETURN = 0.55;
const REVERB_SECONDS = 3.2;
const REVERB_PREDELAY = 0.018;
const MAX_VOICES = 64;
const ZERO_GAIN = 1e-4;

export type WonderhopSfx =
  | "click" | "hover" | "type" | "confirm" | "error" | "copy"
  | "panelOpen" | "panelClose" | "count" | "timerTick" | "timerBeat"
  | "perfect" | "excellent" | "good" | "ok" | "miss" | "timeout"
  | "newBest" | "fanfare";

interface Atelier { ctx: AudioContext; noise: AudioBuffer; pulse: PeriodicWave; }
interface Buses { pres: GainNode; loin: GainNode; }
interface AudioEngine { ctx: AudioContext; atelier: Atelier; master: GainNode; buses: Buses; }

let muteState = readStoredMute();
let volumeState = readStoredVolume();
let activeVoices = 0;
let chronoToggle = false;
let lastHoverAt = 0;
let engine: AudioEngine | null = null;
let visibilityBound = false;

function readStoredMute(): boolean {
  try { return globalThis.localStorage?.getItem(STORAGE_MUTE) === "1"; } catch { return false; }
}
function readStoredVolume(): number {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_VOLUME);
    const n = raw == null ? NaN : Number(raw);
    return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 1;
  } catch { return 1; }
}
function masterGainTarget(): number { return MASTER_BASE * volumeState * volumeState; }
function isHidden(): boolean { return typeof document !== "undefined" && document.visibilityState === "hidden"; }
function midiToFreq(midi: number): number { return 440 * 2 ** ((midi - 69) / 12); }
function stopSafe(src: AudioScheduledSourceNode, when: number): void { try { src.stop(when); } catch { /* noop */ } }

function registerVoice(src: AudioScheduledSourceNode, nodes: AudioNode[]): void {
  activeVoices++;
  src.onended = () => {
    activeVoices = Math.max(0, activeVoices - 1);
    for (const node of nodes) { try { node.disconnect(); } catch { /* noop */ } }
  };
}

function percEnvelope(param: AudioParam, t: number, gain: number, attack: number, decay: number): number {
  param.setValueAtTime(ZERO_GAIN, t);
  param.exponentialRampToValueAtTime(Math.max(ZERO_GAIN, gain), t + attack);
  param.exponentialRampToValueAtTime(ZERO_GAIN, t + attack + decay);
  param.setValueAtTime(0, t + attack + decay + 0.005);
  return t + attack + decay + 0.01;
}

function startNoise(a: Atelier, t: number, stopAt: number): AudioBufferSourceNode {
  const src = a.ctx.createBufferSource();
  src.buffer = a.noise;
  src.loop = true;
  src.start(t, Math.random() * (a.noise.duration - 0.3));
  stopSafe(src, stopAt);
  return src;
}

function playTone(
  a: Atelier, dest: AudioNode, t: number,
  s: { type?: OscillatorType; f: number; f2?: number; glide?: number; attack?: number; decay: number; gain: number; lowpass?: number },
): void {
  if (activeVoices >= MAX_VOICES) return;
  const osc = a.ctx.createOscillator();
  osc.type = s.type ?? "sine";
  osc.frequency.setValueAtTime(s.f, t);
  if (s.f2 !== undefined) osc.frequency.exponentialRampToValueAtTime(s.f2, t + (s.glide ?? s.decay));
  const g = a.ctx.createGain();
  const end = percEnvelope(g.gain, t, s.gain, s.attack ?? 0.004, s.decay);
  const nodes: AudioNode[] = [osc, g];
  if (s.lowpass) {
    const lp = a.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = s.lowpass;
    osc.connect(lp).connect(g);
    nodes.push(lp);
  } else {
    osc.connect(g);
  }
  g.connect(dest);
  osc.start(t);
  stopSafe(osc, end);
  registerVoice(osc, nodes);
}

function playNoise(
  a: Atelier, dest: AudioNode, t: number,
  s: { type: BiquadFilterType; f: number; f2?: number; q?: number; attack: number; hold?: number; release: number; gain: number },
): void {
  if (activeVoices >= MAX_VOICES) return;
  const hold = s.hold ?? 0;
  const end = t + s.attack + hold + s.release + 0.02;
  const src = startNoise(a, t, end);
  const filter = a.ctx.createBiquadFilter();
  filter.type = s.type;
  filter.Q.value = s.q ?? 1;
  filter.frequency.setValueAtTime(s.f, t);
  if (s.f2 !== undefined) filter.frequency.exponentialRampToValueAtTime(s.f2, t + s.attack + hold + s.release);
  const g = a.ctx.createGain();
  g.gain.setValueAtTime(ZERO_GAIN, t);
  g.gain.exponentialRampToValueAtTime(s.gain, t + s.attack);
  g.gain.setValueAtTime(s.gain, t + s.attack + hold);
  g.gain.exponentialRampToValueAtTime(ZERO_GAIN, t + s.attack + hold + s.release);
  src.connect(filter).connect(g).connect(dest);
  registerVoice(src, [src, filter, g]);
}

function playFm(
  a: Atelier, dest: AudioNode, t: number, midi: number, vel: number,
  p: { ratio: number; index: number; indexDecay: number; attack: number; decay: number; gain: number; beat?: number },
): void {
  if (activeVoices >= MAX_VOICES) return;
  const freq = midiToFreq(midi);
  const out = a.ctx.createGain();
  const end = percEnvelope(out.gain, t, p.gain * vel, p.attack, p.decay);
  const mod = a.ctx.createOscillator();
  mod.frequency.value = freq * p.ratio;
  const modGain = a.ctx.createGain();
  modGain.gain.setValueAtTime(freq * p.index, t);
  modGain.gain.exponentialRampToValueAtTime(Math.max(0.01, freq * p.index * 0.02), t + p.indexDecay);
  mod.connect(modGain);
  const car = a.ctx.createOscillator();
  car.frequency.value = freq;
  car.detune.value = (Math.random() - 0.5) * 6;
  modGain.connect(car.frequency);
  car.connect(out);
  const nodes: AudioNode[] = [out, mod, modGain, car];
  if (p.beat) {
    const det = a.ctx.createOscillator();
    det.frequency.value = freq + p.beat;
    const dg = a.ctx.createGain();
    dg.gain.value = 0.5;
    modGain.connect(det.frequency);
    det.connect(dg).connect(out);
    det.start(t);
    stopSafe(det, end);
    nodes.push(det, dg);
  }
  out.connect(dest);
  mod.start(t);
  car.start(t);
  stopSafe(mod, end);
  stopSafe(car, end);
  registerVoice(car, nodes);
}

const FM_MARIMBA  = { ratio: 4,   index: 0.7, indexDecay: 0.05, attack: 0.003, decay: 0.6, gain: 0.14 };
const FM_CRYSTAL  = { ratio: 4,   index: 1.2, indexDecay: 0.8,  attack: 0.004, decay: 2.6, gain: 0.07 };
const FM_CARILLON = { ratio: 3.5, index: 2.0, indexDecay: 1.4,  attack: 0.003, decay: 3.8, gain: 0.06, beat: 1.3 };
const FM_RHODES   = { ratio: 1,   index: 0.9, indexDecay: 0.6,  attack: 0.006, decay: 1.9, gain: 0.11, beat: 0.7 };

function playPulseChip(a: Atelier, dest: AudioNode, t: number, midi: number, vel: number): void {
  if (activeVoices >= MAX_VOICES) return;
  const osc = a.ctx.createOscillator();
  osc.setPeriodicWave(a.pulse);
  osc.frequency.value = midiToFreq(midi);
  const lp = a.ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 3500;
  const g = a.ctx.createGain();
  const end = percEnvelope(g.gain, t, 0.05 * vel, 0.004, 0.09);
  osc.connect(lp).connect(g).connect(dest);
  osc.start(t);
  stopSafe(osc, end);
  registerVoice(osc, [osc, lp, g]);
}

function playTick(a: Atelier, dest: AudioNode, t: number, freqHz: number, vel: number): void {
  playNoise(a, dest, t, { type: "bandpass", f: Math.min(16000, 4200 * (freqHz / 440)), q: 9, attack: 0.0005, release: 0.018, gain: 0.5 * vel });
}

function playKick(a: Atelier, dest: AudioNode, t: number, f: number, vel: number): void {
  playTone(a, dest, t, { f: f * 3, f2: f * 0.85, glide: 0.035, attack: 0.003, decay: 0.32, gain: 0.5 * vel });
}

const SFX_MAP: Record<WonderhopSfx, (a: Atelier, b: Buses, t: number) => void> = {
  click: (a, b, t) => playTone(a, b.pres, t, { type: "triangle", f: 1300, f2: 850, glide: 0.03, attack: 0.001, decay: 0.04, gain: 0.05 }),
  hover: (a, b, t) => playTone(a, b.pres, t, { f: 2400, attack: 0.001, decay: 0.02, gain: 0.012 }),
  type: (a, b, t) => playTick(a, b.pres, t, 330 + Math.random() * 200, 0.12),
  confirm: (a, b, t) => { playFm(a, b.pres, t, 81, 0.6, FM_CRYSTAL); playFm(a, b.pres, t + 0.07, 86, 0.7, FM_CRYSTAL); },
  error: (a, b, t) => {
    playTone(a, b.pres, t, { type: "square", f: 196, attack: 0.004, decay: 0.09, gain: 0.05, lowpass: 900 });
    playTone(a, b.pres, t + 0.11, { type: "square", f: 185, attack: 0.004, decay: 0.12, gain: 0.05, lowpass: 800 });
  },
  copy: (a, b, t) => {
    playTone(a, b.pres, t, { f: 880, f2: 1320, glide: 0.04, attack: 0.002, decay: 0.06, gain: 0.035 });
    playTone(a, b.pres, t + 0.08, { f: 1320, attack: 0.002, decay: 0.08, gain: 0.03 });
  },
  panelOpen: (a, b, t) => {
    playNoise(a, b.pres, t, { type: "bandpass", f: 600, f2: 2000, q: 1, attack: 0.06, release: 0.12, gain: 0.035 });
    playFm(a, b.pres, t + 0.05, 81, 0.3, FM_MARIMBA);
  },
  panelClose: (a, b, t) => {
    playNoise(a, b.pres, t, { type: "bandpass", f: 2000, f2: 600, q: 1, attack: 0.04, release: 0.12, gain: 0.03 });
    playFm(a, b.pres, t + 0.04, 74, 0.25, FM_MARIMBA);
  },
  count: (a, b, t) => {
    let w = t;
    for (let n = 0; n < 10; n++) {
      playTone(a, b.pres, w, { type: "triangle", f: 900 * 2 ** (n / 14), attack: 0.001, decay: 0.025, gain: 0.018 });
      w += 0.07 - n * 0.004;
    }
  },
  timerTick: (a, b, t) => { chronoToggle = !chronoToggle; playTick(a, b.pres, t, chronoToggle ? 560 : 470, 0.45); },
  timerBeat: (a, b, t) => { playKick(a, b.pres, t, 58, 0.55); playKick(a, b.pres, t + 0.17, 50, 0.38); },
  perfect: (a, b, t) => {
    playTone(a, b.pres, t, { f: 98, f2: 46, glide: 0.35, attack: 0.003, decay: 0.5, gain: 0.16 });
    playNoise(a, b.pres, t, { type: "lowpass", f: 900, f2: 200, q: 0.7, attack: 0.002, release: 0.25, gain: 0.05 });
    [74, 78, 81, 86, 90, 93, 98].forEach((m, i) => {
      const w = t + 0.05 + i * 0.055;
      playFm(a, b.pres, w, m, 0.75, FM_MARIMBA);
      playFm(a, b.pres, w, m + 12, 0.3, FM_CRYSTAL);
      playPulseChip(a, b.pres, w, m, 0.35);
    });
    for (const m of [74, 78, 81, 86]) playFm(a, b.pres, t + 0.44, m, 0.55, FM_RHODES);
    playFm(a, b.loin, t + 0.44, 86, 0.5, FM_CARILLON);
    playNoise(a, b.loin, t + 0.3, { type: "bandpass", f: 1500, f2: 11000, q: 2, attack: 0.25, release: 0.9, gain: 0.04 });
    const sp = [86, 88, 90, 93, 95, 98, 100, 102, 105, 107];
    for (let i = 0; i < 14; i++) {
      playFm(a, b.loin, t + 0.5 + i * 0.075 + Math.random() * 0.04, sp[Math.floor(Math.random() * sp.length)], Math.max(0.08, 0.32 - i * 0.016), FM_CRYSTAL);
    }
  },
  excellent: (a, b, t) => {
    [74, 78, 81, 86].forEach((m, i) => playFm(a, b.pres, t + i * 0.07, m, 0.75, FM_MARIMBA));
    playFm(a, b.pres, t + 0.21, 98, 0.32, FM_CRYSTAL);
    playFm(a, b.loin, t + 0.28, 93, 0.3, FM_CARILLON);
  },
  good: (a, b, t) => {
    [74, 78, 81].forEach((m, i) => playFm(a, b.pres, t + i * 0.08, m, 0.75, FM_MARIMBA));
    playFm(a, b.pres, t + 0.16, 93, 0.3, FM_CRYSTAL);
  },
  ok: (a, b, t) => { playFm(a, b.pres, t, 71, 0.55, FM_RHODES); playFm(a, b.pres, t + 0.14, 69, 0.5, FM_RHODES); },
  miss: (a, b, t) => {
    playTone(a, b.pres, t, { type: "triangle", f: midiToFreq(65), attack: 0.01, decay: 0.16, gain: 0.11, lowpass: 1600 });
    playTone(a, b.pres, t + 0.17, { type: "triangle", f: midiToFreq(62), f2: midiToFreq(59), glide: 0.4, attack: 0.01, decay: 0.45, gain: 0.11, lowpass: 1200 });
  },
  timeout: (a, b, t) => { playTick(a, b.pres, t, 520, 0.8); playTick(a, b.pres, t + 0.16, 380, 0.8); playFm(a, b.loin, t + 0.34, 57, 0.9, FM_CARILLON); },
  newBest: (a, b, t) => {
    [74, 78, 81, 86, 90].forEach((m, i) => playFm(a, b.pres, t + i * 0.06, m, 0.7, FM_MARIMBA));
    playFm(a, b.pres, t + 0.3, 98, 0.4, FM_CRYSTAL);
    playFm(a, b.loin, t + 0.32, 93, 0.4, FM_CARILLON);
  },
  fanfare: (a, b, t) => {
    [69, 74, 78, 81].forEach((m, i) => playFm(a, b.pres, t + i * 0.13, m, 0.6, FM_RHODES));
    playFm(a, b.loin, t + 0.55, 86, 0.45, FM_CRYSTAL);
  },
};

function createImpulse(ctx: BaseAudioContext): AudioBuffer {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * REVERB_SECONDS);
  const predelay = Math.floor(sr * REVERB_PREDELAY);
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let smooth = 0;
    for (let i = predelay; i < len; i++) {
      const t = (i - predelay) / sr;
      smooth += (0.85 - (t / REVERB_SECONDS) * 0.7) * (Math.random() * 2 - 1 - smooth);
      data[i] = smooth * Math.exp((-6.9 * t) / REVERB_SECONDS);
    }
  }
  return buf;
}

function createPulseWave(ctx: BaseAudioContext): PeriodicWave {
  const real = new Float32Array(32);
  const imag = new Float32Array(32);
  for (let i = 1; i < 32; i++) {
    const k = (2 / (i * Math.PI)) * Math.sin(Math.PI * i * 0.25);
    real[i] = k * Math.cos(Math.PI * i * 0.25);
    imag[i] = k * Math.sin(Math.PI * i * 0.25);
  }
  return ctx.createPeriodicWave(real, imag);
}

function createEngine(): AudioEngine | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
  const Ctor = w.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return null;
  let ctx: AudioContext;
  try { ctx = new Ctor({ latencyHint: "interactive" }); } catch { ctx = new Ctor(); }

  const master = ctx.createGain();
  master.gain.value = muteState ? 0 : masterGainTarget();
  const comp1 = ctx.createDynamicsCompressor();
  comp1.threshold.value = -20; comp1.knee.value = 12; comp1.ratio.value = 3; comp1.attack.value = 0.01; comp1.release.value = 0.3;
  const comp2 = ctx.createDynamicsCompressor();
  comp2.threshold.value = -4; comp2.knee.value = 0; comp2.ratio.value = 20; comp2.attack.value = 0.002; comp2.release.value = 0.12;
  master.connect(comp1).connect(comp2).connect(ctx.destination);

  const reverb = ctx.createConvolver();
  reverb.buffer = createImpulse(ctx);
  const revRet = ctx.createGain();
  revRet.gain.value = REVERB_RETURN;
  reverb.connect(revRet).connect(master);

  const pres = ctx.createGain(); pres.gain.value = SFX_BUS_GAIN; pres.connect(master);
  const presSend = ctx.createGain(); presSend.gain.value = SFX_FORE_SEND; pres.connect(presSend).connect(reverb);

  const loin = ctx.createGain(); loin.gain.value = SFX_BUS_GAIN;
  const loinDry = ctx.createGain(); loinDry.gain.value = SFX_DISTANT_DRY; loin.connect(loinDry).connect(master);
  const loinSend = ctx.createGain(); loinSend.gain.value = SFX_DISTANT_SEND; loin.connect(loinSend).connect(reverb);

  const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 2), ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  return { ctx, atelier: { ctx, noise, pulse: createPulseWave(ctx) }, master, buses: { pres, loin } };
}

export function unlockAudio(): void {
  if (typeof window === "undefined") return;
  if (!engine) {
    engine = createEngine();
    if (!engine) return;
    if (!visibilityBound && typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (!engine) return;
        if (isHidden()) engine.ctx.suspend().catch(() => {});
        else if (!muteState) engine.ctx.resume().catch(() => {});
      });
      visibilityBound = true;
    }
  }
  if (!muteState && !isHidden() && engine.ctx.state !== "running") engine.ctx.resume().catch(() => {});
}

export function playSfx(name: WonderhopSfx | string, offsetMs = 0): void {
  if (!engine || muteState || isHidden() || engine.ctx.state === "closed") return;
  if (name === "hover") {
    const nowMs = performance.now();
    if (nowMs - lastHoverAt < 80) return;
    lastHoverAt = nowMs;
  }
  const fn = SFX_MAP[name as WonderhopSfx];
  if (!fn) return;
  try { fn(engine.atelier, engine.buses, engine.ctx.currentTime + Math.max(0, offsetMs) / 1000); } catch { /* noop */ }
}

export function setMuted(next: boolean): void {
  muteState = Boolean(next);
  try { globalThis.localStorage?.setItem(STORAGE_MUTE, muteState ? "1" : "0"); } catch { /* noop */ }
  if (!engine) return;
  const now = engine.ctx.currentTime;
  engine.master.gain.cancelScheduledValues(now);
  engine.master.gain.setValueAtTime(engine.master.gain.value, now);
  if (muteState) {
    engine.master.gain.linearRampToValueAtTime(0, now + 0.15);
    window.setTimeout(() => { if (muteState && engine) engine.ctx.suspend().catch(() => {}); }, 200);
  } else {
    if (!isHidden()) engine.ctx.resume().catch(() => {});
    engine.master.gain.linearRampToValueAtTime(masterGainTarget(), now + 0.3);
  }
}

export function isMuted(): boolean { return muteState; }

export function setVolume(unit: number): void {
  volumeState = Math.min(1, Math.max(0, Number.isFinite(unit) ? unit : 1));
  try { globalThis.localStorage?.setItem(STORAGE_VOLUME, String(Math.round(volumeState * 100) / 100)); } catch { /* noop */ }
  if (!engine || muteState) return;
  engine.master.gain.setTargetAtTime(masterGainTarget(), engine.ctx.currentTime, 0.04);
}

export function getVolume(): number { return volumeState; }
