import { MAX_SPELLING_LENGTH, PHONEME_BY_IPA, SPELLINGS, isVowelLike } from './phonemes';

let uidCounter = 0;
export const newUid = () => `t${++uidCounter}`;

const STRESS = { ˈ: 'ˈ', "'": 'ˈ', ˌ: 'ˌ' };
/** Marks that modify the previous segment but don't change which phoneme we synthesize. */
const MODIFIER_RE = /^[̀-ͯʰ-˿ᴬ-ᶿ‿]$/u;
const isModifier = (c) => c !== 'ˈ' && c !== 'ˌ' && MODIFIER_RE.test(c);
const SYLLABIC_MARK = '̩';
const TIE = /[͜͡]/gu;

/**
 * Cleans up a dictionary IPA string: strips /slashes/ and [brackets],
 * keeps the content of optional (parenthesised) sounds, and takes only the
 * first of several comma-separated variants.
 */
export function cleanIpa(raw) {
  return raw
    .split(/[,;]|\bor\b/)[0]
    .replace(/[/[\]()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Splits an IPA string into phoneme tokens using greedy longest-match against the inventory. */
export function tokenize(raw) {
  // Decompose so combining marks (e.g. syllabic ̩) are separate code points, and drop tie bars.
  const chars = [...cleanIpa(raw).normalize('NFD').replace(TIE, '')];
  const tokens = [];
  let i = 0;
  while (i < chars.length) {
    const c = chars[i];
    if (c === ' ') {
      if (tokens.length && tokens[tokens.length - 1].type !== 'space')
        tokens.push({ uid: newUid(), type: 'space', text: ' ' });
      i++;
      continue;
    }
    if (c === 'ˈ' || c === 'ˌ' || (c === "'" && i + 1 < chars.length)) {
      tokens.push({ uid: newUid(), type: 'stress', text: STRESS[c] });
      i++;
      continue;
    }
    if (c === '.' || c === '‧' || c === '-') {
      tokens.push({ uid: newUid(), type: 'break', text: '.' });
      i++;
      continue;
    }

    let match;
    let len = 0;
    for (let n = Math.min(MAX_SPELLING_LENGTH, chars.length - i); n > 0; n--) {
      const p = SPELLINGS.get(chars.slice(i, i + n).join(''));
      if (p) {
        match = p;
        len = n;
        break;
      }
    }

    if (match) {
      let ph = match;
      let consumed = len;
      // Syllabic l / n / m written with a combining mark after the letter.
      if (chars[i + consumed] === SYLLABIC_MARK) {
        const syllabic = PHONEME_BY_IPA.get(ph.ipa + SYLLABIC_MARK);
        if (syllabic) ph = syllabic;
        consumed++;
      }
      // Swallow trailing diacritics / length marks we don't model.
      while (i + consumed < chars.length && isModifier(chars[i + consumed])) consumed++;
      tokens.push({ uid: newUid(), type: 'phone', text: ph.ipa, phoneme: ph.ipa });
      i += consumed;
      continue;
    }

    if (isModifier(c)) {
      i++;
      continue;
    }
    tokens.push({ uid: newUid(), type: 'unknown', text: c });
    i++;
  }
  while (tokens.length && tokens[tokens.length - 1].type === 'space') tokens.pop();
  return tokens;
}

/** Renders tokens back to an IPA string. */
export function tokensToIpa(tokens) {
  return tokens.map((t) => t.text).join('');
}

/** Vowel + following /ɹ/ (not before another vowel) → eSpeak's r-coloured vowel phonemes. */
const RHOTIC = {
  ɑː: { 'en-us': 'A@', 'en-gb': 'A@' },
  ɔː: { 'en-us': 'o@', 'en-gb': 'O@' },
  oʊ: { 'en-us': 'o@', 'en-gb': 'O@' },
  ɛ: { 'en-us': 'e@', 'en-gb': 'e@' },
  ɛə: { 'en-us': 'e@', 'en-gb': 'e@' },
  eɪ: { 'en-us': 'e@', 'en-gb': 'e@' },
  ɪ: { 'en-us': 'i@3', 'en-gb': 'i@' },
  iː: { 'en-us': 'i@3', 'en-gb': 'i@' },
  ɪə: { 'en-us': 'i@3', 'en-gb': 'i@' },
  ʊ: { 'en-us': 'U@', 'en-gb': 'U@' },
  uː: { 'en-us': 'U@', 'en-gb': 'U@' },
  ʊə: { 'en-us': 'U@', 'en-gb': 'U@' },
  ə: { 'en-us': '3', 'en-gb': '3' },
  ɜː: { 'en-us': '3:', 'en-gb': '3:' },
  aɪ: { 'en-us': 'aI3', 'en-gb': 'aI@' },
};

const phonemeOf = (t) => (t?.type === 'phone' && t.phoneme ? PHONEME_BY_IPA.get(t.phoneme) : undefined);

/**
 * Converts IPA tokens to an eSpeak-NG phoneme string (the part that goes
 * inside `[[ ]]`). Phonemes are joined with `|` so eSpeak never fuses two
 * neighbours (e.g. t + ʃ) into a different phoneme.
 */
export function tokensToEspeak(tokens, voice = 'en-us') {
  const words = [[]];
  const skip = new Set();
  const nextPhoneIndex = (from) => {
    for (let j = from; j < tokens.length; j++) {
      if (tokens[j].type === 'phone') return j;
      if (tokens[j].type === 'space') return -1;
    }
    return -1;
  };

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const word = words[words.length - 1];
    if (skip.has(i)) continue;
    if (t.type === 'space') {
      if (word.length) words.push([]);
      continue;
    }
    if (t.type === 'stress') {
      word.push(t.text === 'ˌ' ? ',' : "'");
      continue;
    }
    const p = phonemeOf(t);
    if (!p) continue; // breaks and unknown symbols are not voiced

    let code = p.espeak;

    // Merge vowel + ɹ into an r-coloured vowel when the ɹ isn't the onset of a following syllable.
    const ni = nextPhoneIndex(i + 1);
    const next = phonemeOf(tokens[ni]);
    if (next?.ipa === 'ɹ' && RHOTIC[p.ipa]) {
      const after = phonemeOf(tokens[nextPhoneIndex(ni + 1)]);
      if (!after || !isVowelLike(after)) {
        code = RHOTIC[p.ipa][voice];
        skip.add(ni);
      }
    }

    // A bare /i/ is only the short "happy" vowel at the unstressed end of a word.
    if (p.ipa === 'i' && !(ni === -1 && !isStressed(tokens, i))) code = 'i:';

    word.push(code);
  }

  return words
    .filter((w) => w.length)
    .map((w) =>
      w.reduce((acc, part) => {
        if (part === "'" || part === ',') return acc + part;
        const prev = acc[acc.length - 1];
        return acc + (acc && prev !== "'" && prev !== ',' ? '|' : '') + part;
      }, ''),
    )
    .join(' ');
}

/** True if a stress mark sits between the previous vowel (or word start) and token i. */
function isStressed(tokens, i) {
  let vowelsInWord = 0;
  let stressed = false;
  for (let j = i - 1; j >= 0; j--) {
    const t = tokens[j];
    if (t.type === 'space') break;
    if (t.type === 'stress' && vowelsInWord === 0) stressed = true;
    const p = phonemeOf(t);
    if (p && isVowelLike(p)) vowelsInWord++;
  }
  // A one-vowel word ("see" /si/) is stressed even without a mark.
  return stressed || vowelsInWord === 0;
}

/** Inverse map for showing eSpeak's own output with friendly symbols. */
export const phonemeFor = (ipa) => PHONEME_BY_IPA.get(ipa);
