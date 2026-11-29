/**
 * Natal wheel geometry (DIAGRAMS-SPEC §1). Ascendant at 9 o'clock, zodiac counter-clockwise.
 *   θ = 180 + (lon − asc);  x = cx + r·cos θ;  y = cy − r·sin θ   (SVG y points down)
 */
export const norm360 = (x: number) => ((x % 360) + 360) % 360;

export const screenAngle = (lon: number, asc: number) => norm360(180 + (lon - asc));

export function toXY(lon: number, r: number, asc: number, cx: number, cy: number) {
  const a = (screenAngle(lon, asc) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
}

/** Signed shortest difference b − a in (−180, 180]. */
const diff = (a: number, b: number) => { const d = norm360(b - a); return d > 180 ? d - 360 : d; };

/**
 * Collision avoidance: returns display longitudes so that circular neighbours are at least `minGap`
 * degrees apart, preserving zodiacal order and moving glyphs as little as possible.
 * Method: cut the circle at its widest gap, then merge overlapping clusters left to right; each cluster
 * is centred on the mean of its true longitudes (least-squares displacement). If the bodies cannot fit
 * (n·minGap > 360) the gap shrinks to 360/n.
 */
export function spreadLongitudes<T extends { lon: number }>(items: T[], minGap = 7): (T & { displayLon: number })[] {
  const n = items.length;
  if (n === 0) return [];
  const sorted = items.map((it) => ({ ...it, displayLon: norm360(it.lon) })).sort((a, b) => a.displayLon - b.displayLon);
  if (n === 1) return sorted;
  const gap = Math.min(minGap, 360 / n);

  // Start the line just after the widest gap.
  let cut = 0, widest = -1;
  for (let i = 0; i < n; i++) {
    const g = norm360(sorted[(i + 1) % n].displayLon - sorted[i].displayLon) || 360;
    if (g > widest) { widest = g; cut = (i + 1) % n; }
  }
  const line = [...sorted.slice(cut), ...sorted.slice(0, cut)];
  const base = line[0].displayLon;
  const x = line.map((p) => norm360(p.displayLon - base)); // monotonic in [0, 360)

  type Cluster = { start: number; count: number; sum: number };
  const clusters: Cluster[] = [];
  const place = (c: Cluster) => c.sum / c.count - ((c.count - 1) * gap) / 2; // first member's position
  for (let i = 0; i < n; i++) {
    clusters.push({ start: i, count: 1, sum: x[i] });
    while (clusters.length > 1) {
      const b = clusters[clusters.length - 1], a = clusters[clusters.length - 2];
      if (place(b) - (place(a) + (a.count - 1) * gap) >= gap - 1e-9) break;
      a.count += b.count; a.sum += b.sum; clusters.pop();
    }
  }
  const pos = new Array<number>(n);
  for (const c of clusters) for (let k = 0; k < c.count; k++) pos[c.start + k] = place(c) + k * gap;
  // Across the wrap point the line may now be too tight: fall back to even spacing from the first glyph.
  if (pos[n - 1] - pos[0] > 360 - gap + 1e-9) for (let k = 0; k < n; k++) pos[k] = pos[0] + (k * 360) / n;

  return line.map((p, i) => ({ ...p, displayLon: norm360(pos[i] + base) }));
}

/** Minimum circular gap between consecutive display longitudes (for tests and QA). */
export function minCircularGap(lons: number[]): number {
  const s = lons.map(norm360).sort((a, b) => a - b);
  let m = Infinity;
  for (let i = 0; i < s.length; i++) m = Math.min(m, norm360(s[(i + 1) % s.length] - s[i]) || 360);
  return m;
}

export { diff as angularDiff };

/** Degree-minute within sign, e.g. 25°57′. */
export function formatDegMin(lon: number) {
  const d = norm360(lon) % 30;
  let deg = Math.floor(d);
  let min = Math.round((d - deg) * 60);
  if (min === 60) { deg += 1; min = 0; }
  return `${deg}°${String(min).padStart(2, "0")}′`;
}
