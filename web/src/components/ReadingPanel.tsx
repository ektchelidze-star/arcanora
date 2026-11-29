"use client";
import { ApiError } from "@/lib/client";
import { useLang } from "./LangProvider";
import { Reading } from "./Reading";

export function ReadingPanel({ text, error, loading }: { text?: string | null; error?: unknown; loading?: boolean }) {
  const { t } = useLang();
  if (loading) {
    return (
      <div className="card stack" aria-busy="true" aria-label={t("working")}>
        {[90, 100, 80, 95, 60].map((w, i) => <div key={i} className="skeleton" style={{ height: "1rem", width: `${w}%` }} />)}
      </div>
    );
  }
  if (error) {
    const code = error instanceof ApiError ? error.code : "error";
    return (
      <div className="card" role="status" style={{ borderColor: code === "ai_not_configured" ? "var(--border-strong)" : "var(--danger)" }}>
        <p style={{ margin: 0, color: code === "ai_not_configured" ? "var(--text-muted)" : "var(--danger)" }}>
          {code === "ai_not_configured" ? t("ai_missing") : code === "quota_exceeded" ? t("ai_quota") : `${t("error")}: ${error instanceof Error ? error.message : String(error)}`}
        </p>
      </div>
    );
  }
  if (!text) return null;
  return (
    <section className="card rise" aria-label={t("reading")}>
      <p className="overline">{t("reading")}</p>
      <p className="caption">{t("before_results")}</p>
      <Reading text={text} />
    </section>
  );
}
