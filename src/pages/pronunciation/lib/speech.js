let worker = null;
let nextId = 1;
const pending = new Map();

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('./espeak.worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = (e) => {
    const p = pending.get(e.data.id);
    if (!p) return;
    pending.delete(e.data.id);
    if (e.data.ok) p.resolve(e.data);
    else p.reject(new Error(e.data.error));
  };
  worker.onerror = (e) => {
    for (const p of pending.values()) p.reject(new Error(e.message || 'Speech engine crashed'));
    pending.clear();
    worker?.terminate();
    worker = null;
  };
  return worker;
}

function request(body) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    getWorker().postMessage({ ...body, id });
  });
}

const voiceArg = (s) => (s.variant ? `${s.voice}+${s.variant}` : s.voice);

/** Starts downloading/compiling the engine so the first play is quick. */
export const warmUp = () => request({ type: 'warmup' }).then(() => undefined);

/** Synthesizes an eSpeak phoneme string (the inside of `[[ ]]`) to WAV bytes. */
export async function synthPhonemes(phonemes, s) {
  const r = await request({
    type: 'synth',
    input: `[[${phonemes}]]`,
    voice: voiceArg(s),
    speed: s.speed,
    pitch: s.pitch,
  });
  return r.wav;
}

/** Synthesizes ordinary text (used for example words) to WAV bytes. */
export async function synthText(text, s) {
  // Strip anything eSpeak would read as markup.
  const clean = text.replace(/[[\]<>]/g, ' ');
  const r = await request({ type: 'synth', input: clean, voice: voiceArg(s), speed: s.speed, pitch: s.pitch });
  return r.wav;
}

/** Asks eSpeak how it would pronounce some text, as IPA. */
export async function textToIpa(text, voice) {
  const r = await request({ type: 'ipa', text: text.replace(/[[\]<>]/g, ' '), voice });
  return r.ipa ?? '';
}

// ── Playback ─────────────────────────────────────────────────────

let current = null;
let currentUrl = null;

export function stopAudio() {
  if (current) {
    current.pause();
    current.onended = current.onerror = null;
  }
  if (currentUrl) URL.revokeObjectURL(currentUrl);
  current = null;
  currentUrl = null;
}

/** Plays a WAV buffer or a URL; resolves when playback ends (or is interrupted). */
export function play(source) {
  stopAudio();
  const url = typeof source === 'string' ? source : URL.createObjectURL(new Blob([source], { type: 'audio/wav' }));
  if (typeof source !== 'string') currentUrl = url;
  const audio = new Audio(url);
  current = audio;
  return new Promise((resolve, reject) => {
    audio.onended = () => resolve();
    audio.onerror = () => reject(new Error('Could not play audio'));
    audio.onpause = () => resolve();
    audio.play().catch(reject);
  });
}

export function downloadWav(wav, filename) {
  const url = URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
