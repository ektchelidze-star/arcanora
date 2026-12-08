"use client";
import { STREAM_ERROR } from "./stream";

export class ApiError extends Error {
  constructor(public code: string, message: string, public details?: unknown) { super(message); }
}

/**
 * Device signals for the free-generation and sign-up limits (lib/billing/device.ts): a random id kept in a cookie and
 * localStorage, and a coarse fingerprint hash sent as a header. Nothing here identifies a person.
 */
export function ensureDeviceId(): string | null {
  try {
    const fromCookie = document.cookie.match(/(?:^|;\s*)mm_did=([a-zA-Z0-9-]{16,64})/)?.[1];
    let id: string | null = null;
    try { id = localStorage.getItem("mm_did"); } catch { /* storage blocked */ }
    if (!id || !/^[a-zA-Z0-9-]{16,64}$/.test(id)) id = fromCookie ?? crypto.randomUUID();
    try { localStorage.setItem("mm_did", id); } catch { /* storage blocked */ }
    if (fromCookie !== id) document.cookie = `mm_did=${id}; Max-Age=63072000; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    return id;
  } catch { return null; }
}
let fpPromise: Promise<string> | null = null;
export function fingerprint(): Promise<string> {
  fpPromise ??= (async () => {
    const n = navigator as Navigator & { deviceMemory?: number };
    let canvas = "", gl = "";
    try {
      const c = document.createElement("canvas"); c.width = 220; c.height = 30;
      const x = c.getContext("2d");
      if (x) { x.textBaseline = "top"; x.font = "16px Arial"; x.fillStyle = "#f60"; x.fillRect(0, 0, 100, 20); x.fillStyle = "#069"; x.fillText("ARCANORA ✶ ქართული 12", 2, 4); canvas = c.toDataURL(); }
      const g = document.createElement("canvas").getContext("webgl") as WebGLRenderingContext | null;
      const ext = g?.getExtension("WEBGL_debug_renderer_info");
      if (g && ext) gl = String(g.getParameter(ext.UNMASKED_RENDERER_WEBGL));
    } catch { /* blocked */ }
    const parts = [screen.width, screen.height, screen.colorDepth, devicePixelRatio, Intl.DateTimeFormat().resolvedOptions().timeZone,
      navigator.languages?.join(","), navigator.platform, navigator.hardwareConcurrency, n.deviceMemory, navigator.maxTouchPoints, gl, canvas].join("|");
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(parts));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 40);
  })().catch(() => "");
  return fpPromise;
}
async function deviceHeaders(): Promise<Record<string, string>> {
  ensureDeviceId();
  const fp = await fingerprint();
  return fp ? { "x-mm-fp": fp } : {};
}

export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", ...(await deviceHeaders()) }, body: JSON.stringify(body) });
  return handle<T>(res);
}

export async function postForm<T>(url: string, form: FormData): Promise<T> {
  return handle<T>(await fetch(url, { method: "POST", headers: await deviceHeaders(), body: form }));
}

/** POST and read a streamed plain-text response; `onText` receives the text so far. */
export async function postStream(url: string, body: unknown, onText: (full: string) => void): Promise<string> {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "x-stream": "1", ...(await deviceHeaders()) }, body: JSON.stringify(body) });
  if (!res.ok || !res.body) return handle<never>(res);
  const reader = res.body.getReader(), dec = new TextDecoder();
  let full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    full += dec.decode(value, { stream: true });
    const i = full.indexOf(STREAM_ERROR);
    if (i >= 0) { onText(full.slice(0, i)); { const msg = full.slice(i + STREAM_ERROR.length) || "error"; throw new ApiError(msg === "ai_busy" ? "ai_busy" : "stream_error", msg); } }
    onText(full);
  }
  return full;
}

async function handle<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error ?? "http_" + res.status, data.message ?? data.error ?? res.statusText, data.issues);
  return data as T;
}
