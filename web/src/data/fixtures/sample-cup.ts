/**
 * FICTIONAL sample cup for the map demo and tests (no real reading, no personal data).
 * Shapes are given in three languages only because this is a demo fixture; real observations come from
 * the reader in the client's language.
 */
import type { T3 } from "@/data/names";
import type { CupObservation } from "@/components/diagrams/cup/CupMap";

type SampleObs = Omit<CupObservation, "shape"> & { shape: T3 };

export const SAMPLE_CUP: SampleObs[] = [
  { id: "s1", zone: "A", clock: 5, radius: 0.18, clarity: "clear", photoIndex: 0, shape: { ka: "ფრინველის სილუეტი, ფრთები გაშლილი", en: "a bird's silhouette, wings spread", ru: "силуэт птицы с раскрытыми крыльями" }, direction: "away" },
  { id: "s2", zone: "B", clock: 1, radius: 0.5, clarity: "probable", photoIndex: 1, shape: { ka: "კიბის მსგავსი ზოლები", en: "ladder-like stripes", ru: "полосы, похожие на лестницу" } },
  { id: "s3", zone: "C", clock: 10, radius: 0.85, clarity: "ambiguous", photoIndex: 2, shape: { ka: "მუქი ლაქა, შესაძლოა ხე", en: "a dark patch, possibly a tree", ru: "тёмное пятно, возможно дерево" } },
  { id: "s4", zone: "C", clock: 2, radius: 0.9, clarity: "clear", photoIndex: 3, shape: { ka: "რგოლი", en: "a ring", ru: "кольцо" }, direction: "toward" },
  { id: "s5", zone: "D-left", clock: 8, radius: 0.6, clarity: "probable", photoIndex: 4, shape: { ka: "გზის მსგავსი ხაზი", en: "a road-like line", ru: "линия, похожая на дорогу" }, direction: "toward" },
];
