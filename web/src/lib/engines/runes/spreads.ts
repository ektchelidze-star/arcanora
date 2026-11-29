/** Rune spreads — positions as Blum, The New Book of Runes ("Runemal" chapter, PDF pp. 31–33), defines them. */
export type SpreadId = "single" | "three" | "five" | "norns";
export interface Spread { id: SpreadId; positions: { key: string; en: string; ka: string; ru: string }[]; layout: string; source: string }

const P = (key: string, en: string, ka: string, ru: string) => ({ key, en, ka, ru });
export const SPREADS: Record<SpreadId, Spread> = {
  single: { id: "single", layout: "one rune", source: "Blum — Odin's Rune",
    positions: [P("overview", "Overview of the situation", "სიტუაციის მიმოხილვა", "Обзор ситуации")] },
  three: { id: "three", layout: "placed right to left in order of drawing", source: "Blum — Three Rune Spread",
    positions: [P("situation", "The situation as it is", "სიტუაცია, როგორიც არის", "Ситуация как она есть"),
      P("course", "Course of action called for", "საჭირო მოქმედება", "Требуемый образ действий"),
      P("new", "The new situation that will evolve", "ახალი სიტუაცია, რომელიც განვითარდება", "Новая ситуация, которая сложится")] },
  five: { id: "five", layout: "one below the other", source: "Blum — Five Rune Spread",
    positions: [P("overview", "Overview of the situation", "სიტუაციის მიმოხილვა", "Обзор ситуации"),
      P("challenge", "Challenge", "გამოწვევა", "Вызов"),
      P("course", "Course of action called for", "საჭირო მოქმედება", "Требуемый образ действий"),
      P("sacrifice", "Sacrifice", "მსხვერპლი", "Жертва"),
      P("new", "New situation evolving", "ვითარდება ახალი სიტუაცია", "Складывается новая ситуация")] },
  /** Thorsson, The Runecaster's Handbook (OCR), "The Nornic Runecast", PDF pp. 104–105. */
  norns: { id: "norns", layout: "three lots laid 1-2-3 (Urdhr, Verdhandi, Skuld)", source: "Thorsson — Nornic Runecast",
    positions: [P("urdhr", "Urdhr — the root: what has come about", "ურდი — ფესვი: რაც უკვე მოხდა", "Урд — корень: то, что уже сложилось"),
      P("verdhandi", "Verdhandi — what is happening now", "ვერდანდი — რაც ახლა ხდება", "Верданди — то, что происходит сейчас"),
      P("skuld", "Skuld — what should come about from the first two", "სკულდი — რაც პირველი ორიდან უნდა მოხდეს", "Скульд — то, что должно последовать из первых двух")] },
};
