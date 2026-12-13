import { createContext, useCallback, useContext, useMemo, useState } from 'react';
const KEY = 'pronunciation-playground:settings';
const DEFAULTS = { voice: 'en-us', variant: '', speed: 140, pitch: 50 };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    /* storage unavailable */
  }
  return DEFAULTS;
}

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(load);
  const update = useCallback((patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }, []);
  const value = useMemo(() => ({ settings, update }), [settings, update]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}

export const VARIANTS = [
  { value: '', label: 'Default' },
  { value: 'f3', label: 'Female' },
  { value: 'm3', label: 'Male (deeper)' },
  { value: 'whisper', label: 'Whisper' },
];
