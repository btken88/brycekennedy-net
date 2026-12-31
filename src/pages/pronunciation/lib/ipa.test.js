import { describe, expect, it } from 'vitest';
import { tokenize, tokensToEspeak, tokensToIpa } from './ipa';

const phones = (ipa) => tokenize(ipa).map((t) => t.text);

describe('tokenize', () => {
  it('strips slashes and splits into phonemes', () => {
    expect(phones('/ˈfɑːðɚ/')).toEqual(['ˈ', 'f', 'ɑː', 'ð', 'ɚ']);
  });

  it('uses longest match for diphthongs and affricates', () => {
    expect(phones('/tʃeɪn/')).toEqual(['tʃ', 'eɪ', 'n']);
    expect(phones('/d͡ʒʌdʒ/')).toEqual(['dʒ', 'ʌ', 'dʒ']);
    expect(phones('/naɪt/')).toEqual(['n', 'aɪ', 't']);
  });

  it('normalises alias spellings', () => {
    expect(phones('/ˈwɔtəɹ/')).toEqual(['ˈ', 'w', 'ɔː', 't', 'ə', 'ɹ']);
    expect(phones('[ɡoʊ]')).toEqual(['ɡ', 'oʊ']);
    expect(phones('/gəʊ/')).toEqual(['ɡ', 'oʊ']);
    expect(phones('/bed/')).toEqual(['b', 'ɛ', 'd']);
  });

  it('keeps optional sounds and the first variant only', () => {
    expect(phones('/ˈfɑːðə(ɹ)/, /ˈfɑðɚ/')).toEqual(['ˈ', 'f', 'ɑː', 'ð', 'ə', 'ɹ']);
  });

  it('reads syllabic consonants and drops diacritics', () => {
    expect(phones('/ˈbʌʔn̩/')).toEqual(['ˈ', 'b', 'ʌ', 'ʔ', 'n̩']);
    expect(phones('/ˈlɪɾl̩/')).toEqual(['ˈ', 'l', 'ɪ', 'ɾ', 'l̩']);
    expect(phones('/pʰɪn/')).toEqual(['p', 'ɪ', 'n']);
  });

  it('marks syllable breaks and unknown symbols', () => {
    const t = tokenize('/ˈwɑ.tɚ☃/');
    expect(t.map((x) => x.type)).toEqual(['stress', 'phone', 'phone', 'break', 'phone', 'phone', 'unknown']);
  });

  it('round-trips to IPA text', () => {
    expect(tokensToIpa(tokenize('/ˈæp.əl/'))).toBe('ˈæp.əl');
  });
});

describe('tokensToEspeak', () => {
  const es = (ipa, voice = 'en-us') => tokensToEspeak(tokenize(ipa), voice);

  it('maps phonemes and stress, separated by |', () => {
    expect(es('/ˈfɑːðɚ/')).toBe("'f|A:|D|3");
    expect(es('/əˈbaʊt/')).toBe("@'b|aU|t");
  });

  it('keeps t + ʃ apart', () => {
    expect(es('/ˈnʌtʃɛl/')).toBe("'n|V|tS|E|l");
    expect(es('/ˈnʌt.ʃɛl/')).toBe("'n|V|t|S|E|l");
  });

  it('merges vowel + r into r-coloured vowels only before a consonant or word end', () => {
    expect(es('/kɑɹ/')).toBe('k|A@');
    expect(es('/ˈkɑɹt/')).toBe("'k|A@|t");
    expect(es('/ˈkæɹi/')).toBe("'k|a|r|i");
    expect(es('/ˈɛɹə/')).toBe("'E|r|@");
    expect(es('/kɑɹ/', 'en-gb')).toBe('k|A@');
  });

  it('reads bare /i/ as long except at an unstressed word end', () => {
    expect(es('/si/')).toBe('s|i:');
    expect(es('/ˈhæpi/')).toBe("'h|a|p|i");
    expect(es('/ˈsit/')).toBe("'s|i:|t");
  });

  it('separates words and skips unknown symbols', () => {
    expect(es('/ʌ oʊ☃/')).toBe('V oU');
  });
});
