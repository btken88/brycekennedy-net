import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useSettings } from './settings';
import { play, synthPhonemes, synthText, warmUp } from './speech';

let engineState = 'cold';
const listeners = new Set();
const setEngine = (s) => {
  engineState = s;
  listeners.forEach((l) => l());
};

/** Starts loading the WASM engine once; safe to call repeatedly. */
export function ensureEngine() {
  if (engineState === 'loading' || engineState === 'ready') return;
  setEngine('loading');
  warmUp().then(
    () => setEngine('ready'),
    () => setEngine('error'),
  );
}

export function useEngineState() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => engineState,
  );
}

/**
 * Speech helpers bound to the current voice settings. `busy` holds a key
 * identifying what is currently being synthesized/played, so buttons can
 * show a playing state.
 */
export function useSpeech() {
  const { settings } = useSettings();
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const token = useRef(0);

  useEffect(() => ensureEngine(), []);

  const run = useCallback(async (key, job) => {
    const my = ++token.current;
    setBusy(key);
    setError(null);
    try {
      await job();
    } catch (e) {
      if (my === token.current) setError(e instanceof Error ? e.message : String(e));
    } finally {
      if (my === token.current) setBusy(null);
    }
  }, []);

  const playPhonemes = useCallback(
    (key, phonemes) => run(key, async () => play(await synthPhonemes(phonemes, settings))),
    [run, settings],
  );
  const playText = useCallback(
    (key, text) => run(key, async () => play(await synthText(text, settings))),
    [run, settings],
  );
  const playUrl = useCallback((key, url) => run(key, () => play(url)), [run]);
  /** Plays several phoneme strings back to back. */
  const playSequence = useCallback(
    (key, items) =>
      run(key, async () => {
        const my = token.current;
        const wavs = await Promise.all(items.map((p) => synthPhonemes(p, settings)));
        for (const [i, wav] of wavs.entries()) {
          if (token.current !== my) return;
          await play(wav);
          if (i < wavs.length - 1) await new Promise((r) => setTimeout(r, 350));
        }
      }),
    [run, settings],
  );

  return { busy, error, playPhonemes, playText, playUrl, playSequence, settings };
}
