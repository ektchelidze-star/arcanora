import "server-only";
import { aiProviderDown } from "@/lib/http";
import { interpret, type Lang } from "./reader";
import type { RoleId } from "./roles";
import { releaseQuota, safeSave } from "./usage";
import { saveReading, type ReadingKind } from "@/lib/db/readings";
import { STREAM_ERROR, STREAM_SAVED } from "@/lib/stream";

/**
 * Streams an AI reading as plain text while it is written (owner 2026-12-01: a full reading takes 1–2 minutes;
 * an idle request of that length was being dropped and the client saw nothing). After the text, the saved
 * reading's id is appended as `[[ARCANORA_SAVED:<id>]]`; on failure the quota is refunded and an error marker sent.
 * The caller must already have reserved the quota for `userId`.
 */
export function streamReading(o: {
  userId: string; role: RoleId; language: Lang; verifiedData: unknown; question?: string;
  kind: ReadingKind; title: string; input: unknown;
}): Response {
  const enc = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(ctrl) {
      try {
        const r = await interpret({ role: o.role, language: o.language, verifiedData: o.verifiedData, question: o.question, onText: (d) => ctrl.enqueue(enc.encode(d)) });
        let id: string | null = null;
        await safeSave(async () => { id = await saveReading(o.userId, o.kind, o.title, o.input, r.text); });
        if (id) ctrl.enqueue(enc.encode(`\n${STREAM_SAVED}${id}]]`));
      } catch (e) {
        await releaseQuota(o.userId);
        ctrl.enqueue(enc.encode(STREAM_ERROR + (aiProviderDown(e) ? "ai_busy" : e instanceof Error ? e.message : "error")));
      }
      ctrl.close();
    },
  });
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" } });
}
