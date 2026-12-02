"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

/** Admin console (owner 2026-11-29). Access is checked on the server for every request (ADMIN_EMAILS). */
type Stats = {
  users: number; profiles: number; readings: number; activeSessions: number; newUsers7: number; newUsers30: number; readings7: number;
  readingsByKind: { kind: string; count: number }[]; signInsByProvider: { provider: string; count: number }[]; signupsPerDay: { day: string; count: number }[];
};
type UserRow = { id: string; email: string; display_name: string; lang: string; created_at: string; profiles: number; readings: number; providers: string; admin: boolean };
type Detail = { user: UserRow; admin: boolean; readings: { id: string; kind: string; title: string; created_at: string }[]; profiles: { id: string; label: string; created_at: string }[]; providers: string[]; activeSessions: number;
  billing?: { subscription: { plan: string; endsAt: string } | null; free: { limit: number; used: number } } };
type Tab = "overview" | "users" | "readings" | "settings" | "log" | "library" | "system";

const get = async <T,>(a: string, qs = ""): Promise<T> => { const r = await fetch(`/api/admin/${a}${qs}`); if (!r.ok) throw new Error(String(r.status)); return r.json(); };
const post = async (a: string, id: string) => { const r = await fetch(`/api/admin/${a}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id }) }); if (!r.ok) throw new Error(String(r.status)); };
const day = (iso: string) => iso.slice(0, 10);

export default function AdminPage() {
  const [me, setMe] = useState<string | null | "denied">(null);
  const [tab, setTab] = useState<Tab>("overview");
  useEffect(() => { get<{ email: string }>("me").then((r) => setMe(r.email)).catch(() => setMe("denied")); }, []);
  if (me === null) return <p className="caption">Checking access…</p>;
  if (me === "denied") return (
    <div className="card stack" style={{ maxWidth: "36rem" }}>
      <h1 style={{ margin: 0 }}>Admin</h1>
      <p>You need to be signed in with an administrator account. Administrators are set in <code>web/.env.local</code> as <code>ADMIN_EMAILS</code>.</p>
      <Link href="/login?next=/admin" className="btn btn--primary" style={{ justifySelf: "start", textDecoration: "none" }}>Sign in</Link>
    </div>
  );
  const tabs: [Tab, string][] = [["overview", "Overview"], ["users", "Users"], ["readings", "Readings"], ["settings", "Settings"], ["log", "Activity log"], ["library", "Library"], ["system", "System"]];
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "end", flexWrap: "wrap", gap: "var(--space-3)" }}>
        <div><p className="overline">ARCANORA · Admin</p><h1 style={{ margin: 0 }}>Control panel</h1></div>
        <span className="caption">Signed in as {me}</span>
      </header>
      <div role="tablist" className="geo-tabs" style={{ alignSelf: "start" }}>
        {tabs.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      {tab === "overview" && <Overview />}
      {tab === "users" && <Users />}
      {tab === "readings" && <Readings />}
      {tab === "settings" && <Settings />}
      {tab === "log" && <Log />}
      {tab === "library" && <Library />}
      {tab === "system" && <System />}
    </div>
  );
}

function Tile({ label, value, note }: { label: string; value: number | string; note?: string }) {
  return <div className="card" style={{ display: "grid", gap: 4 }}><span className="caption">{label}</span><strong style={{ fontSize: "1.9rem", fontFamily: "var(--font-display)" }}>{value}</strong>{note && <span className="caption">{note}</span>}</div>;
}

function Overview() {
  const [s, setS] = useState<Stats | null>(null);
  useEffect(() => { get<Stats>("stats").then(setS).catch(() => {}); }, []);
  if (!s) return <p className="caption">Loading…</p>;
  const max = Math.max(1, ...s.signupsPerDay.map((d) => d.count));
  const kmax = Math.max(1, ...s.readingsByKind.map((k) => k.count));
  return (
    <div className="stack">
      <div className="adm-tiles">
        <Tile label="Users" value={s.users} note={`+${s.newUsers7} in 7 days · +${s.newUsers30} in 30`} />
        <Tile label="Saved readings" value={s.readings} note={`+${s.readings7} in 7 days`} />
        <Tile label="Birth profiles" value={s.profiles} />
        <Tile label="Active sessions" value={s.activeSessions} />
      </div>
      <section className="card">
        <h2 className="adm-h">New users per day (30 days)</h2>
        <div className="adm-bars" role="img" aria-label="New users per day">
          {s.signupsPerDay.map((d) => <span key={d.day} title={`${d.day}: ${d.count}`} style={{ height: `${(d.count / max) * 100}%` }} />)}
        </div>
      </section>
      <div className="adm-tiles" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}>
        <section className="card">
          <h2 className="adm-h">Readings by type</h2>
          {s.readingsByKind.length === 0 ? <p className="caption">No saved readings yet.</p> : s.readingsByKind.map((k) => (
            <div key={k.kind} className="adm-hbar"><span>{k.kind}</span><span><i style={{ width: `${(k.count / kmax) * 100}%` }} /></span><b>{k.count}</b></div>
          ))}
        </section>
        <section className="card">
          <h2 className="adm-h">External sign-ins</h2>
          {s.signInsByProvider.length === 0 ? <p className="caption">None yet.</p> : s.signInsByProvider.map((p) => <div key={p.provider} className="adm-hbar"><span>{p.provider}</span><span /><b>{p.count}</b></div>)}
        </section>
      </div>
    </div>
  );
}

function Users() {
  const [qtext, setQ] = useState(""); const [data, setData] = useState<{ rows: UserRow[]; total: number } | null>(null);
  const [sel, setSel] = useState<Detail | null>(null); const [msg, setMsg] = useState("");
  const load = useCallback(() => get<{ rows: UserRow[]; total: number }>("users", `?q=${encodeURIComponent(qtext)}`).then(setData).catch(() => {}), [qtext]);
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);
  const open = (id: string) => get<Detail>("user", `?id=${id}`).then(setSel).catch(() => {});
  async function act(a: "signout-user" | "delete-user", u: UserRow) {
    const text = a === "delete-user" ? `Delete ${u.email} and ALL their data (profiles, readings, sessions)? This cannot be undone.` : `Sign ${u.email} out of all devices?`;
    if (!window.confirm(text)) return;
    try { await post(a, u.id); setMsg(a === "delete-user" ? `Deleted ${u.email}.` : `Signed out ${u.email}.`); setSel(null); load(); } catch (e) { setMsg(`Failed (${(e as Error).message}).`); }
  }
  async function grant(u: UserRow, plan: "m1" | "m3" | "m6") {
    if (!window.confirm(`Give ${u.email} a free ${plan === "m1" ? "1-month" : plan === "m3" ? "3-month" : "6-month"} subscription (e.g. after a bank transfer)?`)) return;
    const r = await fetch("/api/admin/grant-subscription", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: u.id, plan }) });
    setMsg(r.ok ? `Subscription added for ${u.email}.` : `Failed (${r.status}).`); open(u.id);
  }
  return (
    <div className="stack">
      <div className="field" style={{ maxWidth: "26rem" }}><label className="label" htmlFor="aq">Search by e-mail or name</label><input id="aq" className="input" value={qtext} onChange={(e) => setQ(e.target.value)} /></div>
      {msg && <p role="status" className="caption" style={{ color: "var(--accent)" }}>{msg}</p>}
      <div className="adm-split">
        <div style={{ overflowX: "auto" }}>
          <table className="data adm-table">
            <thead><tr><th>E-mail</th><th>Name</th><th>Joined</th><th>Profiles</th><th>Readings</th><th>Sign-in</th></tr></thead>
            <tbody>{data?.rows.map((u) => (
              <tr key={u.id} onClick={() => open(u.id)} aria-selected={sel?.user.id === u.id} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && open(u.id)}>
                <td>{u.email}{u.admin && <span className="badge" style={{ marginLeft: 6 }}>admin</span>}</td><td>{u.display_name}</td><td className="tabular">{day(u.created_at)}</td>
                <td className="tabular">{u.profiles}</td><td className="tabular">{u.readings}</td><td>{u.providers || "e-mail"}</td>
              </tr>))}</tbody>
          </table>
          <p className="caption">{data ? `${data.rows.length} of ${data.total}` : "Loading…"}</p>
        </div>
        {sel && (
          <aside className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
            <h2 className="adm-h" style={{ margin: 0 }}>{sel.user.display_name}</h2>
            <dl className="len-rel">
              <dt>E-mail</dt><dd>{sel.user.email}</dd><dt>Joined</dt><dd>{day(sel.user.created_at)}</dd>
              <dt>Language</dt><dd>{sel.user.lang}</dd><dt>Sign-in</dt><dd>{sel.providers.join(", ") || "e-mail + password"}</dd>
              <dt>Sessions</dt><dd>{sel.activeSessions} active</dd><dt>Profiles</dt><dd>{sel.profiles.map((p) => p.label).join(", ") || "—"}</dd>
            </dl>
            <div><strong className="small">Readings ({sel.readings.length})</strong>
              <ul className="adm-list">{sel.readings.slice(0, 20).map((r) => <li key={r.id}><span className="badge">{r.kind}</span> {r.title} <span className="caption">{day(r.created_at)}</span></li>)}</ul></div>
            {sel.billing && <div className="small">
              <strong>Subscription:</strong> {sel.billing.subscription ? `until ${day(sel.billing.subscription.endsAt)}` : "none"} · <strong>Free AI used:</strong> {sel.billing.free.used} / {sel.billing.free.limit}
              <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginTop: "var(--space-2)" }}>
                {(["m1", "m3", "m6"] as const).map((p) => <button key={p} type="button" className="btn btn--secondary btn--sm" onClick={() => grant(sel.user, p)}>+ {p === "m1" ? "1 month" : p === "m3" ? "3 months" : "6 months"}</button>)}
              </div></div>}
            {!sel.admin && (
              <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => act("signout-user", sel.user)}>Sign out everywhere</button>
                <button type="button" className="btn btn--sm adm-danger" onClick={() => act("delete-user", sel.user)}>Delete account</button>
              </div>
            )}
            <p className="caption" style={{ margin: 0 }}>Birth details and reading texts are private and not shown here.</p>
          </aside>
        )}
      </div>
    </div>
  );
}

function Readings() {
  const [rows, setRows] = useState<{ id: string; kind: string; title: string; created_at: string; email: string }[] | null>(null);
  const load = useCallback(() => { get<{ rows: NonNullable<typeof rows> }>("readings").then((r) => setRows(r.rows)).catch(() => {}); }, []);
  useEffect(() => { load(); }, [load]);
  async function del(id: string) { if (window.confirm("Delete this saved reading?")) { await post("delete-reading", id); load(); } }
  if (!rows) return <p className="caption">Loading…</p>;
  return rows.length === 0 ? <p className="caption">No saved readings yet.</p> : (
    <div style={{ overflowX: "auto" }}><table className="data adm-table">
      <thead><tr><th>When</th><th>Type</th><th>Title</th><th>User</th><th /></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id}><td className="tabular">{day(r.created_at)}</td><td><span className="badge">{r.kind}</span></td><td>{r.title}</td><td>{r.email}</td>
        <td><button type="button" className="btn btn--ghost btn--sm" onClick={() => del(r.id)}>Delete</button></td></tr>)}</tbody>
    </table></div>
  );
}

function Library() {
  const [d, setD] = useState<{ total: number; byDomain: Record<string, Record<string, number>>; books: { id: string; title: string; author: string; domain: string; status: string; language: string }[] } | null>(null);
  const [f, setF] = useState("");
  useEffect(() => { get<typeof d>("library").then(setD).catch(() => {}); }, []);
  if (!d) return <p className="caption">Loading…</p>;
  const statuses = [...new Set(d.books.map((b) => b.status))].sort();
  const list = d.books.filter((b) => !f || `${b.title} ${b.author} ${b.domain} ${b.status}`.toLowerCase().includes(f.toLowerCase()));
  return (
    <div className="stack">
      <p className="caption" style={{ margin: 0 }}>{d.total} books in the catalogue. Statuses such as <i>summary-only</i>, <i>invalid-file</i> or <i>scan-needs-ocr</i> show where better sources are needed.</p>
      <div style={{ overflowX: "auto" }}><table className="data adm-table">
        <thead><tr><th>Domain</th>{statuses.map((s) => <th key={s}>{s}</th>)}</tr></thead>
        <tbody>{Object.entries(d.byDomain).sort().map(([dom, c]) => <tr key={dom}><td>{dom}</td>{statuses.map((s) => <td key={s} className="tabular">{c[s] ?? ""}</td>)}</tr>)}</tbody>
      </table></div>
      <div className="field" style={{ maxWidth: "26rem" }}><label className="label" htmlFor="lf">Filter books</label><input id="lf" className="input" value={f} onChange={(e) => setF(e.target.value)} /></div>
      <div style={{ overflowX: "auto" }}><table className="data adm-table">
        <thead><tr><th>Title</th><th>Author</th><th>Domain</th><th>Status</th><th>Lang</th></tr></thead>
        <tbody>{list.map((b) => <tr key={b.id}><td>{b.title}</td><td>{b.author}</td><td>{b.domain}</td><td><span className="badge">{b.status}</span></td><td>{b.language}</td></tr>)}</tbody>
      </table></div>
    </div>
  );
}

function System() {
  const [s, setS] = useState<{ database: string; keys: Record<string, boolean>; appUrl: string | null; node: string } | null>(null);
  useEffect(() => { get<typeof s>("system").then(setS).catch(() => {}); }, []);
  if (!s) return <p className="caption">Loading…</p>;
  return (
    <div className="adm-tiles" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}>
      <section className="card">
        <h2 className="adm-h">Configuration (names only — values are never shown)</h2>
        <ul className="adm-list">{Object.entries(s.keys).map(([k, v]) => <li key={k}><span aria-label={v ? "set" : "missing"} style={{ color: v ? "var(--success)" : "var(--danger)" }}>{v ? "●" : "○"}</span> <code>{k}</code> {v ? "set" : "missing"}</li>)}</ul>
        <p className="caption">Database: {s.database} · Node {s.node} · APP_URL: {s.appUrl ?? "not set (uses the address in the browser)"}</p>
      </section>
      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
        <h2 className="adm-h">Sign-in redirect addresses</h2>
        <p className="small" style={{ margin: 0 }}>Each must be listed exactly in the provider&apos;s console:</p>
        <code className="small">http://localhost:3100/api/auth/oauth/google/callback</code>
        <code className="small">https://arcanora.online/api/auth/oauth/google/callback</code>
        <code className="small">http://localhost:3100/api/auth/oauth/facebook/callback</code>
        <code className="small">https://arcanora.online/api/auth/oauth/facebook/callback</code>
      </section>
    </div>
  );
}

type Ann = { enabled: boolean; ka: string; en: string; ru: string };
type Prices = { m1: number | null; m3: number | null; m6: number | null };
function Settings() {
  const [ann, setAnn] = useState<Ann | null>(null); const [disabled, setDisabled] = useState<string[]>([]); const [mods, setMods] = useState<string[]>([]);
  const [prices, setPrices] = useState<Prices>({ m1: null, m3: null, m6: null });
  const [stars, setStars] = useState<Prices>({ m1: null, m3: null, m6: null });
  const [msg, setMsg] = useState("");
  useEffect(() => { get<{ announcement: Ann; disabled: string[]; modules: string[]; prices: Prices; starsPrices: Prices }>("settings").then((r) => { setAnn(r.announcement); setDisabled(r.disabled); setMods(r.modules); setPrices(r.prices); setStars(r.starsPrices); }).catch(() => {}); }, []);
  async function save() {
    setMsg("");
    const r = await fetch("/api/admin/settings", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ announcement: ann, disabled, prices, starsPrices: stars }) });
    setMsg(r.ok ? "Saved. Visitors see the change within about 15 seconds." : `Failed (${r.status}).`);
  }
  if (!ann) return <p className="caption">Loading…</p>;
  const set = (k: keyof Ann, v: string | boolean) => setAnn({ ...ann, [k]: v });
  return (
    <div className="stack">
      <section className="card stack">
        <h2 className="adm-h">Announcement banner</h2>
        <label className="check"><input type="checkbox" checked={ann.enabled} onChange={(e) => set("enabled", e.target.checked)} /> Show the banner on every page</label>
        {(["ka", "en", "ru"] as const).map((l) => (
          <div key={l} className="field"><label className="label" htmlFor={`an-${l}`}>{l === "ka" ? "Georgian" : l === "en" ? "English" : "Russian"}</label>
            <input id={`an-${l}`} className="input" maxLength={400} value={ann[l]} onChange={(e) => set(l, e.target.value)} /></div>
        ))}
      </section>
      <section className="card stack">
        <h2 className="adm-h">Subscription prices (GEL)</h2>
        <p className="caption" style={{ margin: 0 }}>Leave a field empty to keep that plan off sale. Payments also need FLITT_MERCHANT_ID and FLITT_SECRET_KEY on the server.</p>
        <div className="adm-tiles" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(10rem, 1fr))" }}>
          {(["m1", "m3", "m6"] as const).map((k) => (
            <div key={k} className="field"><label className="label" htmlFor={`pr-${k}`}>{k === "m1" ? "1 month" : k === "m3" ? "3 months" : "6 months"}</label>
              <input id={`pr-${k}`} className="input" type="number" min="0" step="0.01" inputMode="decimal" value={prices[k] ?? ""}
                onChange={(e) => setPrices({ ...prices, [k]: e.target.value === "" ? null : Math.max(0, Number(e.target.value)) || null })} /></div>
          ))}
        </div>
      </section>
      <section className="card stack">
        <h2 className="adm-h">Telegram Stars prices ⭐</h2>
        <p className="caption" style={{ margin: 0 }}>Whole stars. Shown only inside the Telegram app (ARCANORA mini app); this is how people in Russia can pay. Leave empty to keep a plan off sale in Stars.</p>
        <div className="adm-tiles" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(10rem, 1fr))" }}>
          {(["m1", "m3", "m6"] as const).map((k) => (
            <div key={k} className="field"><label className="label" htmlFor={`st-${k}`}>{k === "m1" ? "1 month" : k === "m3" ? "3 months" : "6 months"}</label>
              <input id={`st-${k}`} className="input" type="number" min="1" step="1" inputMode="numeric" value={stars[k] ?? ""}
                onChange={(e) => setStars({ ...stars, [k]: e.target.value === "" ? null : Math.max(1, Math.round(Number(e.target.value))) || null })} /></div>
          ))}
        </div>
      </section>
      <section className="card stack">
        <h2 className="adm-h">Modules</h2>
        <p className="caption" style={{ margin: 0 }}>A switched-off module shows visitors a short &quot;temporarily unavailable&quot; notice. Admins can still open it.</p>
        <div className="adm-tiles" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(12rem, 1fr))" }}>
          {mods.map((m) => (
            <label key={m} className="check" style={{ color: "var(--text)" }}>
              <input type="checkbox" checked={!disabled.includes(m)} onChange={(e) => setDisabled(e.target.checked ? disabled.filter((x) => x !== m) : [...disabled, m])} /> {m} {disabled.includes(m) && <span className="badge">off</span>}
            </label>
          ))}
        </div>
      </section>
      <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
        <button type="button" className="btn btn--primary" onClick={save}>Save settings</button>
        {msg && <span role="status" className="caption">{msg}</span>}
      </div>
    </div>
  );
}

function Log() {
  const [rows, setRows] = useState<{ id: string; at: string; admin_email: string; action: string; target: string | null }[] | null>(null);
  useEffect(() => { get<{ rows: NonNullable<typeof rows> }>("log").then((r) => setRows(r.rows)).catch(() => {}); }, []);
  if (!rows) return <p className="caption">Loading…</p>;
  return rows.length === 0 ? <p className="caption">No admin actions yet.</p> : (
    <div style={{ overflowX: "auto" }}><table className="data adm-table">
      <thead><tr><th>When</th><th>Admin</th><th>Action</th><th>Target</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id}><td className="tabular">{r.at.slice(0, 16).replace("T", " ")}</td><td>{r.admin_email}</td><td><span className="badge">{r.action}</span></td><td className="caption">{r.target ?? ""}</td></tr>)}</tbody>
    </table></div>
  );
}
