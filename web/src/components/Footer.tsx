"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { LogoMark } from "./brand/Logo";

export function Footer() {
  const { t } = useLang();
  return (
    <footer style={{ borderTop: "var(--hairline) solid var(--divider)", marginTop: "var(--space-8)" }}>
      <div className="container" style={{ paddingBlock: "var(--space-5)", display: "flex", flexWrap: "wrap", gap: "var(--space-3)", justifyContent: "space-between" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", color: "var(--text-muted)" }}>
          <LogoMark size={22} /> <span style={{ fontFamily: "var(--font-display)", letterSpacing: "0.22em" }}>ARCANORA</span>
          <span className="caption">· arcanora.online</span>
        </span>
        <span className="caption" style={{ maxWidth: "var(--measure)" }}>{t("disclaimer")}</span>
        <nav aria-label="Footer" className="caption" style={{ display: "flex", gap: "var(--space-4)" }}>
          <Link href="/library" style={{ color: "var(--text-muted)" }}>{t("nav_library")}</Link>
          <Link href="/privacy" style={{ color: "var(--text-muted)" }}>{t("nav_privacy")}</Link>
        </nav>
      </div>
    </footer>
  );
}
