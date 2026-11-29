"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";

/**
 * Applies the admin's site settings on the public side (2026-11-30): shows the announcement banner and,
 * when a module is switched off, replaces its page with a short notice. Admins still see the page.
 */
type State = { announcement: { ka: string; en: string; ru: string } | null; disabled: string[]; admin: boolean };
const OFF = { ka: "ეს განყოფილება დროებით მიუწვდომელია. გთხოვთ, სცადოთ მოგვიანებით.", en: "This section is temporarily unavailable. Please try again later.", ru: "Этот раздел временно недоступен. Попробуйте позже." };

export function SiteState({ children }: { children: React.ReactNode }) {
  const { lang } = useLang();
  const path = usePathname() ?? "/";
  const [s, setS] = useState<State | null>(null);
  useEffect(() => { fetch("/api/settings").then((r) => r.json()).then(setS).catch(() => setS(null)); }, [path]);
  const mod = path.split("/")[1] ?? "";
  const off = !!s && !s.admin && s.disabled.includes(mod);
  const text = s?.announcement?.[lang]?.trim();
  return (
    <>
      {text && <div role="status" className="site-banner">{text}</div>}
      {s?.admin && s.disabled.includes(mod) && <p className="caption" style={{ color: "var(--warning)" }}>Admin view — this module is switched off for visitors.</p>}
      {off ? <div className="card" style={{ maxWidth: "36rem" }}><p style={{ margin: 0 }}>{OFF[lang]}</p></div> : children}
    </>
  );
}
