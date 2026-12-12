/**
 * The phoneme inventory used by both pages.
 *
 * Each phoneme maps an IPA symbol (plus the alternate spellings that
 * dictionaries use for it) to the eSpeak-NG phoneme mnemonic that the
 * synthesizer understands inside `[[ ... ]]` phoneme input. The mnemonics
 * were verified against eSpeak-NG's own `--ipa` output for en-us / en-gb.
 */

export const PHONEMES = [
  // ── Monophthongs ──────────────────────────────────────────────
  {
    ipa: 'iː',
    aliases: ['i:', 'ɪː'],
    espeak: 'i:',
    kind: 'vowel',
    name: 'long ee',
    examples: ['s[ee]', 'mach[i]ne', 'b[ea]t'],
    chart: { back: 2, open: 2 },
    similar: ['ɪ', 'i', 'eɪ'],
  },
  {
    ipa: 'ɪ',
    aliases: ['ɨ', 'ᵻ', 'ɘ'],
    espeak: 'I',
    kind: 'vowel',
    name: 'short i',
    examples: ['s[i]t', 'g[y]m', 'b[i]t'],
    chart: { back: 20, open: 16 },
    similar: ['iː', 'ɛ', 'ə', 'i'],
  },
  {
    ipa: 'ɛ',
    aliases: ['e', 'ɛː'],
    espeak: 'E',
    kind: 'vowel',
    name: 'short e',
    examples: ['b[e]d', 's[ai]d', 'h[ea]d'],
    chart: { back: 4, open: 48 },
    similar: ['ɪ', 'æ', 'eɪ', 'ə'],
  },
  {
    ipa: 'æ',
    aliases: ['a', 'æː'],
    espeak: 'a',
    kind: 'vowel',
    name: 'short a',
    examples: ['c[a]t', 'tr[a]p', 'h[a]nd'],
    chart: { back: 4, open: 84 },
    similar: ['ɛ', 'ɑː', 'ʌ', 'eɪ'],
  },
  {
    ipa: 'ɑː',
    aliases: ['ɑ', 'a:', 'aː', 'ɑ:'],
    espeak: 'A:',
    kind: 'vowel',
    name: 'long ah',
    examples: ['f[a]ther', 'sp[a]', 'p[a]lm'],
    chart: { back: 86, open: 98 },
    similar: ['æ', 'ʌ', 'ɒ', 'ɔː', 'ə'],
  },
  {
    ipa: 'ɒ',
    aliases: ['ɒː'],
    espeak: '0',
    kind: 'vowel',
    name: 'short o',
    examples: ['l[o]t', 'h[o]t', 'w[a]sh'],
    note: 'A British vowel. The US voice merges it with /ɑː/; switch to the UK voice to hear the difference.',
    chart: { back: 100, open: 98 },
    similar: ['ɑː', 'ɔː', 'ʌ', 'oʊ'],
  },
  {
    ipa: 'ɔː',
    aliases: ['ɔ', 'ɔ:'],
    espeak: 'O:',
    kind: 'vowel',
    name: 'aw',
    examples: ['th[ou]ght', 'l[aw]', 'c[au]ght'],
    chart: { back: 98, open: 48 },
    similar: ['ɒ', 'ɑː', 'oʊ', 'ʊ'],
  },
  {
    ipa: 'ʊ',
    aliases: ['ɵ'],
    espeak: 'U',
    kind: 'vowel',
    name: 'short oo',
    examples: ['b[oo]k', 'p[u]t', 'c[ou]ld'],
    chart: { back: 80, open: 16 },
    similar: ['uː', 'ʌ', 'ə'],
  },
  {
    ipa: 'uː',
    aliases: ['u', 'u:', 'ʉ', 'ʉː'],
    espeak: 'u:',
    kind: 'vowel',
    name: 'long oo',
    examples: ['f[oo]d', 'bl[ue]', 'tr[ue]'],
    chart: { back: 98, open: 2 },
    similar: ['ʊ', 'oʊ', 'juː'],
  },
  {
    ipa: 'ʌ',
    aliases: ['ʌː'],
    espeak: 'V',
    kind: 'vowel',
    name: 'short u',
    examples: ['c[u]p', 'l[o]ve', 'bl[oo]d'],
    chart: { back: 76, open: 64 },
    similar: ['ə', 'ɑː', 'æ', 'ʊ', 'ɒ'],
  },
  {
    ipa: 'ɜː',
    aliases: ['ɜ', 'ɝ', 'ɝː', 'ɜ:'],
    espeak: '3:',
    kind: 'vowel',
    name: 'er (stressed)',
    examples: ['b[ir]d', 'w[or]d', 'h[ur]t'],
    chart: { back: 50, open: 38 },
    similar: ['ɚ', 'ʌ', 'ə'],
  },
  {
    ipa: 'ə',
    espeak: '@',
    kind: 'vowel',
    name: 'schwa',
    examples: ['[a]bout', 'sof[a]', 'lem[o]n'],
    chart: { back: 48, open: 58 },
    similar: ['ʌ', 'ɪ', 'ɚ', 'ɐ'],
  },

  // ── Reduced & r-coloured ──────────────────────────────────────
  {
    ipa: 'ɚ',
    aliases: ['ɚː'],
    espeak: '3',
    kind: 'reduced',
    name: 'er (unstressed)',
    examples: ['butt[er]', 'doct[or]', 'pap[er]'],
    similar: ['ə', 'ɜː'],
  },
  {
    ipa: 'i',
    espeak: 'i',
    kind: 'reduced',
    name: 'happy ee',
    examples: ['happ[y]', 'cit[y]', 'mon[ey]'],
    note: 'The short, unstressed "ee" at the end of words. Elsewhere a plain /i/ is read as /iː/.',
    similar: ['iː', 'ɪ'],
  },
  {
    ipa: 'ɐ',
    espeak: 'a#',
    kind: 'reduced',
    name: 'near-open schwa',
    examples: ['[a]bout', 'c[u]p (UK)'],
    similar: ['ə', 'ʌ'],
  },

  // ── Diphthongs ────────────────────────────────────────────────
  {
    ipa: 'eɪ',
    aliases: ['ei', 'eː', 'e:'],
    espeak: 'eI',
    kind: 'diphthong',
    name: 'long a',
    examples: ['d[ay]', 'r[ai]n', 'f[a]ce'],
    similar: ['ɛ', 'æ', 'iː', 'aɪ'],
  },
  {
    ipa: 'aɪ',
    aliases: ['ai', 'ɑɪ', 'ʌɪ'],
    espeak: 'aI',
    kind: 'diphthong',
    name: 'long i',
    examples: ['m[y]', 't[i]me', 'pr[i]ce'],
    similar: ['ɔɪ', 'eɪ', 'ɑː', 'aʊ'],
  },
  {
    ipa: 'ɔɪ',
    aliases: ['oi', 'oɪ', 'ɔi'],
    espeak: 'OI',
    kind: 'diphthong',
    name: 'oy',
    examples: ['b[oy]', 'c[oi]n', 'ch[oi]ce'],
    similar: ['aɪ', 'ɔː'],
  },
  {
    ipa: 'oʊ',
    aliases: ['əʊ', 'ou', 'o', 'oː', 'o:', 'əu'],
    espeak: 'oU',
    kind: 'diphthong',
    name: 'long o',
    examples: ['g[o]', 'b[oa]t', 'n[o]se'],
    note: 'The UK voice says this as /əʊ/.',
    similar: ['ɔː', 'uː', 'aʊ', 'ɒ'],
  },
  {
    ipa: 'aʊ',
    aliases: ['au', 'ɑʊ'],
    espeak: 'aU',
    kind: 'diphthong',
    name: 'ow',
    examples: ['n[ow]', 'h[ou]se', 'm[ou]th'],
    similar: ['oʊ', 'aɪ'],
  },
  {
    ipa: 'ɪə',
    aliases: ['iə', 'ɪɐ'],
    espeak: 'i@',
    kind: 'diphthong',
    name: 'ear (UK)',
    examples: ['n[ear]', 'h[ere]'],
    similar: ['iː', 'ɛə'],
  },
  {
    ipa: 'ɛə',
    aliases: ['eə'],
    espeak: 'e@',
    kind: 'diphthong',
    name: 'air (UK)',
    examples: ['h[air]', 'squ[are]'],
    note: 'The US voice adds an r: /ɛɹ/.',
    similar: ['eɪ', 'ɛ'],
  },
  {
    ipa: 'ʊə',
    aliases: ['uə'],
    espeak: 'U@',
    kind: 'diphthong',
    name: 'oor (UK)',
    examples: ['t[our]', 'c[ure]'],
    note: 'The US voice adds an r: /ʊɹ/.',
    similar: ['uː', 'ɔː'],
  },

  // ── Consonants ────────────────────────────────────────────────
  {
    ipa: 'p',
    espeak: 'p',
    kind: 'consonant',
    name: 'p',
    examples: ['[p]in', 'ha[pp]y'],
    place: 'bilabial',
    manner: 'plosive',
    voiced: false,
  },
  {
    ipa: 'b',
    espeak: 'b',
    kind: 'consonant',
    name: 'b',
    examples: ['[b]at', 'ro[b]'],
    place: 'bilabial',
    manner: 'plosive',
    voiced: true,
  },
  {
    ipa: 't',
    espeak: 't',
    kind: 'consonant',
    name: 't',
    examples: ['[t]op', 'ca[t]'],
    place: 'alveolar',
    manner: 'plosive',
    voiced: false,
    similar: ['ɾ', 'ʔ'],
  },
  {
    ipa: 'd',
    espeak: 'd',
    kind: 'consonant',
    name: 'd',
    examples: ['[d]og', 'ba[d]'],
    place: 'alveolar',
    manner: 'plosive',
    voiced: true,
    similar: ['ɾ'],
  },
  {
    ipa: 'k',
    espeak: 'k',
    kind: 'consonant',
    name: 'k',
    examples: ['[c]at', '[k]ey', 'ba[ck]'],
    place: 'velar',
    manner: 'plosive',
    voiced: false,
  },
  {
    ipa: 'ɡ',
    aliases: ['g'],
    espeak: 'g',
    kind: 'consonant',
    name: 'hard g',
    examples: ['[g]o', 'bi[g]'],
    place: 'velar',
    manner: 'plosive',
    voiced: true,
  },
  {
    ipa: 'ʔ',
    espeak: '?',
    kind: 'consonant',
    name: 'glottal stop',
    examples: ['uh[-]oh', 'bu[tt]on'],
    place: 'glottal',
    manner: 'plosive',
    voiced: false,
    similar: ['t'],
  },
  {
    ipa: 'tʃ',
    aliases: ['t͡ʃ', 'ʧ', 't͜ʃ'],
    espeak: 'tS',
    kind: 'consonant',
    name: 'ch',
    examples: ['[ch]ip', 'ma[tch]'],
    place: 'postalveolar',
    manner: 'affricate',
    voiced: false,
  },
  {
    ipa: 'dʒ',
    aliases: ['d͡ʒ', 'ʤ', 'd͜ʒ'],
    espeak: 'dZ',
    kind: 'consonant',
    name: 'j',
    examples: ['[j]am', 'e[dg]e'],
    place: 'postalveolar',
    manner: 'affricate',
    voiced: true,
  },
  {
    ipa: 'm',
    espeak: 'm',
    kind: 'consonant',
    name: 'm',
    examples: ['[m]an', 'hi[m]'],
    place: 'bilabial',
    manner: 'nasal',
    voiced: true,
  },
  {
    ipa: 'n',
    espeak: 'n',
    kind: 'consonant',
    name: 'n',
    examples: ['[n]o', 'te[n]'],
    place: 'alveolar',
    manner: 'nasal',
    voiced: true,
  },
  {
    ipa: 'ŋ',
    espeak: 'N',
    kind: 'consonant',
    name: 'ng',
    examples: ['si[ng]', 'thi[n]k'],
    place: 'velar',
    manner: 'nasal',
    voiced: true,
  },
  {
    ipa: 'f',
    espeak: 'f',
    kind: 'consonant',
    name: 'f',
    examples: ['[f]an', '[ph]one'],
    place: 'labiodental',
    manner: 'fricative',
    voiced: false,
  },
  {
    ipa: 'v',
    espeak: 'v',
    kind: 'consonant',
    name: 'v',
    examples: ['[v]an', 'lo[v]e'],
    place: 'labiodental',
    manner: 'fricative',
    voiced: true,
  },
  {
    ipa: 'θ',
    espeak: 'T',
    kind: 'consonant',
    name: 'voiceless th',
    examples: ['[th]in', 'ba[th]'],
    place: 'dental',
    manner: 'fricative',
    voiced: false,
    similar: ['f', 's', 't'],
  },
  {
    ipa: 'ð',
    espeak: 'D',
    kind: 'consonant',
    name: 'voiced th',
    examples: ['[th]is', 'mo[th]er'],
    place: 'dental',
    manner: 'fricative',
    voiced: true,
    similar: ['v', 'z', 'd'],
  },
  {
    ipa: 's',
    espeak: 's',
    kind: 'consonant',
    name: 's',
    examples: ['[s]un', 'mi[ss]'],
    place: 'alveolar',
    manner: 'fricative',
    voiced: false,
  },
  {
    ipa: 'z',
    espeak: 'z',
    kind: 'consonant',
    name: 'z',
    examples: ['[z]oo', 'ro[s]e'],
    place: 'alveolar',
    manner: 'fricative',
    voiced: true,
  },
  {
    ipa: 'ʃ',
    espeak: 'S',
    kind: 'consonant',
    name: 'sh',
    examples: ['[sh]e', 'na[ti]on'],
    place: 'postalveolar',
    manner: 'fricative',
    voiced: false,
  },
  {
    ipa: 'ʒ',
    espeak: 'Z',
    kind: 'consonant',
    name: 'zh',
    examples: ['mea[s]ure', 'vi[s]ion'],
    place: 'postalveolar',
    manner: 'fricative',
    voiced: true,
  },
  {
    ipa: 'x',
    espeak: 'x',
    kind: 'consonant',
    name: 'ch (Scottish)',
    examples: ['lo[ch]', 'Ba[ch]'],
    place: 'velar',
    manner: 'fricative',
    voiced: false,
    similar: ['k', 'h'],
  },
  {
    ipa: 'h',
    espeak: 'h',
    kind: 'consonant',
    name: 'h',
    examples: ['[h]at', 'a[h]ead'],
    place: 'glottal',
    manner: 'fricative',
    voiced: false,
  },
  {
    ipa: 'ɾ',
    aliases: ['ɾ̃'],
    espeak: '*',
    kind: 'consonant',
    name: 'flap t',
    examples: ['bu[tt]er', 'wa[t]er', 'la[dd]er'],
    note: 'The quick tap American English uses for t and d between vowels.',
    place: 'alveolar',
    manner: 'tap',
    voiced: true,
    similar: ['t', 'd', 'ɹ'],
  },
  {
    ipa: 'ɹ',
    aliases: ['r', 'ɻ', 'ʁ'],
    espeak: 'r',
    kind: 'consonant',
    name: 'r',
    examples: ['[r]ed', 've[r]y'],
    place: 'alveolar',
    manner: 'approximant',
    voiced: true,
    similar: ['l', 'w'],
  },
  {
    ipa: 'j',
    aliases: ['y'],
    espeak: 'j',
    kind: 'consonant',
    name: 'y',
    examples: ['[y]es', 'b[e]auty'],
    place: 'palatal',
    manner: 'approximant',
    voiced: true,
  },
  {
    ipa: 'w',
    aliases: ['ʍ'],
    espeak: 'w',
    kind: 'consonant',
    name: 'w',
    examples: ['[w]et', 'q[u]een'],
    place: 'velar',
    manner: 'approximant',
    voiced: true,
    similar: ['ɹ', 'v'],
  },
  {
    ipa: 'l',
    aliases: ['ɫ'],
    espeak: 'l',
    kind: 'consonant',
    name: 'l',
    examples: ['[l]eg', 'fee[l]'],
    place: 'alveolar',
    manner: 'lateral',
    voiced: true,
    similar: ['ɹ', 'l̩'],
  },

  // ── Syllabic consonants ───────────────────────────────────────
  {
    ipa: 'l̩',
    aliases: ['ɫ̩'],
    espeak: '@L',
    kind: 'syllabic',
    name: 'syllabic l',
    examples: ['bott[le]', 'litt[le]'],
    similar: ['l', 'ə'],
  },
  {
    ipa: 'n̩',
    espeak: 'n-',
    kind: 'syllabic',
    name: 'syllabic n',
    examples: ['butt[on]', 'hidd[en]'],
    similar: ['n', 'ə'],
  },
  {
    ipa: 'm̩',
    espeak: 'm-',
    kind: 'syllabic',
    name: 'syllabic m',
    examples: ['rhyth[m]', 'priso[m]'],
    similar: ['m', 'ə'],
  },
];

export const PHONEME_BY_IPA = new Map(PHONEMES.map((p) => [p.ipa, p]));

/** Every spelling (canonical + aliases) → phoneme, used by the tokenizer. */
export const SPELLINGS = (() => {
  const m = new Map();
  for (const p of PHONEMES) m.set(p.ipa.normalize('NFD'), p);
  // Aliases never override a canonical symbol.
  for (const p of PHONEMES)
    for (const a of p.aliases ?? []) {
      const key = a.normalize('NFD');
      if (!m.has(key)) m.set(key, p);
    }
  return m;
})();

export const MAX_SPELLING_LENGTH = Math.max(...[...SPELLINGS.keys()].map((k) => [...k].length));

export const isVowelLike = (p) => p.kind !== 'consonant';

export const PLACES = ['bilabial', 'labiodental', 'dental', 'alveolar', 'postalveolar', 'palatal', 'velar', 'glottal'];
export const MANNERS = ['plosive', 'affricate', 'nasal', 'fricative', 'tap', 'approximant', 'lateral'];

/** Splits "s[ee]d" into ["s", "ee", "d"] for highlighting. */
export function splitExample(example) {
  const m = /^(.*?)\[(.*?)\](.*)$/.exec(example);
  if (!m) return { before: example, focus: '', after: '', word: example };
  const [, before, focus, after] = m;
  const word = (before + focus + after)
    .replace(/\s*\(.*\)$/, '')
    .replace(/-/g, ' ')
    .trim();
  return { before, focus, after, word };
}

/** Suggested replacements: hand-picked ones first, then voicing partner and same-manner consonants. */
export function suggestionsFor(p) {
  const out = [];
  const add = (q) => {
    if (q && q !== p && !out.includes(q)) out.push(q);
  };
  for (const s of p.similar ?? []) add(PHONEME_BY_IPA.get(s));
  if (p.kind === 'consonant') {
    add(
      PHONEMES.find(
        (q) => q.kind === 'consonant' && q.place === p.place && q.manner === p.manner && q.voiced !== p.voiced,
      ),
    );
    for (const q of PHONEMES) if (q.kind === 'consonant' && q.manner === p.manner) add(q);
  }
  return out.slice(0, 8);
}
