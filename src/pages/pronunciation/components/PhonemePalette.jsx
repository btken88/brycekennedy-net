import { PHONEMES, splitExample, suggestionsFor } from '../lib/phonemes';

const GROUPS = [
  { kind: 'vowel', label: 'Vowels' },
  { kind: 'diphthong', label: 'Diphthongs' },
  { kind: 'reduced', label: 'Reduced & r-coloured' },
  { kind: 'consonant', label: 'Consonants' },
  { kind: 'syllabic', label: 'Syllabic consonants' },
];

export default function PhonemePalette({ current, activeText, onChoose, showSuggestions }) {
  const suggestions = current && showSuggestions ? suggestionsFor(current) : [];
  return (
    <div className="palette">
      {suggestions.length > 0 && (
        <PaletteGroup
          label="Suggested swaps"
          items={suggestions}
          activeText={activeText}
          onChoose={onChoose}
          highlight
        />
      )}
      {GROUPS.map((g) => (
        <PaletteGroup
          key={g.kind}
          label={g.label}
          items={PHONEMES.filter((p) => p.kind === g.kind)}
          activeText={activeText}
          onChoose={onChoose}
        />
      ))}
      <div className="palette-group">
        <h4>Stress & syllables</h4>
        <div className="palette-grid">
          <button
            type="button"
            className="palette-btn"
            title="Primary stress"
            onClick={() => onChoose({ kind: 'stress', text: 'ˈ' })}
          >
            <span className="ipa">ˈ</span>
            <span className="kw">stress</span>
          </button>
          <button
            type="button"
            className="palette-btn"
            title="Secondary stress"
            onClick={() => onChoose({ kind: 'stress', text: 'ˌ' })}
          >
            <span className="ipa">ˌ</span>
            <span className="kw">2nd stress</span>
          </button>
          <button
            type="button"
            className="palette-btn"
            title="Syllable break"
            onClick={() => onChoose({ kind: 'break', text: '.' })}
          >
            <span className="ipa">.</span>
            <span className="kw">break</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function PaletteGroup({ label, items, activeText, onChoose, highlight }) {
  return (
    <div className={`palette-group${highlight ? ' suggested' : ''}`}>
      <h4>{label}</h4>
      <div className="palette-grid">
        {items.map((p) => {
          const ex = splitExample(p.examples[0]);
          return (
            <button
              key={p.ipa}
              type="button"
              className={`palette-btn${p.ipa === activeText ? ' current' : ''}`}
              title={`${p.ipa} — ${p.name}, as in “${p.examples.map((e) => splitExample(e).word).join('”, “')}”`}
              onClick={() => onChoose({ kind: 'phone', text: p.ipa })}
            >
              <span className="ipa">{p.ipa}</span>
              <span className="kw">
                {ex.before}
                <b>{ex.focus}</b>
                {ex.after}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
