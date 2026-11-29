/**
 * Runic alphabets (owner 2026-11-29: Runic Divination module). Characters are Unicode Runic block (U+16A0–U+16FF).
 * Elder Futhark names and sound values: Thorsson, Futhark: A Handbook of Rune Magic (1984), "Lore of the Elder Futhark"
 * (PDF pp. 37–86), reconstructed Proto-Germanic (GMC) names. Ætt grouping: three rows of eight (Thorsson, same chapter).
 * Younger Futhark and Anglo-Saxon Futhorc rows: standard letter rows; their divinatory use is NOT enabled (no
 * documented method in the library yet) — they serve the alphabet explorer and transliteration only.
 */
export interface Rune {
  id: string; char: string; name: string; sound: string;
  aett?: 1 | 2 | 3; index: number;
  /** Looks the same rotated 180°: no reversed reading (9 runes, matching Blum's count of nine). */
  symmetric?: boolean;
}

const E = (index: number, id: string, char: string, sound: string, symmetric = false): Rune =>
  ({ id, char, name: id[0].toUpperCase() + id.slice(1), sound, aett: (Math.floor((index - 1) / 8) + 1) as 1 | 2 | 3, index, symmetric });

export const ELDER: Rune[] = [
  E(1, "fehu", "ᚠ", "f"), E(2, "uruz", "ᚢ", "u"), E(3, "thurisaz", "ᚦ", "th (þ)"), E(4, "ansuz", "ᚨ", "a"),
  E(5, "raidho", "ᚱ", "r"), E(6, "kenaz", "ᚲ", "k"), E(7, "gebo", "ᚷ", "g", true), E(8, "wunjo", "ᚹ", "w"),
  E(9, "hagalaz", "ᚺ", "h", true), E(10, "naudhiz", "ᚾ", "n", true), E(11, "isa", "ᛁ", "i", true), E(12, "jera", "ᛃ", "j (y)", true),
  E(13, "eihwaz", "ᛇ", "ei / ï", true), E(14, "perthro", "ᛈ", "p"), E(15, "elhaz", "ᛉ", "-z (-R)"), E(16, "sowilo", "ᛊ", "s", true),
  E(17, "tiwaz", "ᛏ", "t"), E(18, "berkano", "ᛒ", "b"), E(19, "ehwaz", "ᛖ", "e"), E(20, "mannaz", "ᛗ", "m"),
  E(21, "laguz", "ᛚ", "l"), E(22, "ingwaz", "ᛜ", "ng", true), E(23, "dagaz", "ᛞ", "d", true), E(24, "othala", "ᛟ", "o"),
];

const R = (index: number, name: string, char: string, sound: string): Rune => ({ id: name.toLowerCase(), char, name, sound, index });

/** Younger Futhark, long-branch forms (16). */
export const YOUNGER: Rune[] = [
  R(1, "Fé", "ᚠ", "f"), R(2, "Úr", "ᚢ", "u, o, v, w"), R(3, "Þurs", "ᚦ", "þ, ð"), R(4, "Óss", "ᚬ", "ą, o"),
  R(5, "Reið", "ᚱ", "r"), R(6, "Kaun", "ᚴ", "k, g"), R(7, "Hagall", "ᚼ", "h"), R(8, "Nauðr", "ᚾ", "n"),
  R(9, "Ísa", "ᛁ", "i, e, j"), R(10, "Ár", "ᛅ", "a, æ"), R(11, "Sól", "ᛋ", "s"), R(12, "Týr", "ᛏ", "t, d"),
  R(13, "Bjarkan", "ᛒ", "b, p"), R(14, "Maðr", "ᛘ", "m"), R(15, "Lögr", "ᛚ", "l"), R(16, "Yr", "ᛦ", "-R"),
];

/** Anglo-Saxon Futhorc (the 29 staves of the Old English Rune Poem order). */
export const FUTHORC: Rune[] = [
  R(1, "Feoh", "ᚠ", "f"), R(2, "Ur", "ᚢ", "u"), R(3, "Þorn", "ᚦ", "þ"), R(4, "Os", "ᚩ", "o"), R(5, "Rad", "ᚱ", "r"),
  R(6, "Cen", "ᚳ", "c"), R(7, "Gyfu", "ᚷ", "g"), R(8, "Wynn", "ᚹ", "w"), R(9, "Hægl", "ᚻ", "h"), R(10, "Nyd", "ᚾ", "n"),
  R(11, "Is", "ᛁ", "i"), R(12, "Ger", "ᛄ", "j"), R(13, "Eoh", "ᛇ", "eo"), R(14, "Peorð", "ᛈ", "p"), R(15, "Eolh", "ᛉ", "x"),
  R(16, "Sigel", "ᛋ", "s"), R(17, "Tir", "ᛏ", "t"), R(18, "Beorc", "ᛒ", "b"), R(19, "Eh", "ᛖ", "e"), R(20, "Mann", "ᛗ", "m"),
  R(21, "Lagu", "ᛚ", "l"), R(22, "Ing", "ᛝ", "ng"), R(23, "Dæg", "ᛞ", "d"), R(24, "Eþel", "ᛟ", "œ"), R(25, "Ac", "ᚪ", "a"),
  R(26, "Æsc", "ᚫ", "æ"), R(27, "Yr", "ᚣ", "y"), R(28, "Ior", "ᛡ", "io"), R(29, "Ear", "ᛠ", "ea"),
];

export const ALPHABETS = { elder: ELDER, younger: YOUNGER, futhorc: FUTHORC } as const;
export type AlphabetId = keyof typeof ALPHABETS;

// ---------- Transliteration (NOT translation) --------------------------------------------------
/**
 * Latin → Elder Futhark, letter by letter with a few digraphs. This writes modern text in runic letters;
 * it is not Proto-Germanic or Old Norse, and the site says so.
 */
const DIGRAPHS: [string, string][] = [["th", "ᚦ"], ["ng", "ᛜ"], ["ei", "ᛇ"]];
const SINGLE: Record<string, string> = {
  a: "ᚨ", b: "ᛒ", c: "ᚲ", d: "ᛞ", e: "ᛖ", f: "ᚠ", g: "ᚷ", h: "ᚺ", i: "ᛁ", j: "ᛃ", k: "ᚲ", l: "ᛚ", m: "ᛗ", n: "ᚾ",
  o: "ᛟ", p: "ᛈ", q: "ᚲ", r: "ᚱ", s: "ᛊ", t: "ᛏ", u: "ᚢ", v: "ᚹ", w: "ᚹ", x: "ᚲᛊ", y: "ᛃ", z: "ᛉ",
};
export function toElderFuthark(text: string): string {
  const s = text.toLowerCase();
  let out = "";
  for (let i = 0; i < s.length; ) {
    const dg = DIGRAPHS.find(([d]) => s.startsWith(d, i));
    if (dg) { out += dg[1]; i += 2; continue; }
    const ch = s[i];
    out += SINGLE[ch] ?? (/\s/.test(ch) ? "᛫" : ch);
    i++;
  }
  return out;
}
/** Elder Futhark → Latin (one letter per rune). */
export function fromElderFuthark(text: string): string {
  const map = new Map(ELDER.map((r) => [r.char, r.sound.split(/[ (/]/)[0].replace(/^-/, "")]));
  return [...text].map((c) => (c === "᛫" ? " " : map.get(c) ?? c)).join("");
}
