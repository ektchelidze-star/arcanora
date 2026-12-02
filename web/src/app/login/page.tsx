"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLang, type SessionUser } from "@/components/LangProvider";
import { ApiError, postJson } from "@/lib/client";
import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";

export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}

/** Google / Facebook buttons — shown only for providers configured on the server. */
function ExternalSignIn({ next }: { next: string }) {
  const { t } = useLang();
  const [providers, setProviders] = useState<string[]>([]);
  const error = useSearchParams().get("error");
  useEffect(() => { fetch("/api/auth/providers").then((r) => r.json()).then((d) => setProviders(d.providers ?? [])).catch(() => {}); }, []);
  if (!providers.length && !error) return null;
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
      {error && <p role="alert" style={{ color: "var(--danger)", margin: 0 }}>{error === "too_many_accounts" ? t("err_device_limit") : t("err_external")}</p>}
      {providers.map((p) => (
        <a key={p} href={`/api/auth/oauth/${p}/start?next=${encodeURIComponent(next)}`} className="auth-social">
          <span className="auth-social__mark" aria-hidden>{p === "google" ? "G" : "f"}</span>
          {p === "google" ? t("continue_google") : t("continue_facebook")}
        </a>
      ))}
      {providers.length > 0 && <div className="auth-or"><span>{t("or_email")}</span></div>}
    </div>
  );
}

function LoginForm() {
  const { t, lang, setUser } = useLang();
  const router = useRouter();
  const next = useSearchParams().get("next");
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/account";
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [name, setName] = useState(""); const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(null);
    try {
      const r = mode === "in"
        ? await postJson<{ user: SessionUser }>("/api/auth/login", { email, password })
        : await postJson<{ user: SessionUser }>("/api/auth/register", { email, password, displayName: name, language: lang, consent });
      setUser(r.user);
      router.push(safeNext); router.refresh();
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "";
      setError(code === "invalid_credentials" ? t("err_credentials") : code === "email_taken" ? t("err_email_taken") : code === "too_many_attempts" ? t("err_too_many") : code === "too_many_accounts_device" ? t("err_device_limit") : code === "too_many_signups" ? t("err_signup_limit") : t("err_form"));
    } finally { setBusy(false); }
  }

  return (
    <div className="auth">
      <div className="auth__card">
      <header className="auth__head">
        <LogoMark size={52} spin title="ARCANORA" />
        <h1 style={{ margin: 0, fontSize: "1.9rem" }}>{mode === "in" ? t("sign_in") : t("sign_up")}</h1>
        <div className="seg seg--block" role="tablist" style={{ width: "100%" }}>
          {(["in", "up"] as const).map((m) => (
            <label key={m}><input type="radio" name="authmode" checked={mode === m} onChange={() => { setMode(m); setError(null); }} />{m === "in" ? t("sign_in") : t("sign_up")}</label>
          ))}
        </div>
      </header>
      <ExternalSignIn next={safeNext} />
      <form className="stack" onSubmit={submit} noValidate style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
        {mode === "up" && (
          <div className="field">
            <label className="label" htmlFor="nm">{t("display_name")}</label>
            <input id="nm" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="nickname" required maxLength={60} />
          </div>
        )}
        <div className="field">
          <label className="label" htmlFor="em">{t("email")}</label>
          <input id="em" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </div>
        <div className="field">
          <label className="label" htmlFor="pw">{t("password")}</label>
          <input id="pw" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "in" ? "current-password" : "new-password"} required minLength={mode === "up" ? 10 : 1} />
          {mode === "up" && <span className="hint">{t("password_hint")}</span>}
        </div>
        {mode === "up" && (
          <label className="small" style={{ display: "flex", gap: "var(--space-3)", alignItems: "start" }}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 4 }} />
            <span>{t("consent")}</span>
          </label>
        )}
        {error && <p role="alert" style={{ color: "var(--danger)", margin: 0 }}>{error}</p>}
        <button className="btn btn--primary btn--lg" style={{ width: "100%" }} disabled={busy || (mode === "up" && (!consent || password.length < 10 || !name.trim()))}>
          {busy ? t("working") : mode === "in" ? t("sign_in") : t("sign_up")}
        </button>
      </form>
      <p className="caption" style={{ margin: 0, textAlign: "center" }}>{t("external_consent")} <Link href="/privacy">{t("nav_privacy")}</Link></p>
      </div>
    </div>
  );
}
