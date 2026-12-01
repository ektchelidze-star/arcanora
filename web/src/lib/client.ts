"use client";
import { STREAM_ERROR } from "./stream";

export class ApiError extends Error {
  constructor(public code: string, message: string, public details?: unknown) { super(message); }
}

export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  return handle<T>(res);
}

export async function postForm<T>(url: string, form: FormData): Promise<T> {
  return handle<T>(await fetch(url, { method: "POST", body: form }));
}

/** POST and read a streamed plain-text response; `onText` receives the text so far. */
export async function postStream(url: string, body: unknown, onText: (full: string) => void): Promise<string> {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "x-stream": "1" }, body: JSON.stringify(body) });
  if (!res.ok || !res.body) return handle<never>(res);
  const reader = res.body.getReader(), dec = new TextDecoder();
  let full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    full += dec.decode(value, { stream: true });
    const i = full.indexOf(STREAM_ERROR);
    if (i >= 0) { onText(full.slice(0, i)); throw new ApiError("stream_error", full.slice(i + STREAM_ERROR.length) || "error"); }
    onText(full);
  }
  return full;
}

async function handle<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error ?? "http_" + res.status, data.message ?? data.error ?? res.statusText, data.issues);
  return data as T;
}
