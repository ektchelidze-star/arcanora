import { dictionaryData } from "@/lib/tarot/sources";
import { Dictionary } from "./Dictionary";

export const dynamic = "force-static";

/** Tarot card dictionary: the old meanings in the books' own words (Waite 1910; Crowley 1944, paraphrased). */
export default function TarotDictionaryPage() {
  return <Dictionary data={dictionaryData()} />;
}
