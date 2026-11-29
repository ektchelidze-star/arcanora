"use client";
import { useEffect, useState } from "react";
import { LogoMark, Wordmark } from "./Logo";

/**
 * Entry animation: on the first page view of a browser session the logo turns once, then the curtain fades.
 * Never loops; skipped entirely with prefers-reduced-motion or when storage is unavailable.
 */
export function IntroSplash() {
  const [phase, setPhase] = useState<"hidden" | "show" | "leave">("hidden");
  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (sessionStorage.getItem("arc-intro")) return;
      sessionStorage.setItem("arc-intro", "1");
    } catch { return; }
    setPhase("show");
    const a = window.setTimeout(() => setPhase("leave"), 1700);
    const b = window.setTimeout(() => setPhase("hidden"), 2200);
    return () => { window.clearTimeout(a); window.clearTimeout(b); };
  }, []);
  if (phase === "hidden") return null;
  return (
    <div aria-hidden onClick={() => setPhase("hidden")}
      style={{ position: "fixed", inset: 0, zIndex: "var(--z-toast)", display: "grid", placeItems: "center", background: "var(--bg)",
        transition: "opacity 480ms var(--ease-exit)", opacity: phase === "leave" ? 0 : 1, pointerEvents: phase === "leave" ? "none" : "auto" }}>
      <div style={{ display: "grid", justifyItems: "center", gap: "var(--space-4)" }}>
        <LogoMark size={128} spin />
        <span className="rise" style={{ animationDelay: "500ms" }}><Wordmark size="1.5rem" /></span>
      </div>
    </div>
  );
}
