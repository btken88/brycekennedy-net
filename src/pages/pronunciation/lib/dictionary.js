/**
 * Client for the Free Dictionary API (https://dictionaryapi.dev/), which
 * needs no key and returns IPA transcriptions plus recorded audio for many
 * English words.
 */

export class WordNotFoundError extends Error {}

const accentFromAudio = (url) => {
  const m = /-(us|uk|au|ca|ie|nz)\.mp3$/i.exec(url);
  return m ? m[1].toUpperCase() : undefined;
};

export async function lookUp(word, signal) {
  const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, { signal });
  if (res.status === 404) throw new WordNotFoundError(`No dictionary entry for “${word}”.`);
  if (!res.ok) throw new Error(`Dictionary lookup failed (${res.status}).`);
  const entries = await res.json();

  const pronunciations = [];
  const seen = new Set();
  const add = (ipa, audio) => {
    if (!ipa?.trim()) return;
    const key = ipa.trim();
    const existing = pronunciations.find((p) => p.ipa === key);
    if (existing) {
      if (!existing.audio && audio) {
        existing.audio = audio;
        existing.accent = accentFromAudio(audio);
      }
      return;
    }
    if (seen.has(key)) return;
    seen.add(key);
    pronunciations.push({ ipa: key, audio: audio || undefined, accent: audio ? accentFromAudio(audio) : undefined });
  };

  for (const e of entries) {
    for (const p of e.phonetics ?? []) add(p.text, p.audio);
    add(e.phonetic);
  }

  // Recordings without a transcription can still be played next to the first IPA.
  const orphanAudio = entries.flatMap((e) => e.phonetics ?? []).find((p) => p.audio && !p.text)?.audio;
  if (orphanAudio && pronunciations.length && !pronunciations.some((p) => p.audio)) {
    pronunciations[0].audio = orphanAudio;
    pronunciations[0].accent = accentFromAudio(orphanAudio);
  }

  const meanings = [];
  for (const e of entries)
    for (const m of e.meanings ?? []) {
      const existing = meanings.find((x) => x.partOfSpeech === m.partOfSpeech);
      const defs = m.definitions.map((d) => d.definition);
      if (existing) existing.definitions.push(...defs);
      else meanings.push({ partOfSpeech: m.partOfSpeech, definitions: defs });
    }

  return { word: entries[0]?.word ?? word, pronunciations, meanings, sourceUrl: entries[0]?.sourceUrls?.[0] };
}
