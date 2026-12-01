"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { Reading } from "@/components/Reading";
import { LANGS, type Key } from "@/lib/i18n";
import type { BirthProfile } from "@/lib/db/readings";

interface ReadingRow { id: string; kind: string; title: string; text: string; createdAt: string }

async function send(url: string, method: string, body?: unknown) {
  const r = await fetch(url, { method, headers: { "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

export function AccountView({ user, profiles, readings }: {
  user: { displayName: string; email: string; lang: string; theme: string; defaultDeck: string };
  profiles: BirthProfile[]; readings: ReadingRow[];
}) {
  const { t, setLang, setTheme, setUser, lang } = useLang();
  const router = useRouter();
  const [name, setName] = useState(user.displayName);
  const [deck, setDeck] = useState(user.defaultDeck);
  const [savedPrefs, setSavedPrefs] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function savePrefs(e: React.FormEvent) {
    e.preventDefault();
    await send("/api/account", "PATCH", { displayName: name, defaultDeck: deck });
    setSavedPrefs(true); router.refresh();
  }
  async function logout() { await send("/api/auth/logout", "POST"); setUser(null); router.push("/"); router.refresh(); }
  async function removeAccount() { await send("/api/account", "DELETE"); setUser(null); router.push("/"); router.refresh(); }

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--space-4)", alignItems: "end" }}>
        <div>
          <p className="overline">{t("my_account")}</p>
          <h1 style={{ margin: 0 }}>{user.displayName}</h1>
          <p className="caption" style={{ margin: 0 }}>{user.email}</p>
        </div>
        <button className="btn btn--ghost" onClick={logout}>{t("sign_out")}</button>
      </header>

      <section aria-labelledby="pf">
        <h2 id="pf" style={{ fontSize: "var(--fs-h3)" }}>{t("my_profiles")}</h2>
        {profiles.length === 0 && <p className="caption">{t("add_profile_hint")}</p>}
        <div style={{ display: "grid", gap: "var(--space-3)", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 17rem), 1fr))" }}>
          {profiles.map((p) => (
            <article key={p.id} className={`card ${p.is_primary ? "card--selected" : ""}`} style={{ display: "grid", gap: "var(--space-2)" }}>
              <strong style={{ fontFamily: "var(--font-display)" }}>{p.label}</strong>
              <span className="caption tabular">{p.date}{p.time ? ` ${p.time}` : ""} · {p.place_label ?? `${p.latitude.toFixed(2)}, ${p.longitude.toFixed(2)}`}</span>
              {p.is_primary ? <span className="badge" style={{ justifySelf: "start" }}>{t("primary")}</span> : null}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
                <Link className="btn btn--secondary btn--sm" style={{ textDecoration: "none" }} href={`/astrology?profile=${p.id}`}>{t("open_chart")}</Link>
                {!p.is_primary && <button className="btn btn--ghost btn--sm" onClick={async () => { await send("/api/profiles", "PATCH", { id: p.id, primary: true }); router.refresh(); }}>{t("make_primary")}</button>}
                <button className="btn btn--ghost btn--sm" style={{ color: "var(--danger)" }} onClick={async () => { await send("/api/profiles", "DELETE", { id: p.id }); router.refresh(); }}>{t("delete")}</button>
              </div>
            </article>
          ))}
        </div>
        <p style={{ marginTop: "var(--space-3)" }}><Link href="/astrology">{t("nav_astrology")} →</Link></p>
      </section>

      <section aria-labelledby="rd">
        <h2 id="rd" style={{ fontSize: "var(--fs-h3)" }}>{t("my_readings")}</h2>
        {readings.length === 0 && <p className="caption">{t("no_readings")}</p>}
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "var(--space-2)" }}>
          {readings.map((r) => (
            <li key={r.id} className="card">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", justifyContent: "space-between", alignItems: "center" }}>
                <button className="btn btn--ghost btn--text" onClick={() => setOpen(open === r.id ? null : r.id)} aria-expanded={open === r.id}>
                  <span className="badge">{t(`kind_${r.kind}` as Key)}</span>
                  <span>{r.title}</span>
                  <span className="caption tabular">{new Date(r.createdAt).toLocaleDateString(lang === "ka" ? "ka-GE" : lang === "ru" ? "ru-RU" : "en-GB")}</span>
                </button>
                <span style={{ display: "flex", gap: "var(--space-2)" }}>
                  <Link href={`/readings/${r.id}`} className="btn btn--secondary btn--sm" style={{ textDecoration: "none" }}>{lang === "ka" ? "გახსნა" : lang === "ru" ? "Открыть" : "Open"} ↗</Link>
                  <button className="btn btn--ghost btn--sm" style={{ color: "var(--danger)" }} onClick={async () => { await send("/api/readings", "DELETE", { id: r.id }); router.refresh(); }}>{t("delete")}</button>
                </span>
              </div>
              {open === r.id && <div style={{ marginTop: "var(--space-4)" }}><Reading text={r.text} /></div>}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pr" className="card stack">
        <h2 id="pr" style={{ fontSize: "var(--fs-h3)" }}>{t("preferences")}</h2>
        <form onSubmit={savePrefs} style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))", alignItems: "end" }}>
          <div className="field"><label className="label" htmlFor="dn">{t("display_name")}</label><input id="dn" className="input" value={name} maxLength={60} onChange={(e) => { setName(e.target.value); setSavedPrefs(false); }} /></div>
          <div className="field"><label className="label" htmlFor="dd">{t("default_deck")}</label>
            <select id="dd" className="select" value={deck} onChange={(e) => { setDeck(e.target.value); setSavedPrefs(false); }}>
              <option value="rws">Rider–Waite–Smith</option><option value="marseille">Tarot de Marseille</option><option value="thoth">Thoth</option>
            </select></div>
          <div className="field"><span className="label">{t("language")}</span>
            <div style={{ display: "flex", gap: "var(--space-2)" }}>
              {LANGS.map((l) => <button type="button" key={l.id} className={`btn btn--sm ${lang === l.id ? "btn--secondary" : "btn--ghost"}`} onClick={() => setLang(l.id)} lang={l.id}>{l.name}</button>)}
            </div></div>
          <div className="field"><span className="label">{t("theme_dark")} / {t("theme_light")}</span>
            <div style={{ display: "flex", gap: "var(--space-2)" }}>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setTheme("dark")}>☾</button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setTheme("light")}>☼</button>
            </div></div>
          <div><button className="btn btn--primary">{savedPrefs ? t("saved") : t("save")}</button></div>
        </form>
      </section>

      <section aria-labelledby="dz" className="card" style={{ borderColor: "var(--danger)" }}>
        <h2 id="dz" style={{ fontSize: "var(--fs-h4)", color: "var(--danger)" }}>{t("danger_zone")}</h2>
        <p>{t("delete_account_text")}</p>
        {!confirmDelete
          ? <button className="btn btn--secondary" onClick={() => setConfirmDelete(true)}>{t("delete")}</button>
          : <button className="btn btn--secondary" style={{ borderColor: "var(--danger)", color: "var(--danger)" }} onClick={removeAccount}>{t("delete_account_confirm")}</button>}
      </section>
    </div>
  );
}
