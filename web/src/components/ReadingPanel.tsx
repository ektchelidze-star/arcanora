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
          {code === "ai_not_configured" ? t("ai_missing") : code === "quota_exceeded" ? t("ai_quota")
            : code === "trial_exhausted" ? t("ai_trial_exhausted") : code === "trial_device_used" ? t("ai_trial_device")
            : code === "device_unverified" ? t("ai_device_unverified") : `${t("error")}: ${error instanceof Error ? error.message : String(error)}`}
        </p>
        {(code === "trial_exhausted" || code === "trial_device_used") && <p style={{ margin: "var(--space-3) 0 0" }}><a className="btn btn--primary" href="/pricing">{t("see_plans")}</a></p>}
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
