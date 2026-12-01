/**
 * The 28 Arabic lunar mansions (manāzil al-qamar) in the Latin-Hermetic tradition.
 * Division: 28 equal arcs of 12°51'26" from 0° tropical Aries (Agrippa, Three Books II.33;
 * Picatrix I.4). This is NOT the Indian nakshatra system (27 sidereal arcs) — the two are kept apart.
 * Names: Latinised forms as in Agrippa II.33 (spellings vary between editions; verify before citing
 * with a page number — Book II is not in the local library).
 */
export const MANSION_ARC = 360 / 28;

export const MANSIONS = [
  "Alnath", "Allothaim", "Achaomazon", "Aldebaram", "Alchataya", "Alhanna", "Aldimiach",
  "Alnaza", "Archaam", "Algelioche", "Azobra", "Alzarpha", "Alhaire", "Achureth",
  "Agrapha", "Azubene", "Alchil", "Alchas", "Allatha", "Abnahaya", "Abeda",
  "Sadahacha", "Zabadola", "Sadabath", "Sadalabra", "Alpharg", "Alcharya", "Albotham",
] as const;

/** 0-based mansion index for a tropical ecliptic longitude. */
export function mansionOf(lon: number): number {
  const x = ((lon % 360) + 360) % 360;
  return Math.min(27, Math.floor(x / MANSION_ARC));
}

/** Start and end longitude of mansion i (0-based). */
export const mansionRange = (i: number) => [i * MANSION_ARC, (i + 1) * MANSION_ARC] as const;
