import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PhonemePalette from './components/PhonemePalette';
import { WordNotFoundError, lookUp } from './lib/dictionary';
import { newUid, tokenize, tokensToEspeak, tokensToIpa } from './lib/ipa';
import { PHONEME_BY_IPA } from './lib/phonemes';
import { downloadWav, synthPhonemes, textToIpa } from './lib/speech';
import { PlayIcon } from './components/Icons';
import { useSpeech } from './lib/useSpeech';
import { trackEvent } from '../../analytics';

const END = '__end';
const SAMPLE_WORDS = ['water', 'father', 'tomato', 'schedule', 'either', 'caramel', 'route', 'thought'];

export default function LookupPage() {
  const [params, setParams] = useSearchParams();
  const word = (params.get('w') ?? '').trim();
  const [query, setQuery] = useState(word);
  const { busy, error: speechError, playPhonemes, playUrl, playSequence, settings } = useSpeech();

  const [entry, setEntry] = useState(null);
  const [dictError, setDictError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [espeak, setEspeak] = useState(null);
  const [sourceId, setSourceId] = useState(null);

  const [original, setOriginal] = useState([]);
  const [tokens, setTokens] = useState([]);
  const [selected, setSelected] = useState(null);
  const [mode, setMode] = useState('replace');
  const [autoPlay, setAutoPlay] = useState(true);
  const [ipaDraft, setIpaDraft] = useState('');
  const [editingIpa, setEditingIpa] = useState(false);

  useEffect(() => setQuery(word), [word]);

  // Dictionary lookup.
  useEffect(() => {
    if (!word) {
      setEntry(null);
      setDictError(null);
      return;
    }
    const ctrl = new AbortController();
    setLoading(true);
    setDictError(null);
    setEntry(null);
    setSourceId(null);
    lookUp(word, ctrl.signal)
      .then(setEntry)
      .catch((e) => {
        if (ctrl.signal.aborted) return;
        setDictError(
          e instanceof WordNotFoundError
            ? `${e.message} You can still edit eSpeak’s own guess below.`
            : 'Couldn’t reach the dictionary. Using eSpeak’s pronunciation instead.',
        );
      })
      .finally(() => !ctrl.signal.aborted && setLoading(false));
    return () => ctrl.abort();
  }, [word]);

  // eSpeak's own transcription, used as a fallback / alternative source.
  useEffect(() => {
    if (!word) return;
    let live = true;
    const key = `${word}|${settings.voice}`;
    textToIpa(word, settings.voice)
      .then((ipa) => live && setEspeak({ key, ipa }))
      .catch(() => live && setEspeak({ key, ipa: '' }));
    return () => {
      live = false;
    };
  }, [word, settings.voice]);

  // Ignore a transcription that belongs to a previous word or voice.
  const espeakIpa = espeak?.key === `${word}|${settings.voice}` ? espeak.ipa : '';

  const sources = useMemo(() => {
    const list = (entry?.pronunciations ?? []).map((p, i) => ({
      id: `dict-${i}`,
      label: p.accent ? `${p.accent} · dictionary` : 'Dictionary',
      ipa: p.ipa,
      audio: p.audio,
      fromDictionary: true,
    }));
    if (espeakIpa)
      list.push({
        id: 'espeak',
        label: `eSpeak · ${settings.voice === 'en-us' ? 'US' : 'UK'}`,
        ipa: espeakIpa,
        fromDictionary: false,
      });
    return list;
  }, [entry, espeakIpa, settings.voice]);

  // Pick a default source once the data is in: prefer a dictionary transcription in the selected accent.
  useEffect(() => {
    if (loading || !sources.length) return;
    if (sourceId && sources.some((s) => s.id === sourceId)) return;
    const accent = settings.voice === 'en-us' ? 'US' : 'UK';
    const dict = sources.filter((s) => s.fromDictionary);
    const pick = dict.find((s) => s.label.startsWith(accent)) ?? dict.find((s) => s.audio) ?? dict[0] ?? sources[0];
    setSourceId(pick.id);
  }, [loading, sources, sourceId, settings.voice]);

  const source = sources.find((s) => s.id === sourceId) ?? null;

  // Reset the editor whenever the selected transcription changes.
  useEffect(() => {
    const t = source ? tokenize(source.ipa) : [];
    setOriginal(t);
    setTokens(t);
    setSelected(null);
    setMode('replace');
  }, [source?.ipa]); // eslint-disable-line react-hooks/exhaustive-deps

  const originalText = useMemo(() => new Map(original.map((t) => [t.uid, t.text])), [original]);
  const originalEspeak = useMemo(() => tokensToEspeak(original, settings.voice), [original, settings.voice]);
  const editedEspeak = useMemo(() => tokensToEspeak(tokens, settings.voice), [tokens, settings.voice]);
  const editedIpa = tokensToIpa(tokens);
  const dirty = editedIpa !== tokensToIpa(original) || tokens.length !== original.length;
  const removedCount = original.filter((o) => !tokens.some((t) => t.uid === o.uid)).length;
  const unknown = tokens.filter((t) => t.type === 'unknown');

  const selectedToken = tokens.find((t) => t.uid === selected);
  const selectedPhoneme = selectedToken?.phoneme ? PHONEME_BY_IPA.get(selectedToken.phoneme) : undefined;

  function submit(e) {
    e.preventDefault();
    const w = query.trim();
    if (w) search(w);
  }

  function search(w) {
    trackEvent('pronunciation_lookup', { word: w.toLowerCase() });
    setParams({ w });
  }

  function applyEdit(next) {
    setTokens(next);
    if (autoPlay) {
      const code = tokensToEspeak(next, settings.voice);
      if (code) playPhonemes('edited', code);
    }
  }

  function choose(choice) {
    const tok = {
      uid: newUid(),
      type: choice.kind === 'phone' ? 'phone' : choice.kind,
      text: choice.text,
      phoneme: choice.kind === 'phone' ? choice.text : undefined,
    };
    if (selected === END) {
      applyEdit([...tokens, tok]);
      setSelected(tok.uid);
      return;
    }
    const idx = tokens.findIndex((t) => t.uid === selected);
    if (idx < 0) return;
    const next = [...tokens];
    if (mode === 'replace') {
      next[idx] = { ...tok, uid: tokens[idx].uid };
    } else {
      next.splice(mode === 'before' ? idx : idx + 1, 0, tok);
      setSelected(tok.uid);
      setMode('replace');
    }
    applyEdit(next);
  }

  function removeSelected() {
    const idx = tokens.findIndex((t) => t.uid === selected);
    if (idx < 0) return;
    const next = tokens.filter((_, i) => i !== idx);
    setSelected(next[Math.min(idx, next.length - 1)]?.uid ?? null);
    applyEdit(next);
  }

  function reset() {
    setTokens(original);
    setSelected(null);
    setMode('replace');
  }

  function onChipKey(e, uid) {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      if (selected !== uid) setSelected(uid);
      const idx = tokens.findIndex((t) => t.uid === uid);
      const next = tokens.filter((t) => t.uid !== uid);
      setSelected(next[Math.min(idx, next.length - 1)]?.uid ?? null);
      applyEdit(next);
    } else if (e.key === 'Escape') {
      setSelected(null);
    }
  }

  function applyIpaDraft(e) {
    e.preventDefault();
    const t = tokenize(ipaDraft);
    setTokens(t);
    setSelected(null);
    setEditingIpa(false);
    if (autoPlay) {
      const code = tokensToEspeak(t, settings.voice);
      if (code) playPhonemes('edited', code);
    }
  }

  async function download() {
    try {
      const wav = await synthPhonemes(editedEspeak, settings);
      downloadWav(wav, `${word || 'pronunciation'}-${dirty ? 'edited' : 'original'}.wav`);
    } catch {
      /* surfaced via play errors */
    }
  }

  return (
    <div className="lookup">
      <section className="lookup-search">
        <form className="search" onSubmit={submit} role="search">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a word…"
            aria-label="Word to look up"
            autoFocus
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" className="pron-btn primary">
            Look up
          </button>
        </form>
        {!word && (
          <div className="samples">
            <span>Try:</span>
            {SAMPLE_WORDS.map((w) => (
              <button key={w} type="button" className="chip-link" onClick={() => search(w)}>
                {w}
              </button>
            ))}
          </div>
        )}
      </section>

      {word && (
        <section className="pron-card result" aria-live="polite">
          <div className="result-head">
            <div>
              <h2 className="word">{entry?.word ?? word}</h2>
              {loading && <p className="muted">Looking up…</p>}
              {dictError && <p className="notice">{dictError}</p>}
            </div>
            {source && (
              <div className="original-play">
                {source.audio && (
                  <button
                    type="button"
                    className={`pron-btn ${busy === 'recording' ? 'playing' : ''}`}
                    onClick={() => playUrl('recording', source.audio)}
                  >
                    <PlayIcon /> Recording{source.label.includes('·') ? ` (${source.label.split(' ·')[0]})` : ''}
                  </button>
                )}
                <button
                  type="button"
                  className={`pron-btn ${busy === 'original' ? 'playing' : ''}`}
                  onClick={() => playPhonemes('original', originalEspeak)}
                  disabled={!originalEspeak}
                >
                  <PlayIcon /> Synth original
                </button>
              </div>
            )}
          </div>

          {entry && entry.meanings.length > 0 && (
            <dl className="meanings">
              {entry.meanings.slice(0, 3).map((m) => (
                <div key={m.partOfSpeech}>
                  <dt>{m.partOfSpeech}</dt>
                  <dd>{m.definitions[0]}</dd>
                </div>
              ))}
            </dl>
          )}

          {sources.length > 1 && (
            <div className="sources" role="radiogroup" aria-label="Transcription to edit">
              {sources.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={s.id === sourceId}
                  className={`source ${s.id === sourceId ? 'active' : ''}`}
                  onClick={() => setSourceId(s.id)}
                >
                  <span className="source-label">{s.label}</span>
                  <span className="ipa">{s.ipa}</span>
                </button>
              ))}
            </div>
          )}

          {source && (
            <>
              <div className="editor-head">
                <h3>Edit the sounds</h3>
                <label className="toggle">
                  <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} /> Play
                  after each change
                </label>
              </div>

              <div className="tokens" role="listbox" aria-label="Sounds in this word">
                <span className="slash">/</span>
                {tokens.map((t) => {
                  const orig = originalText.get(t.uid);
                  const state = orig === undefined ? 'inserted' : orig !== t.text ? 'changed' : '';
                  const p = t.phoneme ? PHONEME_BY_IPA.get(t.phoneme) : undefined;
                  if (t.type === 'space') return <span key={t.uid} className="token-space" />;
                  return (
                    <button
                      key={t.uid}
                      type="button"
                      role="option"
                      aria-selected={selected === t.uid}
                      className={`token token-${t.type} ${state} ${selected === t.uid ? 'selected' : ''}`}
                      title={
                        p
                          ? `${p.ipa}: ${p.name}, as in “${p.examples[0].replace(/[[\]]/g, '')}”${state === 'changed' ? ` (was ${orig})` : ''}`
                          : t.type === 'unknown'
                            ? 'Unrecognised symbol, skipped when speaking'
                            : t.type === 'stress'
                              ? t.text === 'ˈ'
                                ? 'Primary stress'
                                : 'Secondary stress'
                              : 'Syllable break'
                      }
                      onClick={() => {
                        setSelected(selected === t.uid ? null : t.uid);
                        setMode('replace');
                      }}
                      onKeyDown={(e) => onChipKey(e, t.uid)}
                    >
                      <span className="ipa">{t.text}</span>
                      {state === 'changed' && <span className="was ipa">{orig}</span>}
                    </button>
                  );
                })}
                <button
                  type="button"
                  className={`token token-add ${selected === END ? 'selected' : ''}`}
                  onClick={() => setSelected(selected === END ? null : END)}
                  title="Add a sound at the end"
                  aria-label="Add a sound at the end"
                >
                  +
                </button>
                <span className="slash">/</span>
              </div>
              {removedCount > 0 && (
                <p className="muted small">
                  {removedCount} sound{removedCount > 1 ? 's' : ''} removed.
                </p>
              )}
              {unknown.length > 0 && (
                <p className="notice small">
                  Skipped symbols eSpeak can’t say: <span className="ipa">{unknown.map((u) => u.text).join(' ')}</span>
                </p>
              )}

              {!selected && <p className="hint">Click a sound above to swap it, insert next to it, or delete it.</p>}

              {selected && (
                <div className="picker">
                  <div className="picker-head">
                    <div className="picker-title">
                      {selected === END ? (
                        <strong>Add a sound at the end</strong>
                      ) : (
                        <>
                          <span className="ipa big">{selectedToken?.text}</span>
                          <span>
                            <strong>
                              {selectedPhoneme?.name ??
                                (selectedToken?.type === 'stress'
                                  ? 'stress mark'
                                  : selectedToken?.type === 'break'
                                    ? 'syllable break'
                                    : 'unrecognised')}
                            </strong>
                            {selectedPhoneme && (
                              <span className="muted">
                                {' '}
                                · as in {selectedPhoneme.examples.map((e) => e.replace(/[[\]]/g, '')).join(', ')}
                              </span>
                            )}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="picker-actions">
                      {selected !== END && (
                        <>
                          <div className="segmented" role="radiogroup" aria-label="What clicking a sound does">
                            {['replace', 'before', 'after'].map((m) => (
                              <button
                                key={m}
                                type="button"
                                role="radio"
                                aria-checked={mode === m}
                                className={mode === m ? 'on' : ''}
                                onClick={() => setMode(m)}
                              >
                                {m === 'replace' ? 'Replace' : m === 'before' ? 'Insert before' : 'Insert after'}
                              </button>
                            ))}
                          </div>
                          <button type="button" className="pron-btn danger" onClick={removeSelected}>
                            Delete
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        className="pron-btn ghost"
                        onClick={() => setSelected(null)}
                        aria-label="Close sound picker"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                  {selectedPhoneme?.note && <p className="note">{selectedPhoneme.note}</p>}
                  <PhonemePalette
                    current={selectedPhoneme}
                    activeText={mode === 'replace' ? selectedToken?.text : undefined}
                    onChoose={choose}
                    showSuggestions={mode === 'replace'}
                  />
                </div>
              )}

              <div className="compare">
                <div className="compare-row">
                  <span className="compare-label">Original</span>
                  <span className="ipa">/{tokensToIpa(original)}/</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Edited</span>
                  {editingIpa ? (
                    <form className="ipa-form" onSubmit={applyIpaDraft}>
                      <input
                        className="ipa"
                        value={ipaDraft}
                        onChange={(e) => setIpaDraft(e.target.value)}
                        aria-label="Edited IPA"
                        autoFocus
                        spellCheck={false}
                      />
                      <button type="submit" className="pron-btn small">
                        Apply
                      </button>
                      <button type="button" className="pron-btn small ghost" onClick={() => setEditingIpa(false)}>
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <>
                      <span className={`ipa ${dirty ? 'dirty' : ''}`}>/{editedIpa}/</span>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => {
                          setIpaDraft(editedIpa);
                          setEditingIpa(true);
                        }}
                      >
                        type IPA
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="actions">
                <button
                  type="button"
                  className={`pron-btn primary ${busy === 'edited' ? 'playing' : ''}`}
                  onClick={() => playPhonemes('edited', editedEspeak)}
                  disabled={!editedEspeak}
                >
                  <PlayIcon /> Play edited
                </button>
                <button
                  type="button"
                  className={`pron-btn ${busy === 'compare' ? 'playing' : ''}`}
                  onClick={() => playSequence('compare', [originalEspeak, editedEspeak].filter(Boolean))}
                  disabled={!dirty || !editedEspeak}
                  title="Play the original, then the edited version"
                >
                  Original → edited
                </button>
                <button type="button" className="pron-btn ghost" onClick={reset} disabled={!dirty}>
                  Reset
                </button>
                <button type="button" className="pron-btn ghost" onClick={download} disabled={!editedEspeak}>
                  Download .wav
                </button>
              </div>
              {speechError && <p className="error">{speechError}</p>}

              <details className="advanced">
                <summary>eSpeak phoneme codes</summary>
                <p className="muted small">
                  What the synthesizer actually receives, in eSpeak’s ASCII phoneme notation. Phonemes are separated
                  with <code>|</code>.
                </p>
                <div className="code-row">
                  <span>Original</span>
                  <code>[[{originalEspeak}]]</code>
                </div>
                <div className="code-row">
                  <span>Edited</span>
                  <code>[[{editedEspeak}]]</code>
                </div>
              </details>
            </>
          )}

          {!loading && !source && !espeakIpa && !dictError && <p className="muted">Preparing pronunciation…</p>}
        </section>
      )}

      <p className="cross-link">
        Not sure what a symbol sounds like? Open the <Link to="/resources/pronunciation/chart">sound chart</Link>.
      </p>
    </div>
  );
}
