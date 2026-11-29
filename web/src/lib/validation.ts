import { z } from "zod";

export const LangSchema = z.enum(["ka", "en", "ru"]);

const isTimeZone = (tz: string) => {
  try { new Intl.DateTimeFormat("en", { timeZone: tz }); return true; } catch { return false; }
};

export const BirthSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  timeAccuracy: z.enum(["exact", "approximate", "unknown"]),
  latitude: z.number().min(-89.9).max(89.9),
  longitude: z.number().min(-180).max(180),
  timeZone: z.string().refine(isTimeZone, "Unknown IANA time zone"),
}).refine((b) => b.timeAccuracy === "unknown" || !!b.time, { message: "Time required unless unknown", path: ["time"] })
  .refine((b) => { const y = +b.date.slice(0, 4); return y >= 1800 && y <= 2100; }, { message: "Year must be 1800–2100", path: ["date"] });
export type BirthData = z.infer<typeof BirthSchema>;

export const QuestionSchema = z.string().trim().max(1000).optional();


export const NumerologySchema = z.object({
  name: z.string().trim().min(1).max(200),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  uStrategy: z.enum(["modern-400", "historical-digraph"]).default("historical-digraph"),
});

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_CUP_IMAGES = 6;
