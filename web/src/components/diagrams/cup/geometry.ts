/**
 * Cup map geometry (DIAGRAMS-SPEC §3). Top-down view; clock positions are relative to the cup,
 * with the handle at 3 o'clock by default. `handleClock` rotates the whole map.
 */
export type Zone = "A" | "B" | "C" | "D-left" | "D-right";

export const ZONE_RADII = { A: [0, 0.3], B: [0.3, 0.7], C: [0.7, 1] } as const;

/** Zone from radius (A/B/C); D (left/right halves) is an overlay classification. */
export const zoneOfRadius = (r: number): "A" | "B" | "C" => (r < 0.3 ? "A" : r < 0.7 ? "B" : "C");

/** Screen position of a clock-hour (1–12, fractional allowed) at radius r (0–1). */
export function clockToXY(clock: number, r: number, R: number, cx: number, cy: number, handleClock = 3) {
  // Rotate so the handle sits at 3 o'clock on screen.
  const rotated = clock - (handleClock - 3);
  const deg = 90 - rotated * 30; // 12 → 90° (top), 3 → 0° (right)
  const a = (deg * Math.PI) / 180;
  return { x: cx + r * R * Math.cos(a), y: cy - r * R * Math.sin(a) };
}
