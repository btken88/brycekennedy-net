import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayIcon } from './components/Icons';
import { MANNERS, PHONEMES, PHONEME_BY_IPA, PLACES, splitExample } from './lib/phonemes';
import { useSpeech } from './lib/useSpeech';

const ROUNDED = new Set(['ʊ', 'uː', 'ɔː', 'ɒ']);

/** Phoneme string used to demonstrate a sound on its own. */
function demoFor(p) {
  if (p.kind === 'consonant') return `'A:|${p.espeak}|A:`; // consonants are easiest to hear between vowels
  if (p.kind === 'syllabic') return `'b|V|t|${p.espeak}`;
  return `'${p.espeak}`;
}

function describe(p) {
  if (p.chart) {
    const { back, open } = p.chart;
    const height =
      open <= 10
        ? 'close'
        : open <= 25
          ? 'near-close'
          : open <= 45
            ? 'close-mid'
            : open <= 62
              ? 'mid'
              : open <= 80
                ? 'open-mid'
                : open <= 90
                  ? 'near-open'
                  : 'open';
    const place = back <= 25 ? 'front' : back <= 65 ? 'central' : 'back';
    return `${height} ${place} ${ROUNDED.has(p.ipa) ? 'rounded' : 'unrounded'} vowel`;
  }
  if (p.kind === 'consonant') {
    const manner = p.manner === 'lateral' ? 'lateral approximant' : p.manner;
    return `${p.voiced ? 'voiced' : 'voiceless'} ${p.place} ${manner}`;
  }
  if (p.kind === 'diphthong') return 'diphthong (gliding vowel)';
  if (p.kind === 'syllabic') return 'syllabic consonant (forms a syllable on its own)';
  return 'reduced / unstressed vowel';
}

// Vowel trapezoid geometry (SVG units).
const W = 420;
const H = 300;
const TOP = 24;
const BOTTOM = 276;
const LEFT_TOP = 36;
const LEFT_BOTTOM = 170;
const RIGHT = 396;
function vowelPos(back, open) {
  const y = TOP + (open / 100) * (BOTTOM - TOP);
  const left = LEFT_TOP + (open / 100) * (LEFT_BOTTOM - LEFT_TOP);
  const x = left + (back / 100) * (RIGHT - left);
  return { x, y };
}

export default function ChartPage() {
  const [selected, setSelected] = useState(PHONEME_BY_IPA.get('ɑː'));
  const { busy, error, playPhonemes, playText } = useSpeech();

  const pick = (p) => {
    setSelected(p);
    playPhonemes(`sound-${p.ipa}`, demoFor(p));
  };

  const sym = (p, className = '') => (
    <button
      key={p.ipa}
      type="button"
      className={`sym ${className} ${selected.ipa === p.ipa ? 'selected' : ''} ${busy === `sound-${p.ipa}` ? 'playing' : ''}`}
      onClick={() => pick(p)}
      title={`${p.ipa} — ${p.name}`}
      aria-label={`${p.ipa}, ${p.name}`}
    >
      <span className="ipa">{p.ipa}</span>
    </button>
  );

  const vowels = PHONEMES.filter((p) => p.chart);

  return (
    <div className="chart">
      <p className="chart-intro">
        The sounds of English in the International Phonetic Alphabet. Click any symbol to hear it and see example words.
        These are the same sounds you can swap in on the <Link to="/resources/pronunciation">word lookup</Link> page.
      </p>

      <div className="chart-layout">
        <div className="chart-main">
          <section className="pron-card">
            <h2>Vowels</h2>
            <p className="muted small">
              Placed by where the tongue sits: left is the front of the mouth, top is closed (tongue high).
            </p>
            <div className="trapezoid" style={{ aspectRatio: `${W} / ${H}` }}>
              <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="trap-lines">
                <polygon points={`${LEFT_TOP},${TOP} ${RIGHT},${TOP} ${RIGHT},${BOTTOM} ${LEFT_BOTTOM},${BOTTOM}`} />
                {[1 / 3, 2 / 3].map((f) => {
                  const a = vowelPos(0, f * 100);
                  return <line key={f} x1={a.x} y1={a.y} x2={RIGHT} y2={a.y} />;
                })}
                <line x1={(LEFT_TOP + RIGHT) / 2} y1={TOP} x2={(LEFT_BOTTOM + RIGHT) / 2} y2={BOTTOM} />
              </svg>
              <span className="axis axis-front">front</span>
              <span className="axis axis-central">central</span>
              <span className="axis axis-back">back</span>
              <span className="axis axis-close">close</span>
              <span className="axis axis-open">open</span>
              {vowels.map((p) => {
                const { x, y } = vowelPos(p.chart.back, p.chart.open);
                return (
                  <div
                    key={p.ipa}
                    className="trap-point"
                    style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
                  >
                    {sym(p)}
                  </div>
                );
              })}
            </div>

            <div className="sym-groups">
              <div>
                <h3>Diphthongs</h3>
                <div className="sym-row">
                  {PHONEMES.filter((p) => p.kind === 'diphthong').map((p) => sym(p, 'wide'))}
                </div>
              </div>
              <div>
                <h3>Reduced & r-coloured</h3>
                <div className="sym-row">{PHONEMES.filter((p) => p.kind === 'reduced').map((p) => sym(p))}</div>
              </div>
            </div>
          </section>

          <section className="pron-card">
            <h2>Consonants</h2>
            <p className="muted small">
              Columns go from the lips (left) to the throat (right). In each cell, the voiceless sound is on the left
              and the voiced one on the right.
            </p>
            <div className="table-scroll">
              <table className="consonants">
                <thead>
                  <tr>
                    <th />
                    {PLACES.map((pl) => (
                      <th key={pl} scope="col">
                        {pl}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MANNERS.map((m) => (
                    <tr key={m}>
                      <th scope="row">{m === 'lateral' ? 'lateral approx.' : m}</th>
                      {PLACES.map((pl) => {
                        const cell = PHONEMES.filter((p) => p.kind === 'consonant' && p.place === pl && p.manner === m);
                        const vl = cell.find((p) => !p.voiced);
                        const vd = cell.find((p) => p.voiced);
                        return (
                          <td key={pl} className={cell.length ? '' : 'empty'}>
                            <div className="cell">
                              <span className="slot">{vl && sym(vl)}</span>
                              <span className="slot">{vd && sym(vd)}</span>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sym-groups">
              <div>
                <h3>Syllabic consonants</h3>
                <div className="sym-row">{PHONEMES.filter((p) => p.kind === 'syllabic').map((p) => sym(p))}</div>
              </div>
            </div>
          </section>
        </div>

        <aside className="pron-card detail" aria-live="polite">
          <div className="detail-top">
            <button
              type="button"
              className={`detail-symbol ipa ${busy === `sound-${selected.ipa}` ? 'playing' : ''}`}
              onClick={() => pick(selected)}
              aria-label={`Play ${selected.ipa}`}
            >
              {selected.ipa}
            </button>
            <div>
              <h2>{selected.name}</h2>
              <p className="muted">{describe(selected)}</p>
            </div>
          </div>
          <button type="button" className="pron-btn primary block" onClick={() => pick(selected)}>
            <PlayIcon /> {selected.kind === 'consonant' ? 'Play (between vowels: ɑː_ɑː)' : 'Play sound'}
          </button>
          {selected.note && <p className="note">{selected.note}</p>}
          <h3>Examples</h3>
          <ul className="examples">
            {selected.examples.map((ex) => {
              const s = splitExample(ex);
              return (
                <li key={ex}>
                  <button
                    type="button"
                    className={`pron-btn small ${busy === `ex-${ex}` ? 'playing' : ''}`}
                    onClick={() => playText(`ex-${ex}`, s.word)}
                    aria-label={`Play ${s.word}`}
                  >
                    <PlayIcon />
                  </button>
                  <span className="example-word">
                    {s.before}
                    <mark>{s.focus}</mark>
                    {s.after}
                  </span>
                  <Link className="link-small" to={`/resources/pronunciation?w=${encodeURIComponent(s.word.split(' ')[0])}`}>
                    edit →
                  </Link>
                </li>
              );
            })}
          </ul>
          <dl className="facts">
            <div>
              <dt>IPA</dt>
              <dd className="ipa">{[selected.ipa, ...(selected.aliases ?? []).slice(0, 3)].join('  ')}</dd>
            </div>
            <div>
              <dt>eSpeak code</dt>
              <dd>
                <code>{selected.espeak}</code>
              </dd>
            </div>
          </dl>
          {error && <p className="error">{error}</p>}
        </aside>
      </div>
    </div>
  );
}
