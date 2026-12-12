import { useEffect } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { SettingsProvider, VARIANTS, useSettings } from './lib/settings';
import { useEngineState } from './lib/useSpeech';
import './pronunciation.css';

const IPA_FONT_HREF = 'https://fonts.googleapis.com/css2?family=Gentium+Plus:wght@400;700&display=swap';

/** Loads an IPA-friendly serif only while this section is in use. */
function useIpaFont() {
  useEffect(() => {
    if (document.querySelector(`link[href="${IPA_FONT_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = IPA_FONT_HREF;
    document.head.appendChild(link);
  }, []);
}

const engineTitle = {
  cold: 'Speech engine not loaded',
  loading: 'Loading speech engine…',
  ready: 'Speech engine ready',
  error: 'Speech engine failed to load',
};

function VoiceControls() {
  const { settings, update } = useSettings();
  const engine = useEngineState();
  return (
    <div className="voice-controls">
      <label className="control">
        <span>Voice</span>
        <select value={settings.voice} onChange={(e) => update({ voice: e.target.value })}>
          <option value="en-us">US English</option>
          <option value="en-gb">UK English</option>
        </select>
      </label>
      <label className="control">
        <span>Style</span>
        <select value={settings.variant} onChange={(e) => update({ variant: e.target.value })}>
          {VARIANTS.map((v) => (
            <option key={v.value} value={v.value}>
              {v.label}
            </option>
          ))}
        </select>
      </label>
      <label className="control">
        <span>Speed</span>
        <input
          type="range"
          min={70}
          max={220}
          step={10}
          value={settings.speed}
          onChange={(e) => update({ speed: Number(e.target.value) })}
          aria-valuetext={`${settings.speed} words per minute`}
        />
      </label>
      <span className={`engine engine-${engine}`} title={engineTitle[engine]} aria-label={engineTitle[engine]} />
    </div>
  );
}

export default function PronunciationLayout() {
  useIpaFont();
  return (
    <SettingsProvider>
      <div className="pron">
        <div className="container">
          <div className="page-header pron-header">
            <div className="breadcrumb">
              <Link to="/resources">Resources</Link>
              <span>›</span>
              <span>Pronunciation</span>
            </div>
            <h1>Pronunciation Playground</h1>
            <p>
              Look up any English word to get its IPA transcription and pronunciation, then click a sound to swap it.
              For example, turn the long <span className="ipa-inline">ɑː</span> of <em>father</em> into the short{' '}
              <span className="ipa-inline">æ</span> of <em>cat</em>, and hear the result.
            </p>
          </div>

          <div className="pron-toolbar">
            <nav className="pron-tabs" aria-label="Pronunciation pages">
              <NavLink to="/resources/pronunciation" end className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
                Word lookup
              </NavLink>
              <NavLink to="/resources/pronunciation/chart" className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
                Sound chart
              </NavLink>
            </nav>
            <VoiceControls />
          </div>

          <Outlet />

          <p className="pron-credits">
            Speech by <a href="https://github.com/espeak-ng/espeak-ng">eSpeak NG</a> running in your browser
            (WebAssembly). Definitions, transcriptions and recordings from the{' '}
            <a href="https://dictionaryapi.dev/">Free Dictionary API</a> (Wiktionary).
          </p>
        </div>
      </div>
    </SettingsProvider>
  );
}
