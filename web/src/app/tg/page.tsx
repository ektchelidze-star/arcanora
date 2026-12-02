"use client";
import Script from "next/script";
import { useState } from "react";
import { postJson } from "@/lib/client";
import { tgWebApp } from "@/lib/tg-webapp";

/**
 * Entry page of the ARCANORA Telegram mini app (bot menu button and "Открыть ARCANORA").
 * Signs the person in with their Telegram account, then opens the site (or the section named in start_param).
 * Opened outside Telegram, it simply goes to the Russian site.
 */
export default function TelegramEntry() {
  const [failed, setFailed] = useState(false);

  async function start() {
    const app = tgWebApp();
    if (!app) { location.replace("/ru"); return; }
    app.ready(); app.expand();
    try {
      await postJson("/api/auth/telegram", { initData: app.initData });
      const sp = app.initDataUnsafe?.start_param ?? "";
      location.replace(/^[a-z-]{1,30}$/.test(sp) ? `/${sp}` : "/");
    } catch { setFailed(true); }
  }

  return (
    <div className="stack" style={{ textAlign: "center", paddingBlock: "var(--space-8)" }}>
      <Script id="tg-webapp" src="https://telegram.org/js/telegram-web-app.js" strategy="afterInteractive" onReady={() => { void start(); }} />
      {failed
        ? <p role="alert">Не удалось войти через Telegram. Закрой и открой ARCANORA ещё раз.</p>
        : <p className="caption">ARCANORA открывается…</p>}
    </div>
  );
}
