"use client";
import { createContext, useCallback, useContext, useState } from "react";
import { t as translate, type Key, type Lang } from "@/lib/i18n";

export type Theme = "dark" | "light";
export interface SessionUser { id: string; displayName: string; email: string; defaultDeck: "rws" | "marseille" | "thoth" }

const Ctx = createContext<{
  lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string;
  theme: Theme; setTheme: (t: Theme) => void;
  user: SessionUser | null; setUser: (u: SessionUser | null) => void;
}>({ lang: "ka", setLang: () => {}, t: (k) => translate("ka", k), theme: "dark", setTheme: () => {}, user: null, setUser: () => {} });

const setCookie = (name: string, value: string) => {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
};
/** Persist a preference on the account too, so it follows the user across devices. */
const savePref = (body: Record<string, string>) =>
  fetch("/api/account", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).catch(() => {});

/** Language, theme and the signed-in user come from the server (cookies + session); no flash on load. */
export function LangProvider({ children, initialLang, initialTheme, initialUser }: {
  children: React.ReactNode; initialLang: Lang; initialTheme: Theme; initialUser: SessionUser | null;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const setLang = useCallback((l: Lang) => {
    setLangState(l); setCookie("mm-lang", l); document.documentElement.lang = l;
    if (user) savePref({ lang: l });
  }, [user]);
  const setTheme = useCallback((th: Theme) => {
    setThemeState(th); setCookie("mm-theme", th); document.documentElement.dataset.theme = th;
    if (user) savePref({ theme: th });
  }, [user]);
  const t = useCallback((k: Key) => translate(lang, k), [lang]);
  return <Ctx.Provider value={{ lang, setLang, t, theme, setTheme, user, setUser }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
