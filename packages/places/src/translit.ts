/**
 * Loose phonetic matching for Indian place names typed many ways ("Banglore", "Trivendrum",
 * "जयपुर"). Devanagari is romanised first, then both sides reduce to a consonant skeleton.
 */

const V: Record<string, string> = {
  अ: "a",
  आ: "aa",
  इ: "i",
  ई: "ii",
  उ: "u",
  ऊ: "uu",
  ऋ: "ri",
  ए: "e",
  ऐ: "ai",
  ओ: "o",
  औ: "au",
  ऑ: "o",
};
const M: Record<string, string> = {
  "ा": "aa",
  "ि": "i",
  "ी": "ii",
  "ु": "u",
  "ू": "uu",
  "ृ": "ri",
  "े": "e",
  "ै": "ai",
  "ो": "o",
  "ौ": "au",
  "ॉ": "o",
};
const C: Record<string, string> = {
  क: "k",
  ख: "kh",
  ग: "g",
  घ: "gh",
  ङ: "n",
  च: "ch",
  छ: "chh",
  ज: "j",
  झ: "jh",
  ञ: "n",
  ट: "t",
  ठ: "th",
  ड: "d",
  ढ: "dh",
  ण: "n",
  त: "t",
  थ: "th",
  द: "d",
  ध: "dh",
  न: "n",
  प: "p",
  फ: "ph",
  ब: "b",
  भ: "bh",
  म: "m",
  य: "y",
  र: "r",
  ल: "l",
  ळ: "l",
  व: "v",
  श: "sh",
  ष: "sh",
  स: "s",
  ह: "h",
  क़: "q",
  ख़: "kh",
  ग़: "g",
  ज़: "z",
  ड़: "r",
  ढ़: "rh",
  फ़: "f",
};
const NUKTA = "़";
const VIRAMA = "्";

/** Romanise Devanagari (ITRANS-like, inherent 'a' kept); other characters pass through. */
export function romanise(s: string): string {
  let out = "";
  const chars = [...s.normalize("NFC")];
  for (let i = 0; i < chars.length; i++) {
    let ch = chars[i] as string;
    if (chars[i + 1] === NUKTA) {
      ch += NUKTA;
      i++;
    }
    const cons = C[ch];
    if (cons !== undefined) {
      out += cons;
      const next = chars[i + 1];
      if (next === VIRAMA) i++;
      else if (next !== undefined && M[next] !== undefined) {
        out += M[next];
        i++;
      } else out += "a";
      continue;
    }
    if (V[ch] !== undefined) out += V[ch];
    else if (ch === "ं" || ch === "ँ") out += "n";
    else if (ch === "ः") out += "h";
    else if (M[ch] === undefined && ch !== VIRAMA) out += ch;
  }
  return out;
}

export function fold(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/**
 * Consonant skeleton: drops vowels and h/y/w-glides, merges common transliteration pairs
 * (z/j, q/k, c/k, ph/f, v/w), collapses doubled letters. "Visakhapatnam" and "विशाखापत्तनम"
 * both give "vskptnm"; "Bangalore" and "Banglore" give "bnglr".
 */
export function skeleton(s: string): string {
  const r = fold(romanise(s)).replace(/\s+/g, "");
  if (/[^a-z]/.test(r)) return "";
  return r
    .replace(/ph/g, "f")
    .replace(/ch/g, "0")
    .replace(/c/g, "k")
    .replace(/0/g, "c")
    .replace(/sh/g, "s")
    .replace(/w/g, "v")
    .replace(/z/g, "j")
    .replace(/q/g, "k")
    .replace(/x/g, "ks")
    .replace(/[aeiouyh]/g, "")
    .replace(/(.)\1+/g, "$1");
}
