/**
 * FICTIONAL sample chart for the diagram preview and stories (DIAGRAMS-SPEC §0.7: no personal data).
 * Values are invented (same sample as design/preview.html), not calculated for any real birth.
 */
import type { WheelChart } from "@/components/diagrams/natal/NatalWheel";

export const SAMPLE_CHART: WheelChart = {
  asc: 125,
  mc: 32,
  cusps: [125, 152, 181, 212, 245, 279, 305, 332, 1, 32, 65, 99],
  bodies: [
    { id: "sun", lon: 48.2, house: 10, dignity: "peregrine", siderealLon: 24.3 },
    { id: "moon", lon: 212.6, house: 4, dignity: "fall", siderealLon: 188.7 },
    { id: "mercury", lon: 62.9, house: 11, dignity: "domicile", siderealLon: 39.0 },
    { id: "venus", lon: 31.4, house: 10, dignity: "domicile", siderealLon: 7.5 },
    { id: "mars", lon: 118.7, house: 12, dignity: "fall", siderealLon: 94.8 },
    { id: "jupiter", lon: 281.3, house: 6, dignity: "fall", siderealLon: 257.4 },
    { id: "saturn", lon: 303.4, house: 7, retro: true, dignity: "domicile", siderealLon: 279.5 },
    { id: "node", lon: 120.5, house: 12, retro: true, siderealLon: 96.6 },
  ],
  aspects: [
    { a: "sun", b: "jupiter", type: "trine", orb: 3.1, allowed: 12 },
    { a: "moon", b: "mars", type: "trine", orb: 3.9, allowed: 10 },
    { a: "venus", b: "saturn", type: "square", orb: 2.0, allowed: 8 },
    { a: "mars", b: "saturn", type: "opp", orb: 4.7, allowed: 8.5 },
    { a: "sun", b: "moon", type: "opp", orb: 15.6, allowed: 13.5 },
    { a: "mercury", b: "saturn", type: "trine", orb: 0.5, allowed: 8 },
  ],
};

/** FICTIONAL sample draw for the spread board preview. */
export const SAMPLE_DRAW = {
  spread: "celtic-cross-reed" as const,
  deck: "rws" as const,
  cards: [
    { position: 1, positionKey: "cc-reed-1", cardId: "major-star", reversed: false },
    { position: 2, positionKey: "cc-reed-2", cardId: "swords-03", reversed: true },
    { position: 3, positionKey: "cc-reed-3", cardId: "cups-03", reversed: false },
    { position: 4, positionKey: "cc-reed-4", cardId: "pentacles-10", reversed: false },
    { position: 5, positionKey: "cc-reed-5", cardId: "major-wheel", reversed: false },
    { position: 6, positionKey: "cc-reed-6", cardId: "wands-14", reversed: false },
    { position: 7, positionKey: "cc-reed-7", cardId: "cups-07", reversed: true },
    { position: 8, positionKey: "cc-reed-8", cardId: "major-strength", reversed: false },
    { position: 9, positionKey: "cc-reed-9", cardId: "swords-11", reversed: false },
    { position: 10, positionKey: "cc-reed-10", cardId: "major-sun", reversed: false },
  ],
};
