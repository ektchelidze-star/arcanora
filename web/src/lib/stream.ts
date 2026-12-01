/** Marker the server appends to a streamed text response when generation fails midway (shared by server and browser). */
export const STREAM_ERROR = "[[ARCANORA_STREAM_ERROR]]";
/** Marker the server appends after a streamed reading has been saved: `${STREAM_SAVED}<id>]]`. */
export const STREAM_SAVED = "[[ARCANORA_SAVED:";
/** Splits a streamed text into the visible reading and the saved id (if the end marker has arrived). */
export function splitSaved(full: string): { text: string; savedId: string | null } {
  const i = full.indexOf(STREAM_SAVED);
  if (i < 0) return { text: full, savedId: null };
  const m = full.slice(i + STREAM_SAVED.length).match(/^([0-9a-f-]{36})\]\]/);
  return { text: full.slice(0, i).trimEnd(), savedId: m ? m[1] : null };
}
