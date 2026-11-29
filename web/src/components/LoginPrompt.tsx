"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./LangProvider";

/** Shown to guests where the detailed layer or the AI reading needs an account (owner decision 2026-11-28). */
export function LoginPrompt({ text }: { text?: string }) {
  const { t } = useLang();
  const path = usePathname();
  return (
    <div className="card" role="note" style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)", alignItems: "center", justifyContent: "space-between", borderStyle: "dashed" }}>
      <p style={{ margin: 0, color: "var(--text-muted)" }}><span className="glyph" aria-hidden style={{ color: "var(--accent)", marginInlineEnd: "var(--space-2)" }}>✦</span>{text ?? t("guest_note")}</p>
      <Link href={`/login?next=${encodeURIComponent(path ?? "/")}`} className="btn btn--secondary" style={{ textDecoration: "none" }}>{t("sign_in")}</Link>
    </div>
  );
}
