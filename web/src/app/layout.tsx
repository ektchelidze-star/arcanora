import { DeviceId } from "@/components/DeviceId";
import type { Metadata } from "next";
import Script from "next/script";
import { cookies, headers } from "next/headers";
import { clientIpFrom, defaultLang } from "@/lib/geo-lang";
import "./fonts.css"; // self-hosted Google Fonts (scripts/vendor-fonts.mjs): builds no longer download fonts
import localFont from "next/font/local";
import "./globals.css";
import { LangProvider, type SessionUser, type Theme } from "@/components/LangProvider";
import { currentUser } from "@/lib/auth/session";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { SiteState } from "@/components/SiteState";
import type { Lang } from "@/lib/i18n";

// Fonts listed in theme.css §0. FiraGO (text face) must be self-hosted; until its files are added the
// theme's own fallback, Noto Sans Georgian + Noto Sans, is used.
// Georgian headings: BPG Glaho (GPL edition, self-hosted; see src/fonts/LICENSE-BPG-Glaho.txt). Playfair has no
// Georgian glyphs, so Georgian letters fall through to Glaho while Latin/Cyrillic stay in Playfair — per glyph,
// so the switch follows the language automatically.
const glaho = localFont({ src: "../fonts/BPG_Glaho_GPL_2011.ttf", weight: "400", style: "normal", display: "swap", fallback: ["Noto Serif Georgian", "serif"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://arcanora.online"),
  title: { default: "ARCANORA", template: "%s · ARCANORA" },
  description: "Computable esoteric systems, historical grimoires and deep astrological analysis: Astrology Lab, Esoteric Calculators, Grimoire & Occult Library.",
  icons: { icon: "/icon.svg" },
  openGraph: { title: "ARCANORA", siteName: "ARCANORA", url: "https://arcanora.online", type: "website" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jar = await cookies();
  const u = await currentUser();
  const sessionUser: SessionUser | null = u ? { id: u.id, displayName: u.display_name, email: u.email, defaultDeck: u.default_deck as SessionUser["defaultDeck"] } : null;
  // First visit (no saved choice): Georgia → ka, elsewhere the browser language (ru/en). See lib/geo-lang.ts.
  const saved = jar.get("mm-lang")?.value ?? "";
  const h = await headers();
  const lang = (["ka", "en", "ru"].includes(saved) ? saved
    : defaultLang(clientIpFrom(h.get("x-forwarded-for"), h.get("x-real-ip")), h.get("accept-language"))) as Lang;
  const theme = (jar.get("mm-theme")?.value === "light" ? "light" : "dark") as Theme;
  // Inside the Telegram mini app only (cookie set by /api/auth/telegram): Telegram's WebApp script, needed for Stars payments.
  const inTelegram = jar.get("mm-tg")?.value === "1";

  // Bind the theme's font tokens to the self-hosted next/font families (same order as theme.css).
  const fontTokens = {
    "--font-display": `"Playfair Display", ${glaho.style.fontFamily}, "Noto Serif Georgian", Georgia, serif`,
    "--font-text": `"FiraGO", "Noto Sans Georgian", "Noto Sans", system-ui, sans-serif`,
    "--font-symbol": `"Noto Sans Symbols 2", "Noto Sans Symbols", "Noto Sans Hebrew", "Segoe UI Symbol", sans-serif`,
  } as React.CSSProperties;

  return (
    <html lang={lang} data-theme={theme} style={fontTokens}>
      <body>
        <LangProvider initialLang={lang} initialTheme={theme} initialUser={sessionUser}>
          <DeviceId />
          <a href="#main" className="visually-hidden">Skip to content</a>
          <SiteHeader />
          <main id="main" className="container" style={{ paddingBlock: "var(--space-7)", minHeight: "70vh" }}><SiteState>{children}</SiteState></main>
          <Footer />
        </LangProvider>
        {inTelegram && <Script id="tg-webapp" src="https://telegram.org/js/telegram-web-app.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
