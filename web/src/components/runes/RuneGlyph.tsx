/**
 * Elder Futhark drawn as carved strokes (owner 2026-11-30: our own drawings instead of a font, so every device
 * shows the same historical forms). Grid 10 × 16; each rune is a few straight cuts, as on stone and wood.
 */
const P: Record<string, string> = {
  "ᚠ": "M3 1V15M3 6L8 2M3 10L8 6",
  "ᚢ": "M3 15V1L7 5V15",
  "ᚦ": "M3 1V15M3 5L7 8L3 11",
  "ᚨ": "M3 1V15M3 1L7 4.5M3 5.5L7 9",
  "ᚱ": "M3 15V1L7 4L3 7L7 15",
  "ᚲ": "M7 4L3 8L7 12",
  "ᚷ": "M2 2L8 14M8 2L2 14",
  "ᚹ": "M3 15V1L7 4L3 7",
  "ᚺ": "M3 1V15M7 1V15M3 6L7 10",
  "ᚾ": "M5 1V15M2 6L8 10",
  "ᛁ": "M5 1V15",
  "ᛃ": "M4.5 3L1.5 6.5L4.5 10M5.5 6L8.5 9.5L5.5 13",
  "ᛇ": "M5 1V15M5 1L8 4M5 15L2 12",
  "ᛈ": "M3 1V15M3 1L6.5 4.5L8 2.5M3 15L6.5 11.5L8 13.5",
  "ᛉ": "M5 15V1M5 6L2 2M5 6L8 2",
  "ᛊ": "M7 1L3 6L7 10L3 15",
  "ᛏ": "M5 1V15M2 4.5L5 1L8 4.5",
  "ᛒ": "M3 1V15M3 1L7 4.5L3 8L7 11.5L3 15",
  "ᛖ": "M2 15V1L5 5L8 1V15",
  "ᛗ": "M2 15V1L8 7M8 15V1L2 7",
  "ᛚ": "M3 15V1L7 5",
  "ᛜ": "M5 4L8 8L5 12L2 8Z",
  "ᛞ": "M2 2V14L8 2V14L2 2",
  "ᛟ": "M2 15L8 7L5 3L2 7L8 15",
};

export const hasRuneDrawing = (c: string) => c in P;

export function RuneGlyph({ char, className }: { char: string; className?: string }) {
  const d = P[char];
  if (!d) return <>{char}</>;
  return (
    <svg viewBox="-1.5 -1.5 13 19" className={className ?? "rune-glyph"} aria-hidden focusable="false">
      {/* the cut: a dark groove, then the stained stroke slightly up-left of it */}
      <path d={d} fill="none" stroke="rgb(0 0 0 / .5)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" transform="translate(.25 .35)" />
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
